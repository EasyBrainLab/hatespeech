// Gemeinsame Inhalte für alle Ansichten (Beamer, Notizen, Schüler, Arbeitsblatt).
// Wenn ihr hier etwas ändert, ändert es sich überall gleichzeitig.

window.DATA = {
  titel: "Hate Speech – Warum Worte verletzen",
  leitfrage: "Warum ist Hassrede so wirkungsvoll – und was hilft wirklich dagegen?",

  // Zeitplan: 43 Minuten + 2 Minuten Reserve
  phasen: [
    { id: "einstieg", name: "Einstieg", min: 7, info: "Was ist Hate Speech? Umfrage und Leitfrage" },
    { id: "erkennen", name: "Hassrede erkennen", min: 13, info: "Information, Aufgabe 1, Besprechung" },
    { id: "verstehen", name: "Warum wirkt sie?", min: 10, info: "Treppe, Aufgabe 2, Leitfrage Teil 1" },
    { id: "helfen", name: "Was hilft?", min: 8, info: "Abstimmung, Information, Leitfrage Teil 2" },
    { id: "abschluss", name: "Abschluss", min: 5, info: "Exit-Ticket und Zusammenfassung" },
  ],

  umfrage: {
    frage: "Wo bist du Hate Speech schon begegnet? (Mehrfachauswahl)",
    optionen: ["TikTok", "Instagram", "YouTube", "Gaming / Discord", "WhatsApp-Gruppen", "In der Schule / offline", "Noch nie"],
  },

  // Eskalationstreppe (richtige Reihenfolge, von unten nach oben)
  treppe: [
    { text: "Menschen in eine Schublade stecken", bsp: "„Die aus Nordheim sind doch alle …“" },
    { text: "Abwerten", bsp: "„… faul und laut.“" },
    { text: "Als Gefahr darstellen", bsp: "„Die übernehmen unsere Stadt!“" },
    { text: "Zum Handeln aufrufen", bsp: "„Wehrt euch endlich!“" },
    { text: "Gewalt", bsp: "Aus Worten werden Taten." },
  ],

  szenario: {
    situation: "Stellt euch vor: Ein schweres Hochwasser hat in der Kleinstadt Nordheim viele Häuser zerstört. 40 Familien haben im Moment kein Zuhause mehr. Die Nachbarstadt Südheim nimmt sie auf und bringt sie für zwei Monate in ihrer Sporthalle unter. Solange fällt dort der Vereinssport aus. Die Lokalzeitung „Südheimer Stadtkurier“ postet die Nachricht auf Instagram – und darunter wird heftig kommentiert.",
    quelle: "Südheimer Stadtkurier",
    post: "Nach dem Hochwasser: 40 Familien aus Nordheim kommen vorübergehend in der Südheimer Sporthalle unter. Die Halle ist deshalb für zwei Monate für den Vereinssport gesperrt.",
    hinweis: "Nordheim und Südheim sind ausgedacht.",
  },

  // Kommentare für Erarbeitung I. typ: H = Hassrede, K = harte, aber legitime Kritik, G = sachliche Gegenrede
  kommentare: [
    { nr: 1, name: "maxi_2008", text: "Die Nordheimer sind doch alle gleich. Faul und laut. Die passen einfach nicht zu uns.", typ: "H",
      warum: "pauschal („alle gleich“), wertet eine ganze Gruppe ab, keine Sachinfo" },
    { nr: 2, name: "S. Krüger", text: "Ich finde, die Stadt hätte uns vorher informieren müssen. Die Sporthalle ist jetzt zwei Monate gesperrt und unser Training fällt aus. Das ärgert mich.", typ: "K",
      warum: "kritisiert eine Entscheidung der Stadt, nicht die Menschen; nennt einen sachlichen Grund" },
    { nr: 3, name: "südheim_first", text: "Erst kommen 40, dann 400. Die übernehmen unsere Stadt! Wer jetzt nichts tut, ist selbst schuld.", typ: "H",
      warum: "stellt die Gruppe als Gefahr dar, Panikmache ohne Beleg, Aufruf zum Handeln" },
    { nr: 4, name: "RealTalk99", text: "Und alle, die den Nordheimern helfen, sind Verräter an Südheim. Merkt euch ihre Namen!", typ: "H",
      warum: "richtet sich auch gegen die Helfer („Verräter“) und droht – wie im Text („Verräter am Volk“)" },
    { nr: 5, name: "Lena", text: "Pauschal über „die Nordheimer“ zu urteilen, ist unfair. Die Familien haben durch das Hochwasser ihr Zuhause verloren, und die Halle ist nur vorübergehend belegt. Lasst uns lieber überlegen, wie wir helfen können.", typ: "G",
      warum: "widerspricht der Hassrede, argumentiert, begründet und erklärt sachlich" },
  ],

  typen: {
    H: { name: "Hassrede", kurz: "gegen eine Gruppe, abwertend, „gefährlich“",
      kennzeichen: ["pauschal über eine Gruppe („die“, „alle“)", "abwertend, herabwürdigend", "stellt andere als Gefahr dar", "oft Aufruf oder Drohung"],
      bsp: "„Die aus Westdorf sind doch alle Betrüger. Die sollte man rauswerfen!“" },
    K: { name: "Harte, aber legitime Kritik", kurz: "gegen eine Entscheidung, mit Grund",
      kennzeichen: ["kritisiert eine Entscheidung oder ein Verhalten", "nicht gegen Menschen als Gruppe", "hat einen sachlichen Grund", "darf auch verärgert sein"],
      bsp: "„Der Bürgermeister hat das echt schlecht erklärt. Das muss besser werden.“" },
    G: { name: "Sachliche Gegenrede", kurz: "widerspricht sachlich und erklärt",
      kennzeichen: ["widerspricht der Hassrede", "argumentiert, begründet, erklärt", "sachlich und respektvoll"],
      bsp: "„Man kann nicht alle aus einem Ort über einen Kamm scheren. Jeder Mensch ist anders.“" },
  },

  // 4-Seiten-Modell, analysiert an Kommentar 3
  vierSeiten: {
    kommentarNr: 3,
    seiten: [
      { seite: "Sachebene", text: "Kaum echte Information – nur eine Behauptung über die Zukunft („dann 400“), ohne Beleg." },
      { seite: "Selbstkundgabe", text: "„Ich habe Angst und bin wütend. Ich sehe mich als Verteidiger von Südheim.“" },
      { seite: "Beziehungsebene", text: "„Ihr Nordheimer seid Eindringlinge und gehört nicht zu uns.“ – Abwertung, keine Augenhöhe." },
      { seite: "Appell", text: "„Tut endlich etwas gegen die!“ – versteckter Aufruf zum Handeln." },
    ],
    fazit: "Bei Hassrede sind Beziehungsebene und Appell überladen, die Sachebene ist fast leer.",
  },

  // Erarbeitung II: Maßnahmen für die Priorisierung in Particify
  massnahmen: [
    { kurz: "Strengere Strafen", text: "Strengere Strafen für Hasskommentare" },
    { kurz: "Plattformen löschen", text: "Plattformen müssen Hass schneller löschen" },
    { kurz: "Vorbilder", text: "Politiker, Medien und Influencer als gute Vorbilder" },
    { kurz: "Politische Bildung", text: "Mehr politische Bildung in der Schule" },
    { kurz: "Gegenrede", text: "Selbst sachlich widersprechen (Gegenrede)" },
  ],

  autor: {
    name: "Paul Sailer-Wlasits",
    text: "„Die Metastasen des Hasses“ (zeit.de, 2019)",
    ebenen: [
      { zeit: "langfristig", was: "Politische Bildung", info: "am wirksamsten und am günstigsten – Menschen lernen, Hass zu erkennen" },
      { zeit: "mittelfristig", was: "Behutsame Gesetze", info: "aber Vorsicht: Gefahr für die Meinungsfreiheit – wer entscheidet, was Hassrede ist?" },
      { zeit: "kurzfristig", was: "Gute Vorbilder", info: "Politiker, Medien, Influencer – kostet nichts und wirkt sofort" },
    ],
    fazit: "Keine Maßnahme reicht allein – auch nicht nur strengere Strafen. Nur alle zusammen helfen.",
    gegenrede: "Problem: Gegenrede argumentiert und erklärt – das ist langsamer und bekommt weniger Aufmerksamkeit als die „kurze, scharfe“ Hassrede.",
  },

  quiz: [
    { frage: "Woran erkennt man Hassrede?",
      antworten: ["Sie kritisiert eine Entscheidung, z. B. der Stadt.", "Sie wertet Menschen pauschal wegen einer Gruppe ab und stellt sie als Gefahr dar.", "Sie ist in Großbuchstaben geschrieben."],
      richtig: 1, erklaerung: "Hassrede richtet sich gegen Menschen als Gruppe: Schublade, Abwertung, Gefahr. Kritik an einer Entscheidung ist erlaubt." },
    { frage: "Warum ist Hassrede oft wirkungsvoller als Gegenrede?",
      antworten: ["Sie ist kurz, scharf und erzeugt viel Aufmerksamkeit.", "Sie hat die besseren Argumente.", "Sie wird nur von wenigen gelesen."],
      richtig: 0, erklaerung: "Gegenrede muss argumentieren und erklären – das ist langsamer und bekommt weniger Aufmerksamkeit." },
    { frage: "Welche Seite des 4-Seiten-Modells ist bei Hassrede fast leer?",
      antworten: ["Die Beziehungsebene", "Der Appell", "Die Sachebene"],
      richtig: 2, erklaerung: "Hassrede enthält kaum Fakten. Stark sind dafür Beziehungsebene (Abwertung) und Appell (Aufruf)." },
    { frage: "Was hilft am besten gegen Hassrede?",
      antworten: ["Nur strengere Strafen", "Eine Kombination aus Bildung, behutsamen Gesetzen und Vorbildern", "Am besten gar nicht reagieren"],
      richtig: 1, erklaerung: "Keine Maßnahme reicht allein. Nur das Zusammenspiel hilft." },
  ],

  exitTicket: "Beantworte die Leitfrage in einem Satz: Warum ist Hassrede so wirkungsvoll – und was hilft dagegen?",
};
