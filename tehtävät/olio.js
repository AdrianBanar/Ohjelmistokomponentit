const opiskelija = {
  nimi: "Adrian Banar",
  ikä: 20,
  kurssi: "Ohjelmointitekniikka",
};

console.log("Opiskelija:");
console.log(`Nimi: ${opiskelija.nimi}, Ikä: ${opiskelija.ikä}, Kurssi: ${opiskelija.kurssi}`);

class Auto {
  constructor(merkki, malli, vuosimalli) {
    this.merkki = merkki;
    this.malli = malli;
    this.vuosimalli = vuosimalli;
  }

  tulostaTiedot() {
    console.log(`Auto: ${this.merkki} ${this.malli} (${this.vuosimalli})`);
  }
}

const auto1 = new Auto("Toyota", "Corolla", 2016);
const auto2 = new Auto("Volvo", "V70", 2012);

auto1.tulostaTiedot();
auto2.tulostaTiedot();

const kirjat = [
  { nimi: "Tuntematon sotilas", kirjailija: "Väinö Linna", vuosi: 1954 },
  { nimi: "Sinuhe egyptiläinen", kirjailija: "Mika Waltari", vuosi: 1945 },
  { nimi: "Harry Potter ja viisasten kivi", kirjailija: "J. K. Rowling", vuosi: 1997 },
];

console.log("Kirjat:");
kirjat.forEach((k, idx) => {
  console.log(`${idx + 1}. ${k.nimi} — ${k.kirjailija} (${k.vuosi})`);
});

console.log("\n--- Tehtävä 1: Taulukon dekonstruktio ---");
const numerot = [10, 20, 30, 40];
const [eka, ...loput] = numerot;
console.log(eka);
console.log(loput);

console.log("\n--- Tehtävä 2: Olion dekonstruktio ---");
const opiskelija2 = {
  nimi: "Ville",
  ika: 34,
  koulutus: "Datanomi",
  kaupunki: "Helsinki",
};
const { nimi, ika, ...muutTiedot } = opiskelija2;
console.log(nimi);
console.log(ika);
console.log(muutTiedot);

console.log("\n--- Tehtävä 3: Spread taulukko ---");
const backend = ["Node.js", "SQL"];
const frontend = ["HTML", "CSS", "JavaScript"];
const fullstack = [...backend, ...frontend, "Git"];
console.log(fullstack);

console.log("\n--- Tehtävä 4: Spread olio ---");
const perusTiedot = { nimi: "Anna", ika: 19 };
const lisatiedot = { kaupunki: "Espoo", harrastus: "Ohjelmointi" };
const kayttaja = { ...perusTiedot, ...lisatiedot, aktiivinen: true };
console.log(kayttaja);



