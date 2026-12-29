# Kayıp Rıhtım

Programlamaya Giriş dersi kapsamında hazırlanmış, genel okuyucuya yönelik sekiz Türk masalından oluşan bir okuma sitesi.

**Hazırlayan:** Özcan Atiş — 86240023, Görsel İletişim Tasarımı

## Siteyi açma

ZIP’i çıkarıp klasörün içindeki index.html dosyasını güncel bir tarayıcıda açın. Dosyaları aynı dizin yapısında tutun. Kurulum veya sunucu gerekmez. Ana sayfadan **Masalların Dili** bölümünü açabilir, dört grafiği büyütebilir veya verileri tablo olarak okuyabilirsiniz. Süreler dakikada 200 kelime üzerinden yukarı yuvarlanmıştır.

## Sözlük

Üç Turunçlar’ı açın. Yazı boyutu ayarının yanındaki Sözlük düğmesine basıp “şehzade”yi seçin. Sekmeler arasında tıklayarak veya sağ ve sol oklarla geçin. Esc ile kapatın.

- Sözlük sekmesi, [Vikisözlük](https://tr.wiktionary.org) için MediaWiki action=parse isteği gönderir. Türkçe bölümündeki en fazla üç tanımı düz metne dönüştürür. Birden fazla anlam varsa bağlamı okur değerlendirir.
- Vikipedi sekmesi, [Türkçe Vikipedi](https://tr.wikipedia.org) üzerinden action=query ile giriş metnini alır. İlk paragrafın en fazla 380 karakterini gösterir. Anlam ayrımı sayfalarını eler. Her sözlük maddesinin ansiklopedik karşılığı yoktur. Yakın bir kavram kullanıldığında “İlgili madde” başlığı, uygun sayfa yoksa arama bağlantısı görünür.
- Masallarda sekmesi, aranan kelimenin tanımlı biçimlerini sekiz metinde arar ve ilk eşleşmeye götürür. Örneğin “heybe” ile “heybesine” birlikte bulunur. Bu arama, Colab’daki ayrı yazılış sayımından farklıdır.

İki kaynağı seçmemin nedeni okurun hem kelimenin anlamına hem de kavramın geçmişine masaldan ayrılmadan bakabilmesi. API anahtarı gerekmez. Seçilen başlık ilgili servise gönderilir. Yanıtlar oturum içinde bellekte tutulur. Kaynak ve lisans bağlantıları önizlemelerde yer alır. İnternet yoksa yerel açıklamalar, masal araması, grafikler ve okuma özellikleri çalışır. Sözlük 41 seçili madde ve elle eşleştirilmiş biçimlerle sınırlıdır.

## Masalların Dili

Okur seçim yaparken masalların uzunluklarını, okurken sözlükte anlamları, masalın sonunda ise kelime kullanımı en yakın hikâyeyi görebilir. Sıklık tablosu toplam tekrarı, kelime bulutu ise bir sözcüğün kaç masalda geçtiğini gösterir. Isı haritası seçkideki 28 ikiliyi birer kez gösterir. Öneride TF-IDF vektörleri arasındaki en yüksek kosinüs benzerliğini esas aldım. Bu puan olay örgüsünün benzerliğini veya okurun masalı beğenme olasılığını ölçmez.

## Colab ve dosyalar

Kayip_Rihtim_Final_Hafif.ipynb dosyasını Google Colab’a yükleyip Tümünü çalıştır seçeneğini kullanın. Notebook sekiz masalı içerir. Kelime sıklığı, TF-IDF ile anahtar kelimeler ve kosinüs benzerliği sonuçlarını üretir. Son hücre dört PNG ve iki JSON içeren arşivi indirir.

grafikler/ ve analiz/ Colab’dan çıkan dosyalardır. veri.js yerel dosya olarak açıldığında da sonuçların okunabilmesi için JSON verisinin kopyasını, süreleri ve en yakın masal dizinlerini içerir. Analiz değişirse üçü de güncellenmelidir. script.js masal metinlerini ve gezinmeyi, okur.js sözlüğü ve grafiklerin sunumunu, style.css üç temanın görünümünü yönetir. Kod geliştirme ve testlerde Codex desteği kullanılmıştır.

## Masallar ve yararlanılan kaynaklar

- **Dört Öğüt:** Türk Folklor Araştırmaları Dergisi, 1975, sayı: 314, der., Muhsin Köktürk. [Yararlanılan sayfa](https://www.kulturportali.gov.tr/portal/dortogut-1).
- **Kurnaz Kurt:** Türk Folklor Araştırmaları Dergisi, 1969, sayı:234 [Yararlanılan sayfa](https://www.kulturportali.gov.tr/portal/kurnazkurtmasali).
- **Tuz Kadar Sevgi:** Öcal Oğuz (der.), Hikayeler ve Masallar, Kültür Bakanlığı Yay. [Yararlanılan sayfa](https://www.nosyfox.com/tuz-kadar-sevgi/).
- **Korkak Adam ve Devler:** Türk Folklor Araştırmaları Dergisi, 1960, sayı: 130 [Yararlanılan sayfa](https://www.masalsitesi.com/Korkak-Adam-ve-Devler-Masali.html).
- **Nardaniye Hanım:** M. Öcal Oğuz (der.), Hikayeler ve Masallar, Kültür Bakanlığı Yay. [Yararlanılan sayfa](https://www.okuryazar.com.tr/dergi/nardaniye-hanim).
- **Üç Turunçlar:** Türk Folklor Araştırmaları Dergisi, 1968, sayı: 227, der., Nebahat Çetin. [Yararlanılan sayfa](https://bilgebaba.com/uc-turunclar/).
- **Ali Cengiz Oyunu:** Türk Folklor Araştırmaları Dergisi, 1953, sayı: 46, der., Selâmi Münir Yurdatap. [Yararlanılan sayfa](https://bilgebaba.com/alicengiz-oyunu).
- **Keloğlan ve Altın Bülbül:** Türk Folklor Araştırmaları Dergisi, 1969, sayı: 240 [Yararlanılan sayfa](https://www.kulturportali.gov.tr/portal/keloglanvealtinbulbulmasali).

## Vize arşivi

Bu depodaki `index.html` final sürümünü açar. İlk teslimin [tek dosyalık sitesi](kayip-rihtim.html), [vize raporu](86240023_OzcanAtis_vize.pdf), [rapor kaynağı](main.tex), [ekran görüntüleri](rapor-gorseller/) ve [vize sunumu](https://youtu.be/AQAaNiV5dAc) korunmuştur. [Finalden önceki site sürümü](https://github.com/ozcan857/kayip-rihtim/tree/e87e91298933efdf8c05ced7c92dd0afff22014f) de Git geçmişinde yer alır.

## Depo

[GitHub deposu](https://github.com/ozcan857/kayip-rihtim)
