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
SetzeMausFarbe('blue');
MausStart(350, 350);

for (let i = 0 ;i<15; i++){
  const laenge=i*10
  MausVor(laenge);
MausDrehen(120);
MausVor(laenge);
MausDrehen(120);
MausVor(laenge);
 MausDrehen(150);
}
*/ 

function zeicheHaus(x,y) {
  Rechteck(x,y,70, 70)
  Linie(x,y+70,x+35,y+130)
  Linie(x+70,y+70,x+35,y+130)
  Rechteck(x+5,y,15,30)
  
}

zeicheHaus(20, 20)

