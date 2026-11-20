# Kayıp Rıhtım

Programlamaya Giriş dersi kapsamında hazırlanmış, genel okuyucuya yönelik sekiz Türk masalından oluşan bir okuma sitesi.

**Hazırlayan:** Özcan Atiş — 86240023, Görsel İletişim Tasarımı

## Dosya yapısı

```text
index.html    → Sayfanın HTML yapısı ve harici dosya bağlantıları
style.css     → Renkler, yazı tipleri, yerleşim ve duyarlı tasarım
script.js     → Masal verileri, gezinme, tema ve yazı boyutu işlemleri
README.md     → Proje açıklaması ve çalıştırma bilgileri
```

## Nasıl çalıştırılır?

1. GitHub'da **Code → Download ZIP** ile deponun tamamını indirin.
2. ZIP dosyasını çıkarın.
3. `index.html`, `style.css` ve `script.js` dosyalarını aynı klasörde tutun.
4. `index.html` dosyasını Safari, Chrome veya başka bir güncel tarayıcıda açın.

Kurulum, paket yükleme veya sunucu gerekmez. Yalnızca HTML dosyasını indirmek yeterli değildir: görünüm için CSS, masal listesi ve etkileşimler için JavaScript dosyası da gereklidir. Üç dosya birlikte bulunduğunda temel okuma işlevleri internet olmadan çalışır. Kaynak sitelerine ve YouTube'a gitmek internet bağlantısı gerektirir.

## Özellikler

- Sekiz masalın tam metni ve her masalın altında açılır kapanır kaynak bilgisi.
- Ana listeden masal seçimi, listeye dönüş, önceki ve sonraki masala geçiş.
- Gündüz, sepya ve gece temaları.
- Başlangıçta 21 px yazı boyutu; 14–29 px sınırları içinde 2 px adımlarla ayarlama.
- Georgia ve Arial başta olmak üzere cihazdaki sistem yazı tipleri ve yedekleri.
- Ortalanmış, genişliği sınırlı okuma sütunu.
- Geniş ekranda iki, 520 px ve altındaki alanlarda tek sütunlu masal listesi.

Tema ve yazı boyutu bu sürümde kalıcı olarak kaydedilmez; sayfa yeniden yüklendiğinde başlangıç ayarlarına döner. Ayrı HTML alt sayfaları yerine adresin `#masal/...` bölümüyle aynı belgedeki okuma alanı güncellenir.

## Masallar ve yararlanılan kaynaklar

- **Dört Öğüt:** Türk Folklor Araştırmaları Dergisi, 1975, sayı: 314, der., Muhsin Köktürk. [Yararlanılan sayfa](https://www.kulturportali.gov.tr/portal/dortogut-1).
- **Kurnaz Kurt:** Türk Folklor Araştırmaları Dergisi, 1969, sayı:234 [Yararlanılan sayfa](https://www.kulturportali.gov.tr/portal/kurnazkurtmasali).
- **Tuz Kadar Sevgi:** Öcal Oğuz (der.), Hikayeler ve Masallar, Kültür Bakanlığı Yay. [Yararlanılan sayfa](https://www.nosyfox.com/tuz-kadar-sevgi/).
- **Korkak Adam ve Devler:** Türk Folklor Araştırmaları Dergisi, 1960, sayı: 130 [Yararlanılan sayfa](https://www.masalsitesi.com/Korkak-Adam-ve-Devler-Masali.html).
- **Nardaniye Hanım:** M. Öcal Oğuz (der.), Hikayeler ve Masallar, Kültür Bakanlığı Yay. [Yararlanılan sayfa](https://www.okuryazar.com.tr/dergi/nardaniye-hanim).
- **Üç Turunçlar:** Türk Folklor Araştırmaları Dergisi, 1968, sayı: 227, der., Nebahat Çetin. [Yararlanılan sayfa](https://bilgebaba.com/uc-turunclar/).
- **Ali Cengiz Oyunu:** Türk Folklor Araştırmaları Dergisi, 1953, sayı: 46, der., Selâmi Münir Yurdatap. [Yararlanılan sayfa](https://bilgebaba.com/alicengiz-oyunu).
- **Keloğlan ve Altın Bülbül:** Türk Folklor Araştırmaları Dergisi, 1969, sayı: 240 [Yararlanılan sayfa](https://www.kulturportali.gov.tr/portal/keloglanvealtinbulbulmasali).

## Sunum videosu

[Vize sunumunu izle](https://youtu.be/AQAaNiV5dAc)

Video ilk vize sürümünün tanıtımıdır. Bu ödevde yapılan değişiklik, CSS ve JavaScript'in harici dosyalara taşınmasıdır.

## Kullanılan araçlar

HTML, CSS ve JavaScript. Kod geliştirme, açıklama ve harici dosyalara ayırma işlemlerinde Codex desteğinden yararlanılmıştır. Önizleme ve denemelerde CodePen kullanılmıştır. Harici JavaScript kütüphanesi veya internetten yüklenen yazı tipi kullanılmamaktadır.

## Depo

[GitHub deposu](https://github.com/ozcan857/kayip-rihtim)
