const $ = id => document.getElementById(id);
const el = (tag,text) => {
  const node=document.createElement(tag);
  if(text!=null) node.textContent=text;
  return node;
};

// Colab görsellerinin metin karşılıkları
const adlar=sonuc.benzerlik_sirasi.map(id=>stories.find(s=>s.id===id).title);
const skorlar=sonuc.benzerlik.flatMap((r,i)=>r.slice(0,i).map((n,j)=>
  [adlar[j]+' / '+adlar[i],n.toFixed(3).replace('.',',')]));
const charts=[
 ['uzunluk','masal-uzunluklari','Masalların uzunlukları',
 'Tuz Kadar Sevgi, en kısa masal olan Keloğlan ve Altın Bülbül’ün yaklaşık yedi katı uzunluğunda. Seçkideki süreler dakikada 200 kelime üzerinden tahmin edildi.',
 ['Masal','Kelime sayısı'],sonuc.masallar.map(m=>[m.baslik,m.kelime_sayisi.toLocaleString('tr-TR')])],
 ['siklik','kelime-sikligi','En sık geçen 10 kelime',
 'Ahmet adı 86 kez geçiyor. Hepsi de Tuz Kadar Sevgi’de. “Gün” ise 55 kez karşımıza çıkıyor ve sekiz masalda da var. Sayımda “bir”, “ve” gibi sık kullanılan bazı sözcükler ve üç harften kısa kelimeler dışarıda bırakıldı.',
 ['Kelime','Tekrar','Masal sayısı'],sonuc.filtreli_siklik.map(([k,n])=>[k,n,sonuc.masal_sayilari[k]])],
 ['ortak','ortak-kelimeler','Ortak kelimeler',
 '“Varmış” ve “olmuş” sekiz masalın da dilinde. Bu seçkide yazı büyüdükçe kelimenin geçtiği masal sayısı artıyor. Aynı masal içindeki tekrarlar boyutu değiştirmiyor.',
 ['Seçilen kelime','Masal sayısı'],Object.entries(sonuc.bulut)],
 ['benzerlik','kelime-benzerligi','Masalların kelime benzerliği',
 'Tuz Kadar Sevgi ile Nardaniye Hanım kelime kullanımı açısından birbirine en yakın ikili. Bu karşılaştırma, kelimelerin her masaldaki ağırlığına dayanıyor. Olay örgülerinin benzerliğini ölçmüyor.',
 ['Masal çifti','Benzerlik skoru'],skorlar]
];
for (const [id,file,title,caption,headers,rows] of charts) {
  const fig=el('figure'), btn=el('button'), img=el('img'), details=el('details'), table=el('table');
  fig.id=id; fig.tabIndex=-1;
  img.alt=title;
  img.width=2400; img.height=[1574,1790,1856,1916][charts.findIndex(c=>c[0]===id)];
  btn.setAttribute('aria-label',title+' grafiğini büyüt'); btn.append(img,el('span','Büyüt ↗'));
  img.onerror=()=>{
    btn.replaceWith(el('h2',title));
    details.open=true;
  };
  btn.onclick=()=>{
    const large=$('buyut').querySelector('img');
    large.src=img.src; large.alt=title;
    $('buyut').showModal(); large.parentNode.scrollTo(0,0);
  };
  details.append(el('summary','Verileri tablo olarak gör'),table);
  table.setAttribute('aria-label',title);
  [headers,...rows].forEach((row,i)=>{
    const tr=el('tr');
    for(const value of row) tr.append(el(i?'td':'th',value));
    table.append(tr);
  });
  fig.append(btn,el('figcaption',caption),details);
  $('grafikler').append(fig);
  img.src='grafikler/'+file+'.png';
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.kapat').onclick=()=>dialog.close();

  dialog.addEventListener('click',e=>{
    const b=dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)) dialog.close();
  });
}

