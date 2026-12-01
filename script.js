
var igre = [
    { naziv: "Phantom Blade Zero", alt: "Phantom Blade Zero", cena: 48.50, popust: 19, slika: "phantom.png", platforma: "PC", kategorija: "akcija" },
    { naziv: "Call of Duty: Modern Warfare 4", alt: "Call of Duty", cena: 55.40, popust: 37, slika: "call.png", platforma: "PC", kategorija: "pucacina" },
    { naziv: "CONTROL Resonant Deluxe", alt: "CONTROL Resonant Deluxe", cena: 39.41, popust: 44, slika: "control.png", platforma: "PC", kategorija: "akcija" },
    { naziv: "Valheim", alt: "Valheim", cena: 19.70, popust: 34, slika: "valheim.png", platforma: "PC", kategorija: "avantura" },
    { naziv: "Star Wars: Galactic Racer", alt: "Star Wars", cena: 38.75, popust: 35, slika: "star.png", platforma: "PC", kategorija: "trke" },
    { naziv: "Sulfur", alt: "Sulfur", cena: 18.50, popust: 38, slika: "sulfur.png", platforma: "PC", kategorija: "pucacina" },
    { naziv: "WARDOGS", alt: "WARDOGS", cena: 32.73, popust: 18, slika: "wardogs.png", platforma: "PC", kategorija: "pucacina" },
    { naziv: "Over the Hill", alt: "Over the Hill", cena: 14.12, popust: 44, slika: "over.png", platforma: "PC", kategorija: "avantura" }
];

var korpa = [];
var ukupno = 0;


function formatCene(cena) {
    return cena.toFixed(2).replace(".", ",");
}


function prikaziIgre() {
    var kategorija = document.getElementById("kategorija").value;
    var redosled = document.getElementById("sortiranje").value;
    var trazeno = document.getElementById("pretraga").value.toLowerCase();

    var lista = igre.filter(function (igra) {
        var dobraKategorija = kategorija == "sve" || igra.kategorija == kategorija;
        var dobroIme = igra.naziv.toLowerCase().indexOf(trazeno) != -1;
        return dobraKategorija && dobroIme;
    });

    if (redosled == "cena-rastuce") {
        lista.sort(function (a, b) { return a.cena - b.cena; });
    } else if (redosled == "cena-opadajuce") {
        lista.sort(function (a, b) { return b.cena - a.cena; });
    } else if (redosled == "naziv") {
        lista.sort(function (a, b) {
            return a.naziv.toLowerCase() > b.naziv.toLowerCase() ? 1 : -1;
        });
    }

    var html = "";
    lista.forEach(function (igra) {
        html += '<div class="proizvod">' +
            '<div class="omot">' +
            '<img src="assets/img/' + igra.slika + '" alt="' + igra.alt + '"/>' +
            '<p class="popust">-' + igra.popust + '%</p>' +
            '</div>' +
            '<div class="proizvod-tekst">' +
            '<p class="oznaka">' + igra.platforma + '</p>' +
            '<h3>' + igra.naziv + '</h3>' +
            '<div class="proizvod-dno">' +
            '<p class="cena">' + formatCene(igra.cena) + ' $</p>' +
            '<button type="button" class="dugme dugme-malo dodaj">U korpu</button>' +
            '</div></div></div>';
    });

    if (lista.length == 0) {
        html = "<p>Nema igara za izabrane filtere.</p>";
    }
    document.getElementById("proizvodi").innerHTML = html;
}


function prikaziKorpu() {
    var lista = document.getElementById("stavke-korpe");
    lista.innerHTML = "";
    ukupno = 0;

    if (korpa.length == 0) {
        lista.innerHTML = '<li class="prazno">Korpa je trenutno prazna.</li>';
    }

    korpa.forEach(function (igra) {
        var li = document.createElement("li");
        li.textContent = igra.naziv + " - " + formatCene(igra.cena) + " $";
        lista.appendChild(li);
        ukupno += igra.cena;
    });

    document.getElementById("broj-u-korpi").textContent = korpa.length;
    document.getElementById("ukupno").textContent = formatCene(ukupno);
}


var forma = document.getElementById("forma");
var greske = forma.querySelectorAll(".greska");
var poruka = document.getElementById("potvrda");

var reIme = /^[A-ZČĆŽŠĐ][a-zčćžšđ]+(\s[A-ZČĆŽŠĐ][a-zčćžšđ]+)+$/;
var reEmail = /^[a-z0-9._-]+@[a-z0-9-]+(\.[a-z]{2,})+$/i;
var reTelefon = /^06\d{7,8}$/;


function proveri(i, uslov, tekstGreske) {
    try {
        if (!uslov) throw tekstGreske;
        greske[i].textContent = "";
        return true;
    } catch (err) {
        greske[i].textContent = err;
        return false;
    }
}

forma.addEventListener("submit", function (e) {
    e.preventDefault();

    var rezultati = [
        proveri(0, reIme.test(forma.ime.value.trim()), "Unesite ime i prezime velikim početnim slovom, npr. Ana Anić."),
        proveri(1, reEmail.test(forma.email.value.trim()), "Unesite ispravan email, npr. ana@primer.rs."),
        proveri(2, reTelefon.test(forma.telefon.value.trim()), "Unesite broj telefona koji počinje sa 06, npr. 0601234567."),
        proveri(3, forma.grad.value != "", "Izaberite grad."),
        proveri(4, forma.placanje.value != "", "Izaberite način plaćanja."),
        proveri(5, forma.napomena.value.length <= 200, "Napomena može imati najviše 200 karaktera.")
    ];

    if (rezultati.indexOf(false) != -1) {
        poruka.textContent = "";
    } else if (korpa.length == 0) {
        poruka.textContent = "Korpa je prazna. Dodaj bar jednu igru pre slanja porudžbine.";
    } else {
        poruka.textContent = "Hvala, " + forma.ime.value.trim() + "! Porudžbina je primljena. Ukupno: " + formatCene(ukupno) + " $.";
        forma.reset();
        korpa = [];
        prikaziKorpu();
    }
});


document.getElementById("kategorija").addEventListener("change", prikaziIgre);
document.getElementById("sortiranje").addEventListener("change", prikaziIgre);
document.getElementById("pretraga").addEventListener("input", prikaziIgre);


document.querySelector(".pretraga-polje").addEventListener("submit", function (e) {
    e.preventDefault();
});


document.addEventListener("click", function (e) {
    if (!e.target.classList.contains("dodaj")) return;

    var kartica = e.target.closest(".proizvod");
    var naziv = kartica.querySelector("h3").textContent;
    var cena = parseFloat(kartica.querySelector(".cena").textContent.replace(",", "."));

    korpa.push({ naziv: naziv, cena: cena });
    prikaziKorpu();
});


document.getElementById("nav").addEventListener("click", function (e) {
    if (e.target.tagName == "A") {
        document.getElementById("meni-prekidac").checked = false;
    }
});


prikaziIgre();
prikaziKorpu();
