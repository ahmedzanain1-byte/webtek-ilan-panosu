// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// --- Başvuracaklarım listesi ---------------------------------------------
// localStorage'da "basvuracaklarim" anahtarıyla, ilan id'lerinden oluşan bir
// dizi olarak saklanır. Örnek değer: [2,7]
const ANAHTAR = "basvuracaklarim";

// Kayıtlı listeyi okur. Kayıt yoksa (null), bozuksa ya da depolama
// kapalıysa (gizli pencere) boş dizi döner; sayfa yine çalışır.
function listeyiOku() {
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayit) ? kayit : [];
  } catch {
    return [];
  }
}

let basvuracaklarim = listeyiOku();

function listeyiKaydet() {
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklarim));
  } catch {
    // Depolama kapalıysa liste yalnızca bu sayfa açıkken kalır.
  }
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

function dugmeYazisi(id) {
  return basvuracaklarim.includes(id) ? "Listemden çıkar" : "Listeme ekle";
}
// -------------------------------------------------------------------------

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";              // formun içinde olmasa da açıkça "button"
  dugme.className = "basvur";
  dugme.textContent = dugmeYazisi(ilan.id);

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Süzgeci (#alan) ve aramayı (#arama) birlikte uygular, kalanları çizer.
// Hiç ilan kalmazsa ciz() durumu "bos" yapar.
function suz() {
  const secilenAlan = $("#alan").value;
  // "tr" yerel ayarı: "I" → "ı", "İ" → "i" doğru küçülür (MARTI → martı)
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUyuyor = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = `${ilan.pozisyon} ${ilan.firma}`.toLocaleLowerCase("tr");
    return alanUyuyor && metin.includes(aranan);
  });

  ciz(sonuc);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

// Olay delegasyonu: her karta ayrı dinleyici yerine #ilanlar üzerinde tek dinleyici.
// Kartlar her süzgeçte yeniden üretildiği için bu dinleyici hep geçerli kalır.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;                         // düğme dışında bir yere tıklandı

  // dataset değeri her zaman metindir ("2"); dizideki id'ler sayı (2).
  // Çevirmezsek includes("2") hiçbir zaman true olmaz.
  const id = Number(dugme.closest(".kart").dataset.id);

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((x) => x !== id);
  } else {
    basvuracaklarim.push(id);
  }

  listeyiKaydet();
  sayaciGuncelle();
  dugme.textContent = dugmeYazisi(id);
});

sayaciGuncelle();

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    // fetch, 404'te bile hata fırlatmaz; yalnızca ağ koptuğunda fırlatır.
    // Bu yüzden yanit.ok (durum kodu 200-299 mu?) değerine kendimiz bakıyoruz.
    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }

    // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.
    // json() bir Promise döndürür; await olmadan ilanlar dizi değil Promise olur.
    ilanlar = await yanit.json();

    suz();   // ciz(ilanlar) yerine: o anki süzgeç ve arama değerleri de hesaba katılır
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
