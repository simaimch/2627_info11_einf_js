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

// Der Punkt (0|0) liegt unten links. x geht nach rechts, y nach oben.
// Farben sind CSS-Farben, zum Beispiel "red", "lightblue" oder "#ff8800".

// Formen
/*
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

/*aufgabe1
SetzeMausFarbe('rot');
MausStart(50, 50);

for(let i= 0; i<30; i++){

  MausDrehen(90);
  MausVor(i+1);
  MausDrehen(-90);
  MausVor(20);
 



SetzeMausFarbe('violet');
MausStart(50, 50);
MausDrehen(90);
MausVor(12);
MausDrehen(-90);
MausVor(20);

SetzeMausFarbe('violet');
MausDrehen(90);
MausVor(12);
MausDrehen(-90);
MausVor(20);
*/

SetzeMausFarbe('violet');
MausStart(50, 50);

for(let i= 0; i<30; i++){

  MausDrehen(90);
  MausVor(i+1);
  MausDrehen(-90);
  MausVor(20);
 }