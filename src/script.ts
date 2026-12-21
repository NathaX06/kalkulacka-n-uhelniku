
type Zadano = "strana" | "opsana" | "vepsana";
type Razeni = "pridani" | "obsah-vzestupne" | "obsah-sestupne" | "obvod-vzestupne" | "obvod-sestupne" | "pocet-stran";

interface Zaznam {
  pocetStran: number;
  zadano: Zadano;
  delka: number;
  strana: number;
  obvod: number;
  obsah: number;
}

let zaznamy: Zaznam[] = [];

function vypocitejStranu(n: number, delka: number, zadano: Zadano): number {
  if (zadano === "opsana") {
    return 2 * delka * Math.sin(Math.PI / n);
  }
  if (zadano === "vepsana") {
    return 2 * delka * Math.tan(Math.PI / n);
  }
  return delka;
}

function vypocitejObvod(n: number, strana: number): number {
  return n * strana;
}

function vypocitejObsah(n: number, strana: number): number {
  return (n * strana * strana) / (4 * Math.tan(Math.PI / n));
}

function popisZadani(zadano: Zadano, delka: number): string {
  const cislo = delka.toString().replace(".", ",");
  if (zadano === "opsana") return "R = " + cislo;
  if (zadano === "vepsana") return "r = " + cislo;
  return "a = " + cislo;
}

function formatuj(cislo: number): string {
  return cislo.toFixed(2).replace(".", ",");
}

const formular = document.querySelector("#formular") as HTMLFormElement;
const pocetStranInput = document.querySelector("#pocetStran") as HTMLInputElement;
const zadanoInput = document.querySelector("#zadano") as HTMLSelectElement;
const delkaInput = document.querySelector("#delka") as HTMLInputElement;
const razeniInput = document.querySelector("#razeni") as HTMLSelectElement;
const radky = document.querySelector("#radky") as HTMLTableSectionElement;
const tabulka = document.querySelector("#tabulka") as HTMLTableElement;
const prazdne = document.querySelector("#prazdne") as HTMLParagraphElement;
const pocet = document.querySelector("#pocet") as HTMLParagraphElement;
const stav = document.querySelector("#stav") as HTMLParagraphElement;
const vymazat = document.querySelector("#vymazat") as HTMLButtonElement;

function napisStav(text: string, jeChyba: boolean): void {
  stav.textContent = text;
  if (jeChyba) {
    stav.className = "alert alert-danger mt-4 mb-0";
  } else {
    stav.className = "alert alert-info mt-4 mb-0";
  }
}

function seradZaznamy(): void {
  const razeni = razeniInput.value as Razeni;

  if (razeni === "obsah-vzestupne") {
    zaznamy.sort((a: Zaznam, b: Zaznam) => a.obsah - b.obsah);
  } else if (razeni === "obsah-sestupne") {
    zaznamy.sort((a: Zaznam, b: Zaznam) => b.obsah - a.obsah);
  } else if (razeni === "obvod-vzestupne") {
    zaznamy.sort((a: Zaznam, b: Zaznam) => a.obvod - b.obvod);
  } else if (razeni === "obvod-sestupne") {
    zaznamy.sort((a: Zaznam, b: Zaznam) => b.obvod - a.obvod);
  } else if (razeni === "pocet-stran") {
    zaznamy.sort((a: Zaznam, b: Zaznam) => a.pocetStran - b.pocetStran);
  }
}

function vykresliTabulku(): void {
  radky.replaceChildren();

  zaznamy.forEach((zaznam: Zaznam, index: number) => {
    const tr = document.createElement("tr");
    const hodnoty: string[] = [
      String(index + 1),
      String(zaznam.pocetStran),
      popisZadani(zaznam.zadano, zaznam.delka),
      formatuj(zaznam.strana),
      formatuj(zaznam.obvod),
      formatuj(zaznam.obsah)
    ];

    hodnoty.forEach((hodnota: string) => {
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

formular.addEventListener("submit", (udalost: SubmitEvent): void => {
  udalost.preventDefault();

  const n = pocetStranInput.valueAsNumber;
  const delka = delkaInput.valueAsNumber;
  const zadano = zadanoInput.value as Zadano;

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

  const zaznam: Zaznam = {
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

razeniInput.addEventListener("change", (): void => {
  seradZaznamy();
  vykresliTabulku();
});

vymazat.addEventListener("click", (): void => {
  zaznamy = [];
  vykresliTabulku();
  napisStav("Všechny záznamy byly vymazány.", false);
});

vykresliTabulku();
