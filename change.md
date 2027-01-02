# Değişiklik Kaydı (Changelog)

Bu dosya, **KÖZ & MEŞE Barbekü Sos** web sitesi projesinde yapılan tüm geliştirmeleri ve gelecekte eklenecek özellikleri GitHub üzerinde takip etmek amacıyla oluşturulmuştur.

---

## [v1.10.0] - 2027-01-02

### Eklenenler
- **Toptan Satış Vurgu Metni (`toptan-satis.html`):** 3'lü fotoğraf galerisinin altına dikey boşlukla ortalanmış, kabartmalı, içi dolu beyaz ve başlık tipografisinde vurgu metni eklendi; sayfa aşağı kaydırılıp bölüm sınırına girildiğinde yalnızca bir kez oynayan bloklar halinde kademeli giriş animasyonu tanımlandı.
- **Toptan Satış 3 Satırlı Bilgi Kartları (`#wholesaleThreeCards`):** Ayrı bir kapsayıcı içinde sırasıyla `NEDEN?` / `CARRY BUCKS SOSU NEDEN` (hardal sarısı), `ORTAKLARIMIZIN ELDE ETTİKLERİ` (koyu turuncu) / `NE?` ve `KİM?` / `KÖZ & MEŞE KİMİN İÇİN ÇALIŞIYOR?` (kiraz kırmızısı) kartları, kesikli çizgili maddeler, gecikmeli metin yüklenme ve kaydırma animasyonlarıyla eklendi.
- **REVBENE WEBS Paralaks Katmanı:** 3. satır üzerinde kaydırmaya bağlı paralaks hareketiyle beliren koyu dolgulu, krem dış hatlı `REVBENE` ve `WEBS` yazısı eklendi.
- **Toptan Satış Video Şeridi (`#sos-reklami`):** Ana sayfadaki sürekli akan 4'lü video şeridi, stilleri ve bileşen yapısı bozulmadan ayrı bir `div` içinde `REVBENE WEBS` bölümünün hemen altına entegre edildi.
- **Toptan Satış Başvuru Formu & `SİGN UP TODBİRY` (`#wholesaleSignupSection`):** `#sos-reklami` bölümünün altına gerçekçi kiraz ve sarımsak görselli yarım arka plan, iki yandan elips yaylı `SİGN UP TODBİRY` başlığı ve beyaz çerçeveli dikey toptan satış başvuru formu (`Ad`, `E-posta`, `İşletme Adı`, `Bizi nasıl duydunuz?`, `Mesaj` ve dikey kaydırma animasyonlu `GÖNDER` butonu) eklendi.
- **Toptan Satış Footer, Üst Menü & Giriş Animasyonları:** Ana sayfadaki üst menü (orta boy `KÖZ & MEŞE` logosu, aktif sayfa vurgusu ve `SEPET`) ile footer (`2027`) birebir eklendi; üst başlık daktilo animasyonu bittikten sonra 3 fotoğrafın sırayla yüklenmesi, `SİGN UP TODBİRY` ve footer için kaydırmaya bağlı tek seferlik yumuşak giriş animasyonları tanımlandı.

---

## [v1.9.0] - 2026-12-28

### Eklenenler
- **Toptan Satış Sayfası & Menü Bağlantısı:** Üst menüye dikey kaydırma animasyonlu `TOPTAN SATIŞ` seçeneği eklendi ve yeni oluşturulan `toptan-satis.html` sayfasına bağlandı.
- **Toptan Satış Sayfası (`toptan-satis.html`):** Üst bölüme özel kapsayıcı (`#wholesaleHeroShowcase`) içinde sabit sarı güneş küresi ve kaydırma yönüne göre dönüş yönü tersine dönen ince ışın çizgileri eklendi; kabartmalı beyaz başlık ve kaydırıldıkça eğik asimetrik açıdan düz paralel hizaya geçen 3 kare elips köşeli gerçek ürün fotoğrafı (`images/toptan-1.jpg`, `images/toptan-2.jpg`, `images/toptan-3.jpg`) yerleştirildi. Ayrıca işletmeler için esnek koli seçenekleri, bayi iskontosu, hızlı sevkiyat bilgileri ve toptan fiyat teklifi formu oluşturuldu.

