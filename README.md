# Staj ve İş İlanı Panosu

ISE-201 Web Teknolojileri (Sakarya Üniversitesi, 2026-2027 Güz) dönem ödevi.

**Hazırlayan:** Ahmed Zanain
**Site:** https://ahmedzanain1-byte.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0 — Depo ve yayın:** GitHub'da `webtek-ilan-panosu` deposunu açtım, bilgisayarıma klonladım ve içinde yalnızca bir başlık olan `index.html` dosyasını gönderdim. Settings → Pages bölümünden `main` dalını ve kök dizini seçerek siteyi yayına aldım.
- **Adım 1 — Anlamsal iskelet:** Sayfayı `header`, `nav`, `main`, `section` ve `footer` öğeleriyle kurdum. Menüdeki iki bağlantı `#ilanlar-bolumu` ve `#basvuru-bolumu` bölümlerine gidiyor. İlanlar bölümüne JavaScript'in dolduracağı boş `#durum` ve `#ilanlar` öğelerini koydum.
- **Adım 2 — Başvuru formu:** `#basvuru` formunu yazdım. Her alanın `label for` ile bağlı bir etiketi var. Kurallar HTML5 öznitelikleriyle: `required`, `type="email"`, `type="url"` ve telefonda `pattern="05[0-9]{9}"`. Kural bozulunca tarayıcı `title` metnini de gösteriyor. `form.js` gönderimi `preventDefault()` ile durduruyor, "Başvurunuz alındı." yazıyor ve formu temizliyor.

## Yapay zekâ kullanımı

- **Claude (Claude Code):** Ödev belgesindeki adımları özetlemek, depoyu kurmak ve yazılan kodun ne yaptığını açıklatmak için kullandım.
