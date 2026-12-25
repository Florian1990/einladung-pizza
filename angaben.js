// Hier stehen alle Angaben zur Einladung.
// Text zwischen die Anführungszeichen schreiben, speichern, fertig.
const ANGABEN = {
  datum: "Sonntag, 18. Juli",        // z. B. "Samstag, 19. Dezember" – leer: Umfrage-Knopf oder "Verraten wir bald"
  terminumfrage: "",  // Link zur Umfrage (Doodle, Nuudel …), mit https:// – leer: kein Knopf
  uhrzeit: "",      // z. B. "ab 16 Uhr"             – leer: Zeile entfällt
  ort: "Weihnachtsbäckerei Casa Fabritius",          // z. B. "Bei uns zu Hause"      – leer: "Verraten wir bald"
  mitbringen: "",   // z. B. "Euren Lieblingsbelag"  – leer: Zeile entfällt
  anmeldung: "",    // z. B. "Bitte bis 12. Dezember"  – leer: Zeile entfällt
  whatsapp: "",     // Nummer mit Ländervorwahl, z. B. "491701234567" – leer: kein Knopf
  gastgeber: "",    // Name(n) unter dem Gruß

  // Bild oder Video: Datei in den Ordner "medien" legen und hier eintragen,
  // z. B. "medien/pizza.jpg" oder "medien/pizza.mp4"
  medium: "medien/pizzabaum.jpg",
  mediumBeschreibung: "Ein Weihnachtsbaum aus drei Pizzastücken mit einem Stern aus Teig, umgeben von Tannenzweigen, Tomaten, Basilikum und Mehl",  // kurz, was zu sehen ist (für Screenreader)
};
