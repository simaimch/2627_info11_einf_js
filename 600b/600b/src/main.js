import {
  Linie,
  Kreis,
  Rechteck,
  MausStart,
  MausVor,
  MausDrehen,
  MausStop,
  MausZu,
  SetzeMausFarbe,
} from './bibliothek/zeichnen.ts';

function zufallsZahl(min, max) { 
  return Math.floor(Math.random() * (max - min + 1)) + min; 
  } 

// Der Punkt (0|0) liegt unten links. x geht nach rechts, y nach oben.
// Farben sind CSS-Farben, zum Beispiel "red", "lightblue" oder "#ff8800".
/*
// Formen
Linie(50, 50, 200, 120);
Kreis(300, 200, 40);
Kreis(400, 200, 40, 'orange');
Rechteck(100, 250, 120, 60);
Rechteck(250, 300, 120, 60, 'lightblue');

// Maus: zeichnet ein Quadrat
SetzeMausFarbe('red');
MausStart(500, 100);
MausVor(100);
MausDrehen(90);
MausVor(100);
MausDrehen(90);
MausVor(100);
MausDrehen(90);
MausVor(100);
MausDrehen(90);
MausStop();
*/

/*
MausStart(100, 100);
SetzeMausFarbe("red");


for (let i=0; i<50; i++) {
  
  MausDrehen(90);
  MausVor(15);
  MausDrehen(-90);
  MausVor(15);
}
MausStop();
*/
/*
MausStart(100, 100);
SetzeMausFarbe("red");

for (let i=0; i<50; i++) {
  
  MausDrehen(90);
  SetzeMausFarbe("green0");
  MausVor(i);
  MausDrehen(-90);
  SetzeMausFarbe("blue");
  MausVor(15);
 
}
MausStop();
*/

/*
MausStart(350, 250);
SetzeMausFarbe('red');
MausDrehen(90)
for (let i = 0; i < 21; i++) {
  MausVor(i*10);
  MausDrehen(120)
  MausVor(i*10);
  MausDrehen(120)
  MausVor(i*10);
  MausDrehen(150)

}
MausStop();
*/

let a=500
let b=500
Rechteck(a,b,50,50)
Linie(a+0,b+50,a+25,b+75)
Linie(a+50,b+50,a+25,b+75)
Rechteck(a+8,b,15,25)
Rechteck(a+30,b+25,15,15)