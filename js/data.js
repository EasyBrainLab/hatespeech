// Gemeinsame Inhalte für alle Ansichten (Beamer, Notizen, Schüler, Arbeitsblatt).
// Wenn ihr hier etwas ändert, ändert es sich überall gleichzeitig.

window.DATA = {
  titel: "Hate Speech – Warum Worte verletzen",
  leitfrage: "Warum ist Hassrede so wirkungsvoll – und was hilft wirklich dagegen?",

  // Zeitplan: 45 Minuten
  phasen: [
    { id: "einstieg", name: "Einstieg", min: 5 },
    { id: "input", name: "Input: Eskalationstreppe", min: 7 },
    { id: "erarbeitung1", name: "Erarbeitung I", min: 10 },
    { id: "sicherung1", name: "Sicherung I", min: 8 },
    { id: "erarbeitung2", name: "Erarbeitung II", min: 9 },
    { id: "sicherung2", name: "Sicherung II", min: 6 },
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
    quelle: "Südheimer Stadtkurier",
    post: "Nach dem Hochwasser: 40 Familien aus Nordheim kommen vorübergehend in der Südheimer Sporthalle unter.",
    hinweis: "Nordheim und Südheim sind ausgedacht.",
  },

  // Kommentare für Erarbeitung I. typ: H = Hassrede, K = harte, aber legitime Kritik, G = kultivierte Gegenrede
  kommentare: [
    { nr: 1, name: "maxi_2008", text: "Die Nordheimer sind doch alle gleich. Faul und laut. Die passen einfach nicht zu uns.", typ: "H",
      warum: "pauschal („alle gleich“), wertet eine ganze Gruppe ab, keine Sachinfo" },
    { nr: 2, name: "S. Krüger", text: "Ich finde, die Stadt hätte uns vorher informieren müssen. Die Sporthalle ist jetzt zwei Monate gesperrt und unser Training fällt aus. Das ärgert mich.", typ: "K",
      warum: "kritisiert eine Entscheidung der Stadt, nicht die Menschen; nennt einen sachlichen Grund" },
    { nr: 3, name: "suedheim_first", text: "Erst kommen 40, dann 400. Die übernehmen unsere Stadt! Wer jetzt nichts tut, ist selbst schuld.", typ: "H",
      warum: "stellt die Gruppe als Gefahr dar, Panikmache ohne Beleg, Aufruf zum Handeln" },
    { nr: 4, name: "RealTalk99", text: "Und alle, die den Nordheimern helfen, sind Verräter an Südheim. Merkt euch ihre Namen!", typ: "H",
      warum: "richtet sich auch gegen die Helfer („Verräter“) und droht – wie im Text („Verräter am Volk“)" },
    { nr: 5, name: "Lena", text: "Pauschal über „die Nordheimer“ zu urteilen, ist unfair. Die Familien haben durch das Hochwasser ihr Zuhause verloren, und die Halle ist nur vorübergehend belegt. Lasst uns lieber überlegen, wie wir helfen können.", typ: "G",
      warum: "widerspricht der Hassrede, argumentiert, begründet und erklärt sachlich" },
    { nr: 6, name: "tom.h", text: "Die Infos kamen viel zu spät und die Organisation war echt chaotisch. Aber die Familien können ja nichts dafür.", typ: "K",
      warum: "deutliche Kritik an der Organisation, aber nicht gegen die Menschen gerichtet" },
  ],

  typen: {
    H: { name: "Hassrede", kennzeichen: ["pauschal über eine Gruppe („die“, „alle“)", "abwertend, herabwürdigend", "stellt andere als Gefahr dar", "Aufruf oder Drohung", "kurz, scharf, emotional, kaum Sachinfo"] },
    K: { name: "Harte, aber legitime Kritik", kennzeichen: ["kritisiert eine Entscheidung oder ein Verhalten", "nicht gegen Menschen als Gruppe", "hat einen sachlichen Grund", "darf auch verärgert sein"] },
    G: { name: "Kultivierte Gegenrede", kennzeichen: ["widerspricht der Hassrede", "argumentiert, begründet, erklärt", "sachlich und respektvoll", "meist länger und ruhiger"] },
  },

  // 4-Seiten-Modell, analysiert an Kommentar 3
  vierSeiten: {
    kommentarNr: 3,
    seiten: [
      { seite: "Sachseite", text: "Kaum echte Information – nur eine Behauptung über die Zukunft („dann 400“), ohne Beleg." },
      { seite: "Selbstkundgabe", text: "„Ich habe Angst und bin wütend. Ich sehe mich als Verteidiger von Südheim.“" },
      { seite: "Beziehungsseite", text: "„Ihr Nordheimer seid Eindringlinge und gehört nicht zu uns.“ – Abwertung, keine Augenhöhe." },
      { seite: "Appell", text: "„Tut endlich etwas gegen die!“ – versteckter Aufruf zum Handeln." },
    ],
    fazit: "Bei Hassrede sind Beziehungsseite und Appell überladen, die Sachseite ist fast leer.",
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
      { zeit: "langfristig", was: "Politische Bildung", info: "für den Autor die „wirksamste und günstigste“ Maßnahme" },
      { zeit: "mittelfristig", was: "Behutsame Gesetze", info: "aber Vorsicht: Gefahr für die Meinungsfreiheit – wer entscheidet, was Hassrede ist?" },
      { zeit: "kurzfristig", was: "Vorbilder", info: "Politiker und Medien – kostet nichts und geht sofort" },
    ],
    fazit: "Keine Maßnahme reicht allein (auch nicht nur strengere Strafen). Nur alle zusammen helfen – wie eine Therapie mit mehreren Bausteinen.",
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
      antworten: ["Die Beziehungsseite", "Der Appell", "Die Sachseite"],
      richtig: 2, erklaerung: "Hassrede enthält kaum Fakten. Stark sind dafür Beziehungsseite (Abwertung) und Appell (Aufruf)." },
    { frage: "Was hilft laut dem Autor am besten gegen Hassrede?",
      antworten: ["Nur strengere Strafen", "Eine Kombination aus Bildung, behutsamen Gesetzen und Vorbildern", "Am besten gar nicht reagieren"],
      richtig: 1, erklaerung: "Laut Sailer-Wlasits reicht keine Maßnahme allein. Nur das Zusammenspiel hilft." },
  ],

  exitTicket: "Beantworte die Leitfrage in einem Satz: Warum ist Hassrede so wirkungsvoll – und was hilft dagegen?",
};