---

## [v1.8.0] - 2026-12-27

### Eklenenler
- **Yeni Footer Bölümü (`#footer`):** Solda elips köşeli logo karesi, yanında başı/sonu ve araları kesikli çizgili hover oklu 5'li dikey menü (`MAĞAZA`, `PERAKENDECİ OLUN`, `HAKKINDA`, `SSS`, `İLETİŞİM`), ortada kabartmalı `KÖZ & MEŞE KULÜBÜNE KATILIN` başlığı ile kesikli e-posta kutusu ve kesikli dairesel ok butonu, sağda ise beyaz çerçeveli, hover'da beyaz arka plan / siyah ikon ve yana kayma efektli Instagram ve Facebook butonları eklendi.

---

## [v1.7.0] - 2026-12-27

### Eklenenler
- **Sos Reklamı & Sürekli Akan Video Şeridi (`#sos-reklami`):** İki yanında çivi noktaları bulunan beyaz elips köşeli `SOS REKLAMI` başlığı ve altında `Koz Mese 1 Ates.mp4`, `Koz Mese 2 Sise.mp4`, `Koz Mese 3 Mangal.mp4`, `Koz Mese 4 Sofra.mp4` videolarını içeren, sağdan sola kesintisiz dönen 4'lü dikey elips köşeli video şeridi eklendi.

---

## [v1.6.2] - 2026-12-27

### Kaldırılanlar
- **İletişim Bölümü (`#iletisim`):** İletişim formu ve bölümü `index.html` dosyasından tamamen kaldırıldı.

---

## [v1.6.1] - 2026-12-27

### Kaldırılanlar
- **Hakkımızda & Mağazalarımız Bölümleri:** `#hakkimizda` (Hakkımızda ve altındaki seçenekler) ile `#magazalarimiz` (Satış Noktaları ve Mağazalarımız) bölümleri `index.html` dosyasından tamamen kaldırıldı.

---

## [v1.6.0] - 2026-12-27

### Eklenenler
- **Hikaye & Kaydırmalı Kılavuz Bölümü (`#story-guide`):** `MÜHÜR KÖZ & MEŞE` bölümünün altına dikey formatta koyu kum beji ve beyaz marka metni, ortalanmış elips kesikli kılavuz çizgisi ve sayfa kaydırma hareketiyle sağdan sola kayan `01` (*Küçük partiler*), `02` (*Gerçek malzemeler*) ve `03` (*Ha, bu mu?*) hikaye blokları eklendi.
- **Şeffaf Sarımsak Karakteri:** Kılavuzun arkasında şeffaf katmanda süzülen, eşzamanlı ve organik göz kırpma animasyonuna sahip sarımsak karakteri eklendi; yukarı kaydırıldığında üst metnin yanına yükselir, aşağı kaydırıldığında kılavuzun arkasına geri döner.
- **REVBENE WEBS Çapraz Katmanı:** Kaydırma 3. bölüme ulaştığında ekranın altından hafif çapraz açıyla yükselen `REVBENE` ve devamında altında beliren `WEBS` yazısı eklendi; 2. bölüme geri dönüldüğünde gizlenir.

---

## [v1.5.0] - 2026-12-26

### Eklenenler
- **Dev Marka Mührü (`#brand-seal`):** 3'lü paket oluşturucunun hemen altına dikey boşlukla ortalanmış, maksimum boyutta, içi dolu beyaz ve kabartmalı `MÜHÜR KÖZ & MEŞE` tipografisi eklendi; `MÜHÜR` kelimesinde `Ü` ile `H`, `MEŞE` kelimesinde `E` ile `Ş` harfleri iç içe geçecek şekilde konumlandırıldı.

---

## [v1.4.0] - 2026-12-26

