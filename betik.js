const kartListesi = document.querySelector(".kart-listesi");

async function kavramlariYukle() {
  kartListesi.textContent = "Kavramlar yükleniyor...";
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    const kavramlar = await yanit.json();
    kartlariCiz(kavramlar);
  } catch (hata) {
    kartListesi.textContent = "Kavramlar yüklenirken bir hata oluştu.";
  }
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

kavramlariYukle();
