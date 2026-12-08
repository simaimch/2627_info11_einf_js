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
/*
SetzeMausFarbe("red");
MausStart(200, 350);

Aufgabe 3
/*
for (let i = 0; i<15; i++){
MausVor(i*12)
MausDrehen(120)
MausVor(i*12)
MausDrehen(120)
MausVor(i*12)
MausDrehen(150)
}

MausFarbe("blue")
MausStart(700, 250)
*/

function zeichneHaus(x,y) {
  Rechteck(x, y, 120, 200
    )
    linie(x,y+70, x+35, y+200)

}

zeichneHaus(30, 30)