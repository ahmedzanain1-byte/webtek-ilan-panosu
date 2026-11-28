// form.js: başvuru formunu sayfa yenilenmeden karşılar.
// Gerçekte bir yere gönderilmiyor; sitenin sunucusu yok.

const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

// submit olayı yalnızca form geçerliyse gelir: required, type ve pattern
// kurallarından biri bozuksa tarayıcı gönderimi kendisi durdurur.
form.addEventListener("submit", (olay) => {
  olay.preventDefault();               // sayfa yenilenmesin
  ileti.textContent = "Başvurunuz alındı.";
  form.reset();                        // alanları temizle
});

// Kullanıcı yeniden yazmaya başlayınca eski ileti kalkar.
form.addEventListener("input", () => {
  ileti.textContent = "";
});
