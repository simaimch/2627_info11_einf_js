console.log('Hallo ich bin Paul');
console.log('Ich lerne JavaScript.');
console.log(42);
console.log(3 + 4);
console.log('3 + 4');

let namej = 'Paul';
let alter = 16;
const schule = 'Grace Hopper Gesamtschule';

console.log(namej, 'ist', alter, 'Jahre alt');

let punkte = 3;
punkte = punkte + 4;
punkte = punkte * 2;
console.log(punkte);

console.log('5' + 5);
console.log(5 + 5 + '5');
console.log('5' * 2);
console.log(10 / 4);
console.log(10 % 4);
console.log(typeof 'true');
console.log(Number('12') + 1);

let kontostand = 200;
let jahre = 2;
while (kontostand < 250) {
  kontostand = kontostand * 2.20;
  jahre++;
}
console.log(`Nach ${jahre} Jahren: ${kontostand.toFixed(2)} €`);

let noten = [2, 1, 3, 2];
let summe = 0;
for (let note of noten) {
  summe += note;
}
console.log("Durchschnitt:", summe / noten.length);