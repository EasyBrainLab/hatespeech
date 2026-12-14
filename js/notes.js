// Sprechernotizen pro Folie (gleiche Reihenfolge wie die Folien in index.html).
// Erscheinen in der Referentenansicht (Taste R) und auf der Notizen-Seite fürs Handy.
// say = was ihr sagt · do = was ihr tut · info = Lösung / Hintergrund aus dem Text

window.NOTES = [
  { titel: 'Titel', say: ['Begrüßen, euch kurz vorstellen, Thema nennen.'], do: [], info: [] },

  { titel: 'Ablauf', say: ['„Das ist unser Ablauf für heute.“'], do: ['Nur ca. 30 Sekunden – nicht jede Phase erklären.'], info: [] },

  { titel: 'Umfrage', say: ['„Wo seid ihr Hate Speech schon begegnet? Scannt den QR-Code – die Umfrage ist anonym.“'],
    do: ['„📊 Ergebnisse zeigen“ klicken → ins Fenster klicken → Taste S (Abstimmung startet).', 'Nach ca. 2 Min.: S (stoppen), dann Leertaste (Diagramm). Zurück mit „Zurück zur Folie“.', 'Kurz kommentieren: „Hate Speech ist für fast alle Alltag.“'],
    info: ['Keine Namen, keine Details abfragen.'] },

  { titel: 'Leitfrage', say: ['Leitfrage vorlesen.', '„Am Ende der Stunde könnt ihr diese Frage beantworten.“'], do: [], info: [] },

  { titel: 'Was ist Hassrede?', say: ['Definition vorlesen (oder von einem Schüler vorlesen lassen).', 'Die 3 Merkmale kurz erklären: Schublade – Abwertung – Gefahr.'],
    do: ['Ca. 2 Min.'],
    info: ['Textbezug: Festlegen auf Identität, Herabwürdigung, „Gefahr für das je Eigene“ (Z. 40–48).', 'Falls jemand fragt „Ist jede Beleidigung Hassrede?“ → Nein: Hassrede richtet sich gegen Menschen wegen einer Gruppe.'] },

  { titel: 'Eskalationstreppe', say: ['„Wie wird aus Worten Hass – und aus Hass Gewalt? Was kommt zuerst?“'],
    do: ['Schüler nennen die Stufen, ihr klickt die Karten in dieser Reihenfolge an.', '„Prüfen“ → bei Rot kurz nachfragen. Sonst „Lösung + Beispiele“.', 'Ca. 3 Min. – nicht zu lange diskutieren.'],
    info: ['Lösung: Schublade → Abwerten → Gefahr → Aufruf → Gewalt', 'Textbezug: Hass kann sich „nicht selbst mäßigen“ (Z. 59 f.).'] },

  { titel: 'Hassrede, Kritik, Gegenrede', say: ['Die drei Spalten nacheinander erklären, jeweils das Beispiel vorlesen.', 'Wichtig: Kritik ist erlaubt! Hassrede richtet sich gegen Menschen als Gruppe.'],
    do: ['Ca. 3 Min. – das ist die Grundlage für das Arbeitsblatt.'], info: [] },

  { titel: 'Arbeitsauftrag', say: ['„Jetzt seid ihr dran: Nennt für jeden Kommentar die Art und erläutert eure Zuordnung mit einem Kennzeichen.“'],
    do: ['Arbeitsblätter verteilen (1 pro Paar).', 'Timer starten (T), herumgehen, helfen.', 'Wer früher fertig ist: Zusatzaufgabe (Gegenrede zu Kommentar 1).'],
    info: ['Lösung: 1 H · 2 K · 3 H · 4 H · 5 G'] },

  { titel: 'Auflösung', say: ['„Wie habt ihr Kommentar 1 zugeordnet – und warum?“'],
    do: ['Paare nennen ihre Lösung, dann den Kommentar anklicken.'],
    info: ['Kommentar 4 richtet sich auch gegen die Helfer („Verräter“) – wie im Text („Verräter am Volk“, Z. 28).'] },

  { titel: '4-Seiten-Modell', say: ['„Ihr kennt das 4-Seiten-Modell. Was sagt Kommentar 3 auf der Sachebene? Und auf der Beziehungsebene?“'],
    do: ['Gemeinsam: Schüler nennen die Ebenen, ihr deckt sie auf. Fazit erscheint, wenn alle 4 offen sind.', 'Ca. 2 Min. Wenn die Zeit knapp ist: nur Sachebene und Beziehungsebene.'],
    info: ['Optional Axiome: Inhalts- und Beziehungsaspekt – bei Hassrede dominiert die Beziehung.'] },

  { titel: 'Warum so wirkungsvoll?', say: ['„Welcher Kommentar bekommt wohl mehr Likes – 3 oder 5? Erklärt, warum.“'],
    do: ['Erst Schüler antworten lassen, dann „Auflösen“.'],
    info: ['Textbezug: Gegenrede ist „im Nachteil gegenüber der kurzen, scharfen, schneidenden Hassrede“ (Z. 99–104).', '→ Leitfrage Teil 1 beantwortet.'] },

  { titel: 'Was hilft? (Abstimmung)', say: ['„Beurteilt die Maßnahmen: Was hilft eurer Meinung nach? Verteilt 100 Punkte.“'],
    do: ['„📊 Ergebnisse zeigen“ → ins Fenster klicken → S (starten), 3 Min. abstimmen lassen.', 'S (stoppen), Leertaste (Diagramm): „Was hat bei euch gewonnen?“'],
    info: ['Hier geht es um die Meinung der Klasse – die Information kommt auf der nächsten Folie.'] },

  { titel: 'Was hilft wirklich?', say: ['Die drei Ebenen kurz erklären, dann: „Nehmt Stellung: Reicht eine Maßnahme allein?“'],
    do: ['Kurze Diskussion, 2–3 Meldungen reichen.'],
    info: ['Strafen allein reichen nicht (Z. 108 f.). Gesetze: Gefahr für die Meinungsfreiheit (Z. 70–85). Bildung am wirksamsten (Z. 61–63). Vorbilder kostenlos (Z. 85–94).', '→ Leitfrage Teil 2 beantwortet.'] },

  { titel: 'Exit-Ticket', say: ['„Beantwortet die Leitfrage in einem Satz.“'],
    do: ['„📊 Ergebnisse zeigen“ → ins Fenster klicken → S (starten), 2 Min. schreiben lassen.', 'S (stoppen), Leertaste (Antworten zeigen), 2–3 vorlesen (anonym) und kurz würdigen.'], info: [] },

  { titel: 'Abschluss', say: ['Zusammenfassung vorlesen, auf die Hilfe-Angebote hinweisen, bedanken.'], do: [], info: [] },
];

// Zu welcher Phase gehört welche Folie (für die Notizen-Seite)
window.SLIDE_PHASES = ['einstieg', 'einstieg', 'einstieg', 'einstieg', 'input', 'input', 'input', 'erarbeitung1',
  'sicherung1', 'sicherung1', 'sicherung1', 'erarbeitung2', 'erarbeitung2', 'abschluss', 'abschluss'];