### Eklenenler
- **Build Your 3 Pack & Save 150TL Bölümü (`#build-pack`):** 4'lü sos seçim kartlarının hemen altına kesikli çerçeveli, hafif elips köşeli ve gri arka planlı interaktif 3'lü paket oluşturucu eklendi.
- **Sol Panel (4 Sos Seçeneği):** Kabartmalı `BUILD YOUR`, beyaz elips köşeli kare içinde siyah `3`, `PACK &` ve içi boş dış hatlı `SAVE 150TL` başlıklarının altında sarı (`Ananaslı Sriracha`), turuncu (`Habanero Sarımsak`), kırmızı (`Kiraz Sarımsak`) ve açık turuncu (`Şeftali Chipotle`) dikdörtgen kutular, hover'da büyüyen şişeler ve altlarında beyaz daire içinde `+` butonları oluşturuldu.
- **Sağ Panel (Büyük Daire & 3 Şişe Silüeti):** Açık gri büyük daire içine ortadaki önde, yanlardakiler arkada kalacak şekilde 3 kesikli şişe silüeti yerleştirildi. Sol taraftan seçilen her farklı sos, soldan sağa doğru kendi renginde halka animasyonuyla silüeti doldurur; üstteki siyah-beyaz `×` butonuyla yumuşak animasyonla kaldırılabilir.
- **Dinamik Sepete Ekle Butonu:** 3 şişe seçilmeden pasif (`3 TANE DAHA EKLE`) kalan buton, 3 şişe tamamlandığında aktifleşerek `SEPETE EKLE 150 TL` olur ve hover'da dikey kaydırma animasyonuyla siyah arka plan / beyaz yazı görünümüne geçer.

---

## [v1.3.0] - 2026-12-26

### Eklenenler
- **Weapon & Tipografi Bölümü (`#choose-weapon`):** `GLUTENSİZ` kartının altına dikey boşluk, ortalanmış çapraz kılıç (weapon) ikonu, beyaz kabartmalı `CHOOSE YOUR` metni ve ekranı kaplayan içi boş dış hatlı, kabartmalı `WEBİRP` / `ON` tipografisi eklendi (`WEBİRP` içindeki `İ` harfi `CHOOSE YOUR` metninin `Y` ve `O` harfleri arasına binecek şekilde konumlandırıldı).
- **4'lü Yatay Sos Seçim Kartları:** `Ezilmiş Ananaslı Sriracha`, `Ezilmiş Habanero Sarımsak`, `Ezilmiş Kiraz Sarımsağı` ve `Füme Şeftali Chipotle` kartları eklendi. Başlangıçta eğik açıyla duran kartlar, sayfa kaydırıldığında yumuşak animasyonla yatay olarak hizalanır.
- **Kart Hover Efektleri:** Kart üzerine gelindiğinde şişe yukarı kalkar, arka planda marka logosu belirir, aromayı destekleyen ikincil görseller netleşip çoğalır, başlık küçülüp yukarı kayar ve alttan `Sepete Ekle` / `Ürünü Görüntüle` butonları animasyonla belirir; imleç çekildiğinde tüm efektler başlangıç haline döner.

### Kaldırılanlar
- **İmza Koleksiyonumuz Bölümü (`#satin-alma`):** `İMZA BARBEKÜ SOSLARIMIZ` başlığı ve altındaki 4'lü eski ürün kartları tamamen kaldırıldı; menüdeki `SATIN ALMA` bağlantısı yeni 4'lü sos seçim bölümüne (`#choose-weapon`) yönlendirildi.

---

## [v1.2.0] - 2026-12-21

### Eklenenler
- **Temiz İçerik & Üst Üste Binen Flash Kartlar Bölümü (`#temiz-icerik`):** Marka devrim paragrafının hemen altına siyah tema üzerinde dikey düzlemde kaydıkça üst üste binen 4 adet responsive flash kart (`MISIR ŞURUBU YOK`, `TOHUM YAĞI İÇERMEZ`, `KATKI MADDESİ YOK`, `GLUTENSİZ`) eklendi.
- **Kart Tasarımı:** Her kart için krem tonlu, iki yanında nokta detaylı üst başlık şeridi ve ince çerçeveli siyah gövde içinde özel SVG ikonlar ile açıklamalar oluşturuldu; üst üste binerken önceki kartların başlıkları görünür kalacak şekilde kademeli `position: sticky` yapısı kuruldu.
- **Yüzen Meyve & Sebze Arka Planı (Parallax):** Sol üstte kiraz, sol ortada domates, sol alt köşede soğan, sağda arka planda bulanık sarımsak, sağda dolma biber, ortaya doğru acı biber ve sağ alt köşede şeftali konumlandırıldı; hem kendi yerlerinde hafifçe salınan (`produceIdleFloat`) hem de sayfa kaydırma (scroll) ve fare hareketiyle (mousemove) parallax hareketi yapan yapı eklendi.

