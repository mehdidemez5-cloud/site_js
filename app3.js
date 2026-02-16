let site = document.querySelector("body");
console.log(site.firstElementChild);

let buton = site.querySelectorAll(".accordion-item.border");
buton.forEach(item => {
    item.style.borderRadius = "10px";
    item.style.overflow = "hidden";
});

let acc1_cb1 = site.children[0].children[0].children[0].children[0].children[0];
let cb1_resim = document.createElement("img");
Object.assign(cb1_resim.style, { width: "320px", height: "500px", borderRadius: "10px" });
cb1_resim.src = "resimler/cbresim1.jpg";
acc1_cb1.insertBefore(cb1_resim, acc1_cb1.firstElementChild);

let sag_ok = site.querySelectorAll(".sag_ok");
sag_ok.forEach(item => {
    item.style = "margin-top:260px";
});

const akordiyonlar = document.querySelectorAll('#akordiyonSatır > .col-md-3');
const oklar = document.querySelectorAll('#akordiyonSatır > .sag_ok');
const anaSatir = document.getElementById('akordiyonSatır');

let kapanmaTimer;
let fareUzerindeMi = false; // Kullanıcının içeride olup olmadığını tutan bayrak

// Fare ana satıra girdiğinde
anaSatir.addEventListener('mouseenter', () => {
    fareUzerindeMi = true;
    clearTimeout(kapanmaTimer); // Sayacı durdur
});

// Fare ana satırdan çıktığında
anaSatir.addEventListener('mouseleave', () => {
    fareUzerindeMi = false;
    // Eğer sadece 1. akordiyon açık değilse (diğerleri de ekrandaysa) sayacı başlat
    const acikElemanVarMi = Array.from(akordiyonlar).slice(1).some(el => !el.classList.contains('gizli'));
    if (acikElemanVarMi) {
        zamanlayiciyiBaslat();
    }
});

oklar.forEach((ok, index) => {
    ok.onclick = function() {
        this.classList.add('gizli');

        if (akordiyonlar[index + 1]) akordiyonlar[index + 1].classList.remove('gizli');
        if (oklar[index + 1]) oklar[index + 1].classList.remove('gizli');

        zamanlayiciyiBaslat();
    };
});

function zamanlayiciyiBaslat() {
    clearTimeout(kapanmaTimer);
    
    kapanmaTimer = setTimeout(() => {
        // KONTROL: Süre dolsa bile fare üzerindeyse asla kapatma
        if (!fareUzerindeMi) {
            siraliKapat(akordiyonlar.length - 1);
        } else {
            // Fare hala üzerindeyse 2 saniye sonra tekrar kontrol et
            zamanlayiciyiBaslat();
        }
    }, 1000); // 1 saniye
}

function siraliKapat(index) {
    if (index <= 0) {
        oklar[0].classList.remove('gizli');
        return;
    }

    // Sadece görünür olanları kapat
    if (!akordiyonlar[index].classList.contains('gizli')) {
        akordiyonlar[index].classList.add('gizli');
        if (oklar[index]) oklar[index].classList.add('gizli');
    }

    setTimeout(() => {
        siraliKapat(index - 1);
    }, 200);
}

