const kartListesi = document.querySelector(".kart-listesi");
const aramaKutusu = document.getElementById("arama-kutusu");
const haftaDugmeleri = document.querySelectorAll(".hafta-dugmeleri button");
const sonucSayisi = document.getElementById("sonuc-sayisi");
const temaDugmesi = document.getElementById("tema-dugmesi");

let tumKavramlar = [];
let seciliHafta = "Tümü";

async function kavramlariYukle() {
  kartListesi.textContent = "Kavramlar yükleniyor...";
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    tumKavramlar = await yanit.json();
    listeyiGuncelle();
  } catch (hata) {
    kartListesi.textContent = "Kavramlar yüklenirken bir hata oluştu.";
  }
}

function listeyiGuncelle() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  const filtrelenmis = tumKavramlar.filter((kavram) => {
    const haftaUygun =
      seciliHafta === "Tümü" || "Hafta " + kavram.hafta === seciliHafta;

    const terim = kavram.terim.toLocaleLowerCase("tr");
    const tanim = kavram.tanim.toLocaleLowerCase("tr");
    const aramaUygun =
      aranan === "" || terim.includes(aranan) || tanim.includes(aranan);

    return haftaUygun && aramaUygun;
  });

  if (filtrelenmis.length === 0) {
    sonucSayisi.textContent = "0 kavram gösteriliyor";
    kartListesi.textContent = "Aramanıza uygun kavram yok.";
    return;
  }

  sonucSayisi.textContent = filtrelenmis.length + " kavram gösteriliyor";
  kartlariCiz(filtrelenmis);
}

function kartlariCiz(liste) {
  kartListesi.innerHTML = "";

  liste.forEach((kavram) => {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim + " ";

    const ingilizce = document.createElement("span");
    ingilizce.className = "ingilizce";
    ingilizce.textContent = kavram.ingilizce;
    baslik.appendChild(ingilizce);

    const hafta = document.createElement("p");
    hafta.className = "hafta-etiketi";
    hafta.textContent = "Hafta " + kavram.hafta;

    const tanim = document.createElement("p");
    tanim.className = "tanim";
    tanim.textContent = kavram.tanim;

    const ornek = document.createElement("p");
    ornek.className = "ornek";
    const ornekBaslik = document.createElement("strong");
    ornekBaslik.textContent = "Örnek: ";
    ornek.appendChild(ornekBaslik);
    ornek.appendChild(document.createTextNode(kavram.ornek));

    kart.appendChild(baslik);
    kart.appendChild(hafta);
    kart.appendChild(tanim);
    kart.appendChild(ornek);

    kartListesi.appendChild(kart);
  });
}

aramaKutusu.addEventListener("input", listeyiGuncelle);

haftaDugmeleri.forEach((dugme) => {
  if (dugme.textContent === "Tümü") {
    dugme.classList.add("secili");
  }

  dugme.addEventListener("click", () => {
    haftaDugmeleri.forEach((d) => d.classList.remove("secili"));
    dugme.classList.add("secili");
    seciliHafta = dugme.textContent;
    listeyiGuncelle();
  });
});

temaDugmesi.addEventListener("click", () => {
  document.body.classList.toggle("koyu-tema");

  if (document.body.classList.contains("koyu-tema")) {
    temaDugmesi.textContent = "Açık Tema";
  } else {
    temaDugmesi.textContent = "Koyu Tema";
  }
});

kavramlariYukle();