---

## [v1.1.3] - 2026-12-21

### Güncellenenler
- **Özgün Marka Paragrafı:** Örnek cümleden ilham alınarak markaya özel, daha iddialı ve özgün devrim paragrafı yazıldı.

---

## [v1.1.2] - 2026-12-21

### Güncellenenler
- **Devrim Paragrafı & Boşluk Düzenlemesi:** `ŞİMDİ ALIŞVERİŞ YAP` butonu ile altındaki marka cümlesi arasına fotoğraftaki gibi geniş üst iç boşluk (`padding-top: 4.5rem`) eklendi, metin ortalanmış çok satırlı paragraf yapısına (`max-width: 780px`) geçirildi ve içerik güncellendi.

---

## [v1.1.1] - 2026-12-21

### Eklenenler
- **Lezzet Devrimi Vurgusu:** Ürün vitrininin hemen altına büyük, kalın ve beyaz renkte tek satırlık iddialı marka cümlesi (`BİZ SADECE SOS DEĞİL, HER DAMLADA BİR LEZZET DEVRİMİ SUNUYORUZ.`) eklendi.

---

## [v1.1.0] - 2026-12-20

### Eklenenler
- **İnteraktif 4 Ürünlü Vitrin (Showcase):** Marka sloganının hemen altına kesikli çizgiler arasına yerleştirilen, yan oklarla geçiş yapılabilen interaktif ürün vitrini eklendi.
- **Animasyonlu Şişe & Daire:** Büyüyüp küçülen renkli daire, hafifçe sağa yatık ve aşağı-yukarı süzülen sos şişesi ile her ürüne özel dinamik etiket tasarlandı.
- **Hareketli Meyve/Sebze Karakterleri:**
  - **Ürün No 1 (Füme Şeftali Chipotle):** Açık turuncu daire, sağ üstte şeftali dilimi, sol altta gülümseyen, şaşıran ve kalp gözlü yüz ifadeleri arasında geçiş yapan şeftali karakteri.
  - **Ürün No 2 (Ezilmiş Ananaslı Sriracha):** Ananas sarısı daire, sağ üstte küçük ananas dilimi, sol altta güneş gözlüklü ve dil çıkaran havalı ananas karakteri.
  - **Ürün No 3 (Ezilmiş Habanero Sarımsak):** Koyu turuncu daire, sol üstte 2 diş sarımsak ve maydanoz yaprağı, sağ altta derin nefes alıp alev püskürten habanero biber karakteri.
  - **Ürün No 4 (Ezilmiş Kiraz Sarımsağı):** Kiraz kırmızısı daire, sağ üstte sarımsak ve maydanoz görseli, sol altta gözlerini kısarak yukarı bakan ve dil çıkaran oyuncu kiraz karakteri.
- **Şimdi Alışveriş Yap Butonu:** Alt kesikli çizginin ortasına yerleştirilen buton ile ürün bölümüne yumuşak geçiş sağlandı.

---

## [v1.0.4] - 2026-12-20

### Güncellenenler
- **Kampanya Barı Renkleri:** Kampanya barının arka planı siyah (`#000000`) yapıldı, duyuru metni grimsi tona (`#a1a1aa`) çekildi ve yalnızca `150 TL` kısmı beyaz (`#ffffff`) olarak vurgulandı.

---

## [v1.0.3] - 2026-12-20

### Güncellenenler
- **Kampanya Barı Fiyat & Kesintisiz Akış:** Fiyat `$4` yerine Türk Lirası olarak `150 TL` şeklinde güncellendi ve yazıların hiç boşluk bırakmadan peş peşe sürekli akması için çift gruplu kesintisiz marquee yapısı kuruldu.
- **Kapatma Butonu Efekti:** Sağ taraftaki çarpı (`×`) butonuna hafif bir arka plan eklendi ve üzerine gelindiğinde (`hover`) çarpı ikonunun kendi etrafında hafifçe sola doğru dönmesi sağlandı.