// Sözlük maddesi, metinde karşılaşılan diğer biçimler, çevrimdışı kısa açıklama ve varsa özel madde başlığı
const entries=[
 ['ırgat','','Tarla ya da yapı işlerinde çalışan işçi.','İşçi'],
 ['heybe','heybesine heybeyi heybesini','Omuzda veya binek hayvanının üzerinde taşınan, çoğunlukla iki gözlü torba.','Torba'],
 ['kervan','kervana kervanı','Birlikte yol alan yolcu ve yük hayvanları topluluğu.'],
 ['kervancı','kervancıların','Kervanla yük taşıyan ya da kervanı yöneten kişi.','Kervan'],
 ['gurbet','gurbete','Kişinin memleketinden uzakta yaşadığı yer.',null],
 ['ağa','ağam ağanın ağasının ağaları','Masalda toprak sahibi veya sözü geçen kimse.'],
 ['öğüt','öğüdü öğütler','Birine yol göstermek için söylenen söz.',null],
 ['tellal','tellâl tellâlın','Haberleri halka yüksek sesle duyuran kişi.',null],
 ['kalbur','','Tahıl gibi ürünleri ayırmak için kullanılan iri delikli elek.',null],
 ['evvel','','Önce, geçmiş zamanda.',null],
 ['kurt','kurdu kurda kurtmuş kurttan kurdum','Köpekgillerden, yaban hayatında sürüler hâlinde yaşayabilen hayvan.','Kurt'],
 ['yüce','','Çok yüksek veya ulu.',null],
 ['köy','köye köyüne köyde köyün','Kırsal alanda küçük yerleşim yeri.'],
 ['tuzak','tuzağı','Bir canlıyı yakalamaya yarayan düzenek.','Avcılık'],
 ['padişah','padişahın padişaha padişahı padişahım padişahla','Bazı devletlerin hükümdarlarına verilen unvan.'],
 ['vezir','vezirin vezirleri vezirleriyle','Devlet yönetiminde hükümdara yardım eden üst düzey görevli.'],
 ['tüccar','tüccarın','Mal alıp satarak geçimini sağlayan kişi.'],
 ['tuz','tuzmuş','Yiyecekleri tatlandırmak veya saklamak için kullanılan mineral.','Sofra tuzu'],
 ['köşk','köşkünden köşküne','Genellikle bahçeli, gösterişli konut.'],
 ['kuyu','kuyuda kuyudan kuyuya','Suya ulaşmak için toprağa açılan derin çukur.'],
 ['çuval','','Tahıl gibi malzemeleri taşımaya yarayan büyük torba.'],
 ['dev','devler devlerin devin devi devden','Masallarda olağanüstü iri ve güçlü varlık.','Dev'],
 ['saray','saraya sarayın sarayda saraydaki saraydan sarayına sarayında sarayının','Hükümdar ve ailesinin yaşadığı büyük yapı.'],
 ['şehzade','şehzadem şehzademe şehzademi şehzademin şehzademiz şehzadenin şehzadeye şehzadeyi şehzadeyle','Bazı hanedanlarda hükümdarın oğluna veya erkek torununa verilen unvan.'],
 ['çeşme','','Bir kaynaktan gelen suyun akmasını sağlayan yapı.'],
 ['müjde','','Sevinç veren haber.',null],
 ['turunç','turuncu turuncun turunçlar turunçlara turunçlardan turunçları turunçların turunçtan','Kabuğu kokulu, tadı acı ve ekşi bir narenciye meyvesi.'],
 ['nene','nenem nenenin neneye','Büyükanne veya yaşlı kadın.','Büyükanne'],
 ['beşik','','Bebeklerin yatırıldığı, sallanabilen küçük yatak.'],
 ['sultan','sultanım','Hükümdarlara veya hanedan üyelerine verilen unvan.'],
 ['seyyah','seyyaha seyyahla seyyahtan seyyahın','Farklı yerleri gezip gören kişi, gezgin.','Seyahat'],
 ['akçe','','Osmanlı döneminde kullanılan küçük gümüş para.'],
 ['darı','darıyı','Küçük taneli bir tahıl.'],
 ['hükümdar','hükümdara hükümdarın','Bir ülkeyi yönetme yetkisini elinde tutan kişi.'],
 ['bülbül','bülbülü','Ötüşüyle tanınan küçük bir kuş.'],
 ['tabip','tabipleri','Hastalıkları teşhis ve tedavi eden kişi, hekim.','Hekim'],
 ['peri','','Masallarda doğaüstü güçleri olan varlık.'],
 ['ihtiyar','ihtiyarın ihtiyarı ihtiyarım','Yaşı ilerlemiş kimse.','Yaşlılık'],
 ['çoban','çobana','Sürüyü güden ve koruyan kişi.'],
 ['hancı','hancıya','Yolcuların konakladığı hanı işleten kişi.','Han (konaklama)'],
 ['çadır','çadıra çadırlarında','Kumaş veya benzeri bir örtüyle kurulan taşınabilir barınak.']
];
$('skip').onclick=e=>{
  e.preventDefault();
  $('oneri').focus();
  $('oneri').scrollIntoView({block:'center'});
};
const forms=new Map();
for(const entry of entries) for(const form of [entry[0],...entry[1].split(' ').filter(Boolean)]) forms.set(form,entry);
const tokens=/[\p{L}\p{M}]+/gu;
const lookup=s=>forms.get(s.toLocaleLowerCase('tr').normalize('NFC'));
let enabled=false, current, selected, request;
const dialog=$('sozluk'), panel=$('panel'), tabs=[...dialog.querySelectorAll('[role=tab]')];
function renderText(i){
  current=i;
  $('story-body').replaceChildren(...stories[i].paragraphs.map((text,n)=>{
    const p=el('p'); p.id='p'+n; p.tabIndex=-1;
    if(!enabled){p.textContent=text;return p;}
    let pos=0;
    for(const m of text.matchAll(tokens)){
      const entry=lookup(m[0]);
      if(!entry) continue;
      const word=el('button',m[0]); word.className='terim';
      word.setAttribute('aria-haspopup','dialog');
      word.onclick=()=>{
        selected=entry; $('kelime').textContent=entry[0];
        showTab(0); dialog.showModal(); tabs[0].focus();
      };
      p.append(text.slice(pos,m.index),word); pos=m.index+m[0].length;
    }
    p.append(text.slice(pos));return p;
  }));
}
$('toggle').onclick=()=>{
  enabled=!enabled; $('toggle').setAttribute('aria-pressed',String(enabled));
  $('toggle').querySelector('span').textContent=enabled?'Açık':'Kapalı';
  $('ipucu').hidden=!enabled;renderText(current);
};
function matches(){
  panel.append(el('small','Tanımlı ekli biçimler de aramaya dahil. Bir masal seçerek ilk geçtiği yere gidebilirsin.'));
  stories.forEach((s,i)=>{
    const hits=[];
    s.paragraphs.forEach((p,n)=>{
      for(const m of p.matchAll(tokens)) if(lookup(m[0])===selected) hits.push(n);
    });
    if(!hits.length)return;
    const a=el('a'); a.className='bul';a.href='#masal/'+s.id+'?p='+hits[0]+'&kelime='+encodeURIComponent(selected[0]);
    a.append(el('span',s.title+(i===current?' (bu masal)':'')),el('strong',hits.length+' kez'));
    a.onclick=e=>{dialog.close();if(location.hash===a.hash){e.preventDefault();route();}};
    panel.append(a);
  });
}

