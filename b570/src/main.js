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

/*SetzeMausFarbe('red');
MausStart(350, 250);
for(let i= 0; i< 21; i++){
 MausVor(i * 10)
 MausDrehen(120);
 MausVor(i * 10);
 MausDrehen(120);
 MausVor(i * 10)
 MausDrehen(150)
 }
 */

 Rechteck(100, 50, 80, 60) 
 Linie(100, 110, 150, 160);
 Linie(180, 110, 150, 160);