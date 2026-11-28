# Staj ve İş İlanı Panosu

ISE-201 Web Teknolojileri (Sakarya Üniversitesi, 2026-2027 Güz) dönem ödevi.

**Hazırlayan:** Ahmed Zanain
**Site:** https://ahmedzanain1-byte.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0 — Depo ve yayın:** GitHub'da `webtek-ilan-panosu` deposunu açtım, bilgisayarıma klonladım ve içinde yalnızca bir başlık olan `index.html` dosyasını gönderdim. Settings → Pages bölümünden `main` dalını ve kök dizini seçerek siteyi yayına aldım.
- **Adım 1 — Anlamsal iskelet:** Sayfayı `header`, `nav`, `main`, `section` ve `footer` öğeleriyle kurdum. Menüdeki iki bağlantı `#ilanlar-bolumu` ve `#basvuru-bolumu` bölümlerine gidiyor. İlanlar bölümüne JavaScript'in dolduracağı boş `#durum` ve `#ilanlar` öğelerini koydum.
- **Adım 2 — Başvuru formu:** `#basvuru` formunu yazdım. Her alanın `label for` ile bağlı bir etiketi var. Kurallar HTML5 öznitelikleriyle: `required`, `type="email"`, `type="url"` ve telefonda `pattern="05[0-9]{9}"`. Kural bozulunca tarayıcı `title` metnini de gösteriyor. `form.js` gönderimi `preventDefault()` ile durduruyor, "Başvurunuz alındı." yazıyor ve formu temizliyor.
- **Adım 3 — Tema:** `stil.css` dosyasında renkleri CSS değişkenleriyle tanımladım. İlk satır benim tonum (`--ton: 81`); ana renk `hsl(var(--ton) 60% 35%)` ile bu tondan üretiliyor ve başlıklarda, düğmede, kenarlıklarda kullanılıyor. Ana renk beyaz zeminde küçük metin için yeterli kontrast vermediği (3.78:1) için bağlantılarda aynı tondan üretilen daha koyu `--ana-koyu` rengini kullandım. `--ton` değişince bütün renkler birlikte değişiyor.
- **Adım 4 — Duyarlı ızgara:** İlan listesine `grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr))` verdim. Her sütun en az 16rem genişliğinde olduğu için sütun sayısı ekrana göre kendiliğinden değişiyor: 375 px'te 1, 768 px'te 2, 1200 px'te 3 sütun. Denemek için listeye geçici olarak dört boş kart koydum.
- **Adım 5 — İlanları veriden üretmek:** `ilanlar.json` ve `app.js` dosyalarını ekleyip geçici kartları sildim. `app.js`'teki iki boşluğu doldurdum: yanıt başarılı değilse (`!yanit.ok`) durum koduyla bir hata fırlatılıyor, başarılıysa gövde `await yanit.json()` ile okunuyor. `fetch` 404'te kendiliğinden hata fırlatmadığı için bu kontrolü elle yapmak gerekiyor. JSON dosyasına iki hayali ilan ekledim (id 9 ve 10). `#durum` öğesinin görünümü `data-durum` değerine göre CSS'te değişiyor.
- **Adım 6 — Süzgeç ve arama:** Listenin üstüne `#alan` seçim kutusunu ve `#arama` kutusunu ekledim. `suz()` fonksiyonu ilanları `filter` ile iki koşula göre süzüyor: alan seçili değilse ya da eşleşiyorsa, ve aranan metin pozisyon ya da firma adında geçiyorsa. Büyük/küçük harf farkı `toLocaleLowerCase("tr")` ile kalkıyor; Türkçe yerel ayar sayesinde "MARTI" da "Martı" ile eşleşiyor. Hiç ilan kalmazsa durum "bos" oluyor.
- **Adım 7 — Başvuracaklarım:** Her kartın altına `.basvur` düğmesi ekledim; ilan listedeyse "Listemden çıkar", değilse "Listeme ekle" yazıyor. Liste `localStorage`'da `basvuracaklarim` anahtarıyla id dizisi olarak saklanıyor (örnek `[2,7]`), bu yüzden sayfa yenilenince kaybolmuyor. Kartlara tek tek dinleyici yerine `#ilanlar` üzerinde tek bir dinleyici kullandım (olay delegasyonu). `dataset` ile okunan id metin olduğu için `Number(...)` ile sayıya çeviriyorum. Başlığın yanındaki `#liste-sayisi` listedeki ilan sayısını gösteriyor.
- **Adım 8 — Modüller:** Veriyi getiren kodu `veri.js` adlı ayrı bir ES modülüne taşıdım; dosya yalnızca `ilanlariGetir` fonksiyonunu `export` ediyor. `app.js` bu fonksiyonu `import { ilanlariGetir } from "./veri.js"` ile alıyor ve sayfaya `<script type="module">` ile bağlanıyor. Modülde her dosyanın kendi kapsamı olduğu için `app.js` içindeki fonksiyonlar artık sayfaya (window) açık değil; bu yüzden HTML'de `onclick` yerine `addEventListener` kullanıyorum.

## Yapay zekâ kullanımı

- **Claude (Claude Code):** Ödev belgesindeki adımları özetlemek, depoyu kurmak ve yazılan kodun ne yaptığını açıklatmak için kullandım.
