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
//Linie(50, 50, 200, 120);
//Kreis(300, 200, 40);
//Kreis(400, 200, 40, 'orange');
//Rechteck(100, 250, 120, 60);
//Rechteck(250, 300, 120, 60, 'lightblue');

// Maus: zeichnet ein Quadrat
//aufgabe 1 SetzeMausFarbe('violet');

/*for (let i = 0; i < 30; i++) {
  MausDrehen(90);
  MausVor(12);
  MausDrehen(-90);
  MausVor(20);
}
MausStop();
*/
/*(aufgabe 2) SetzeMausFarbe("violet")
MausStart(50,50)

for (let i = 0; i < 30; i++) {

  MausDrehen(90);
  MausVor(i); 
  MausDrehen(-90);
  MausVor(20);    
}
MausStop();
*/
SetzeMausFarbe("violet")
MausStart(350, 250)
for (let i = 0; i < 30; i++);
MausVor(150);
MausDrehen(-130)
MausVor(150)
MausDrehen(-115)
MausVor(120)
