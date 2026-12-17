// Sprechernotizen pro Folie (gleiche Reihenfolge wie die Folien in index.html).
// Erscheinen in der Referentenansicht (Taste R) und auf der Notizen-Seite fürs Handy.
// say = was ihr sagt · do = was ihr tut · info = Lösung / Hintergrund aus dem Text
// Grundsatz der Stunde: erst die Klasse fragen, dann kurz erklären, dann Aufgabe, dann gemeinsam prüfen.

window.NOTES = [
  { titel: 'Titel', say: ['Begrüßen, euch kurz vorstellen, Thema nennen.'], do: [], info: [] },

  { titel: 'Was ist Hate Speech?', say: ['„Was versteht ihr unter Hate Speech? Kennt ihr Beispiele?“'],
    do: ['Erst 3–4 Meldungen sammeln und kurz aufgreifen.', 'Dann „Erklärung zeigen“ und die 3 Merkmale erklären: Schublade – Abwertung – Gefahr.', 'Insgesamt ca. 3 Min.'],
    info: ['Textbezug: Festlegen auf Identität, Herabwürdigung, „Gefahr für das je Eigene“ (Z. 40–48).', 'Falls jemand fragt „Ist jede Beleidigung Hassrede?“ → Nein: Hassrede richtet sich gegen Menschen wegen einer Gruppe.'] },

  { titel: 'Umfrage', say: ['„Jetzt wisst ihr, was gemeint ist: Wo seid ihr Hate Speech schon begegnet? Scannt den QR-Code – die Umfrage ist anonym.“'],
    do: ['„📊 Ergebnisse zeigen“ klicken → ins Fenster klicken → Taste S (Abstimmung startet).', 'Nach ca. 2 Min.: S (stoppen), dann Leertaste (Diagramm). Zurück mit „Zurück zur Folie“.', 'Kurz nachfragen: „Was fällt euch auf?“'],
    info: ['Keine Namen, keine Details abfragen.'] },

  { titel: 'Leitfrage', say: ['Leitfrage vorlesen lassen (ein Schüler liest vor).', '„Am Ende der Stunde könnt ihr diese Frage beantworten. Dafür gehen wir in drei Schritten vor.“'],
    do: ['Die drei Schritte nur kurz nennen.'], info: [] },

  { titel: 'Hassrede, Kritik, Gegenrede', say: ['Die drei Spalten kurz erklären, jeweils das Beispiel vorlesen.', 'Wichtig: Kritik ist erlaubt! Hassrede richtet sich gegen Menschen als Gruppe.', 'Kurzer Check: Satz vorlesen, Klasse antworten lassen, dann „Auflösen“.'],
    do: ['Ca. 3 Min. – das ist die Grundlage für Aufgabe 1.', 'Fragen klären, bevor die Aufgabe startet.'], info: [] },

  { titel: 'Aufgabe 1', say: ['Kurz die Situation erzählen: Hochwasser in Nordheim, 40 Familien ziehen für zwei Monate in die Südheimer Sporthalle, der Vereinssport fällt aus, die Zeitung postet das auf Instagram.', '„Jetzt seid ihr dran: Nennt für jeden Kommentar die Art und erläutert eure Zuordnung mit einem Kennzeichen. Ihr habt 6 Minuten.“'],
    do: ['Arbeitsblätter verteilen (1 pro Paar).', 'Timer starten (T), herumgehen, helfen.', 'Wer früher fertig ist: Zusatzaufgabe (Gegenrede zu Kommentar 1).'],
    info: ['Lösung: 1 H · 2 K · 3 H · 4 H · 5 G'] },

  { titel: 'Besprechung Aufgabe 1', say: ['„Welches Paar sagt uns Kommentar 1? Was habt ihr – und warum?“'],
    do: ['Pro Kommentar ein anderes Paar drannehmen, erst dann anklicken.', 'Bei Fehlern nachfragen: „Welches Kennzeichen passt?“'],
    info: ['Kommentar 4 richtet sich auch gegen die Helfer („Verräter“) – wie im Text („Verräter am Volk“, Z. 28).'] },

  { titel: 'Vom Wort zur Tat', say: ['„Wie wird aus Worten Hass – und aus Hass Gewalt? Wer kommt nach vorne und ordnet die Stufen?“'],
    do: ['1–2 Schüler ordnen am Smartboard, die Klasse hilft.', '„Prüfen“ → bei Rot kurz nachfragen. Sonst „Lösung + Beispiele“.', 'Ca. 3 Min.'],
    info: ['Lösung: Schublade → Abwerten → Gefahr → Aufruf → Gewalt', 'Textbezug: Hass kann sich „nicht selbst mäßigen“ (Z. 59 f.).'] },

  { titel: 'Aufgabe 2', say: ['„Ihr kennt das 4-Seiten-Modell (Kommunikationsquadrat): Sachinhalt, Selbstoffenbarung, Beziehung, Appell. Analysiert Kommentar 3 auf der Rückseite. Ihr habt 3 Minuten.“'],
    do: ['Timer starten.', 'Danach: Paare nennen je eine Seite, ihr klickt das Feld an. Fazit erscheint, wenn alle 4 offen sind.', 'Wenn die Zeit knapp ist: nur Sachinhalt und Beziehung.'],
    info: ['Optional Axiome: Inhalts- und Beziehungsaspekt – bei Hassrede dominiert die Beziehung.'] },

  { titel: 'Warum so wirkungsvoll?', say: ['„Welcher Kommentar bekommt wohl mehr Likes – 3 oder 5? Besprecht das 1 Minute mit eurem Nachbarn.“'],
    do: ['Dann 2–3 Meldungen, erst danach „Auflösen“.', 'Klasse schreibt Teil 1 der Antwort auf das Arbeitsblatt (1 Min.).'],
    info: ['Textbezug: Gegenrede ist „im Nachteil gegenüber der kurzen, scharfen, schneidenden Hassrede“ (Z. 99–104).', '→ Leitfrage Teil 1 beantwortet.'] },

  { titel: 'Was hilft? (Abstimmung)', say: ['„Beurteilt die Maßnahmen: Was hilft eurer Meinung nach? Verteilt 100 Punkte.“'],
    do: ['„📊 Ergebnisse zeigen“ → ins Fenster klicken → S (starten), 2 Min. abstimmen lassen.', 'S (stoppen), Leertaste (Diagramm): „Was hat bei euch gewonnen? Warum?“'],
    info: ['Hier geht es um die Meinung der Klasse – die Information kommt auf der nächsten Folie.'] },

  { titel: 'Was hilft wirklich?', say: ['Die drei Ebenen kurz erklären, dann: „Nehmt Stellung: Reicht eine Maßnahme allein?“'],
    do: ['2–3 Meldungen, dann Teil 2 der Antwort aufschreiben lassen (1 Min.).'],
    info: ['Strafen allein reichen nicht (Z. 108 f.). Gesetze: Gefahr für die Meinungsfreiheit (Z. 70–85). Bildung am wirksamsten (Z. 61–63). Vorbilder kostenlos (Z. 85–94).', '→ Leitfrage Teil 2 beantwortet.'] },

  { titel: 'Exit-Ticket', say: ['„Jetzt prüfen wir, was hängen geblieben ist: Beantwortet die Leitfrage in einem Satz, in euren eigenen Worten.“'],
    do: ['„📊 Ergebnisse zeigen“ → ins Fenster klicken → S (starten), 2 Min. schreiben lassen.', 'S (stoppen), Leertaste (Antworten zeigen), 2–3 vorlesen (anonym) und kurz würdigen.'], info: [] },

  { titel: 'Abschluss', say: ['Zusammenfassung vorlesen, auf die Hilfe-Angebote hinweisen, bedanken.'], do: [], info: [] },
];

// Zu welcher Phase gehört welche Folie (für die Notizen-Seite)
window.SLIDE_PHASES = ['einstieg', 'einstieg', 'einstieg', 'einstieg', 'erkennen', 'erkennen', 'erkennen',
  'verstehen', 'verstehen', 'verstehen', 'helfen', 'helfen', 'abschluss', 'abschluss'];
