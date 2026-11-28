// veri.js: ilanları getirir. Sayfayla ilgili hiçbir şey bilmez.
// Bir ES modülüdür: dışarıya yalnızca export ile verilen ilanlariGetir çıkar.

export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);

  // fetch, 404'te bile hata fırlatmaz; yalnızca ağ koptuğunda fırlatır.
  // Bu yüzden yanit.ok (durum kodu 200-299 mu?) değerine kendimiz bakıyoruz.
  if (!yanit.ok) {
    throw new Error(`HTTP ${yanit.status}`);
  }

  // Gövdeyi JSON olarak okuyup döndürür; çağıran taraf await ile diziyi alır.
  return await yanit.json();
}
