"use strict";
let zaznamy = [];
function vypocitejStranu(n, delka, zadano) {
    if (zadano === "opsana") {
        return 2 * delka * Math.sin(Math.PI / n);
    }
    if (zadano === "vepsana") {
        return 2 * delka * Math.tan(Math.PI / n);
    }
    return delka;
}
function vypocitejObvod(n, strana) {
    return n * strana;
}
function vypocitejObsah(n, strana) {
    return (n * strana * strana) / (4 * Math.tan(Math.PI / n));
}
function popisZadani(zadano, delka) {
    const cislo = delka.toString().replace(".", ",");
    if (zadano === "opsana")
        return "R = " + cislo;
    if (zadano === "vepsana")
        return "r = " + cislo;
    return "a = " + cislo;
}
function formatuj(cislo) {
    return cislo.toFixed(2).replace(".", ",");
}
const formular = document.querySelector("#formular");
const pocetStranInput = document.querySelector("#pocetStran");
const zadanoInput = document.querySelector("#zadano");
const delkaInput = document.querySelector("#delka");
const razeniInput = document.querySelector("#razeni");
const radky = document.querySelector("#radky");
const tabulka = document.querySelector("#tabulka");
const prazdne = document.querySelector("#prazdne");
const pocet = document.querySelector("#pocet");
const stav = document.querySelector("#stav");
const vymazat = document.querySelector("#vymazat");
function napisStav(text, jeChyba) {
    stav.textContent = text;
    if (jeChyba) {
        stav.className = "alert alert-danger mt-4 mb-0";
    }
    else {
        stav.className = "alert alert-info mt-4 mb-0";
    }
}
function seradZaznamy() {
    const razeni = razeniInput.value;
    if (razeni === "obsah-vzestupne") {
        zaznamy.sort((a, b) => a.obsah - b.obsah);
    }
    else if (razeni === "obsah-sestupne") {
        zaznamy.sort((a, b) => b.obsah - a.obsah);
    }
    else if (razeni === "obvod-vzestupne") {
        zaznamy.sort((a, b) => a.obvod - b.obvod);
    }
    else if (razeni === "obvod-sestupne") {
        zaznamy.sort((a, b) => b.obvod - a.obvod);
    }
    else if (razeni === "pocet-stran") {
        zaznamy.sort((a, b) => a.pocetStran - b.pocetStran);
    }
}
function vykresliTabulku() {
    radky.replaceChildren();
    zaznamy.forEach((zaznam, index) => {
        const tr = document.createElement("tr");
        const hodnoty = [
            String(index + 1),
            String(zaznam.pocetStran),
            popisZadani(zaznam.zadano, zaznam.delka),
            formatuj(zaznam.strana),
            formatuj(zaznam.obvod),
            formatuj(zaznam.obsah)
        ];
        hodnoty.forEach((hodnota) => {
            const td = document.createElement("td");
            td.textContent = hodnota;
            tr.appendChild(td);
        });
        radky.appendChild(tr);
    });
    const n = zaznamy.length;
    pocet.textContent = n + " " + (n === 1 ? "záznam" : n >= 2 && n <= 4 ? "záznamy" : "záznamů");
    tabulka.hidden = n === 0;
    prazdne.hidden = n !== 0;
}
formular.addEventListener("submit", (udalost) => {
    udalost.preventDefault();
    const n = pocetStranInput.valueAsNumber;
    const delka = delkaInput.valueAsNumber;
    const zadano = zadanoInput.value;
    if (isNaN(n) || n < 3 || n % 1 !== 0) {
        napisStav("Počet stran musí být celé číslo alespoň 3.", true);
        return;
    }
    if (n > 1000) {
        napisStav("Počet stran je příliš velký (maximum je 1000).", true);
        return;
    }
    if (isNaN(delka) || delka <= 0) {
        napisStav("Délka musí být kladné číslo.", true);
        return;
    }
    const strana = vypocitejStranu(n, delka, zadano);
    const zaznam = {
        pocetStran: n,
        zadano: zadano,
        delka: delka,
        strana: strana,
        obvod: vypocitejObvod(n, strana),
        obsah: vypocitejObsah(n, strana)
    };
    zaznamy.push(zaznam);
    seradZaznamy();
    vykresliTabulku();
    napisStav(n + "-úhelník: obvod " + formatuj(zaznam.obvod) + ", obsah " + formatuj(zaznam.obsah) + ". Záznam přidán.", false);
});
razeniInput.addEventListener("change", () => {
    seradZaznamy();
    vykresliTabulku();
});
vymazat.addEventListener("click", () => {
    zaznamy = [];
    vykresliTabulku();
    napisStav("Všechny záznamy byly vymazány.", false);
});
vykresliTabulku();