// Uzak sayfanın HTML'ini siteye eklemeden yalnızca Türkçe tanımları al.
function definitions(markup){
  const template=el('template'); template.innerHTML=markup;
  const doc=template.content;
  doc.querySelectorAll('style,script,table,dl,ul,sup,.mw-editsection,.toc').forEach(n=>n.remove());
  let tr=false, part=false;
  const lines=[];
  for(const n of doc.querySelectorAll('h2,h3,h4,ol')){
    const title=n.textContent.trim();
    if(n.matches('h2')){tr=title==='Türkçe';part=false;}
    else if(n.matches('h3,h4'))part=/^(Ad|İsim|Sıfat|Ön ad|Zarf|Belirteç|Özel ad|Eylem|Fiil|Anlam)/i.test(title);
    else if(tr && part){
      for(const li of n.querySelectorAll(':scope > li')){
        const line=li.textContent.replace(/\s+/g,' ').trim();
        if(line) lines.push(line);
      }
    }
  }
  return lines.slice(0,3);
}
const cache=new Map();
function link(label,url){
  const a=el('a',label); a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
}
async function loadSource(wiki){
  const [key,,fallback,article]=selected;
  const term=wiki?(article||key[0].toLocaleUpperCase('tr')+key.slice(1)):key;
  const base=wiki?'https://tr.wikipedia.org':'https://tr.wiktionary.org';
  const name=wiki?'Vikipedi':'Vikisözlük';
  const source=base+'/wiki/'+encodeURIComponent(term);
  if(wiki && article===null){
    panel.append(el('p','Bu kelimenin masaldaki anlamına uygun bir önizleme yok.'),
      link('Vikipedi’de ara ↗',base+'/wiki/Special:Search?search='+encodeURIComponent(term)));
    return;
  }
  const query=wiki?'action=query&prop=extracts%7Cpageprops&ppprop=disambiguation&exintro=1&explaintext=1&redirects=1&titles=':'action=parse&prop=text&redirects=1&page=';
  const url=base+'/w/api.php?'+query+encodeURIComponent(term)+'&format=json&origin=*';
  const ctrl=new AbortController(); request=ctrl;
  const timeout=setTimeout(()=>ctrl.abort(),8000);
  const status=el('small',name+' yükleniyor…');
  if(!wiki)panel.append(el('p',fallback));
  panel.append(status);
  try{
    let result=cache.get(url);
    if(!result){
      const response=await fetch(url,{signal:ctrl.signal,credentials:'omit'});
      if(!response.ok)throw Error('HTTP '+response.status);
      const data=await response.json();
      if(data.error && data.error.code!=='missingtitle')throw Error(data.error.code);
      const page=wiki?Object.values(data.query?.pages||{})[0]:data.parse;
      let lines=[];
      if(wiki){
        const first=page?.extract?.trim().split(/\n/)[0]||'';
        if(first && page.pageprops?.disambiguation===undefined && !/anlamlara gelebilir|şu anlamlara|anlam ayrımı/i.test(first))
          lines=[first.length>380?first.slice(0,380).replace(/\s+\S*$/,'')+'…':first];
      }else if(page?.text)lines=definitions(page.text['*']);
      result={lines,title:page?.title||term};
      if(lines.length)cache.set(url,result);
    }
    if(request!==ctrl)return;
    if(!result.lines.length){
      status.textContent=wiki?'Bu madde için önizleme bulunamadı.':'Yerel açıklama. Vikisözlük tanımı bulunamadı.';
      panel.append(link((wiki?'Vikipedi’de':'Vikisözlük’te')+' ara ↗',base+'/wiki/Special:Search?search='+encodeURIComponent(term)));return;
    }
    panel.replaceChildren();
    if(wiki && result.title.toLocaleLowerCase('tr')!==key)panel.append(el('small','İlgili madde — '+result.title));
    for(const line of result.lines)panel.append(el('p',line));
    const credit=el('small');
    credit.append(link(name+' katkıda bulunanları ↗',base+'/wiki/'+encodeURIComponent(result.title)),
        ' / ',link('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'),' — kısaltılmış alıntı');
    panel.append(credit);
  }catch{
    if(request!==ctrl)return;
    status.textContent=(wiki?'':'Yerel açıklama. ')+name+' bağlantısı kurulamadı.';
    const retry=el('button','Yeniden dene'); retry.onclick=()=>showTab(wiki?1:0);
    panel.append(retry,link('Kaynağı aç ↗',source));
  }finally{clearTimeout(timeout);}
}
function cancel(){request?.abort();request=null;}
function showTab(i){
  cancel();panel.replaceChildren();panel.scrollTop=0;
  tabs.forEach((tab,j)=>{tab.tabIndex=j===i?0:-1;tab.setAttribute('aria-selected',String(j===i));});
  panel.setAttribute('aria-labelledby',tabs[i].id);
  if(i===2)matches();else loadSource(i===1);
}
dialog.addEventListener('close',()=>{ if(!dialog.open)cancel(); });
tabs.forEach((tab,i)=>{
  tab.onclick=()=>showTab(i);
  tab.onkeydown=e=>{
    const j={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
    if(j!==undefined){e.preventDefault();tabs[j].focus();showTab(j);}
  };
});
route();