---

## [v1.0.2] - 2026-12-20

### Güncellenenler
- **Kampanya Barı:** Duyuru metni "Kendi üçlü paketinizi oluşturun — Sadece $4!" olarak güncellendi, kesintisiz sürekli akacak şekilde ayarlandı ve çarpı (`×`) butonunun arkasındaki arka plan kaldırıldı.
- **Hero Sloganı:** Ortadaki marka cümlesi `ATEŞİN RUHUNU ŞİŞELEDİK: GERÇEK BİR BARBEKÜ SOS DENEYİMİ` olarak güncellendi (`BARBEKÜ SOS` içi boş dış hatlı olarak korundu).
- **Sepet Butonu:** Menüdeki `SEPET` seçeneğinin etrafındaki çerçeve ve arka plan kaldırıldı.

---

## [v1.0.1] - 2026-12-20

### Güncellenenler
- **Sepet Butonu Animasyonu:** Masaüstü `SEPET` butonuna da menü öğelerindeki dikey kaydırma animasyonu (içi dolu metin yukarı kayarken altından dış hatları belirgin içi boş metnin yükselmesi) eklendi.
- **Taşan Logo Tasarımı:** Sol üst köşedeki orta boyutlu logo, menü çubuğundan aşağı doğru taşacak şekilde yeniden konumlandırıldı.
- **Hero Sadeleştirmesi:** Hero bölümündeki `DENEYİMİ` kelimesi, üst etiket (`12 Saat Meşe Odunu İsinde Demlendi`), açıklama paragrafı ve `SOSLARI KEŞFET` / `HİKAYEMİZ` butonları kaldırılarak iddialı marka cümlesi ön plana çıkarıldı.

---

## [v1.0.0] - 2026-12-20

### Eklenenler
- **Responsive Altyapı:** Bootstrap 5.3.3 kullanılarak mobil, tablet ve masaüstü cihazlarda sorunsuz çalışan grid ve bileşen yapısı kuruldu (`index.html`).
- **Ayrıştırılmış Stil & Script Yapısı:** Tüm özel stiller `css/style.css` dosyasına, etkileşimli özellikler `js/script.js` dosyasına ayrıldı.
- **Kampanya Barı:** En üstte sağdan sola doğru kesintisiz akan ve sağ taraftaki çarpı (`×`) butonuyla kapatılabilen kampanya duyuru barı eklendi.
- **Navigasyon & Logo:** Sol üst köşeye orta boyutlu özel SVG marka logosu yerleştirildi. Sağ tarafa bitişik biçimde `Satın Alma`, `Hakkımızda`, `Mağazalarımız`, `İletişim` menüleri ve `Sepet` butonu konumlandırıldı.
- **Menü Dikey Kaydırma Animasyonu:** Menü öğelerinin üzerine gelindiğinde içi dolu metnin yukarı kaydığı, altından dış hatları belirgin içi boş metnin yükseldiği dikey kaydırma animasyonu eklendi.
- **Siyah Tema & Hero Bölümü:** Siyah arka plan teması uygulandı. Ortada markaya ait iddialı slogan ve içerisinde içi boş, dış hatları belirgin **BARBEKÜ SOS** tipografisi oluşturuldu.
- **Etkileşimli Sepet (Offcanvas):** Kullanıcıların ürünleri sepete ekleyebileceği, adet artırıp azaltabileceği, ürün silebileceği ve toplam tutarı görebileceği yan sepet paneli eklendi.
- **Bölümler:** Satın Alma (4 farklı barbekü sosu), Hakkımızda, Mağazalarımız ve İletişim formu bölümleri tamamlandı.

---

## Planlananlar (Gelecek Güncellemeler)
- [ ] Ürün detay modalları ve besin değerleri tablosu
- [ ] Sepet verilerinin `localStorage` ile kalıcı hale getirilmesi
- [ ] Gerçek ürün görsellerinin entegre edilmesi
- [ ] Çoklu dil desteği (TR / EN)
