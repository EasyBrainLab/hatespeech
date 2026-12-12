// Sprechernotizen pro Folie (gleiche Reihenfolge wie die Folien in index.html).
// Erscheinen in der Referentenansicht (Taste R) und auf der Notizen-Seite fürs Handy.
// say = was ihr sagt · do = was ihr tut · info = Lösung / Textbezug

window.NOTES = [
  { titel: 'Titel', say: ['Begrüßen, euch kurz vorstellen.', 'Hinweis vorlesen: sensibles Thema, alle Beispiele sind ausgedacht.'], do: [], info: [] },

  { titel: 'Ablauf', say: ['„Das ist unser Ablauf für heute.“'], do: ['Nur ca. 30 Sekunden – nicht jede Phase erklären.'], info: [] },

  { titel: 'Umfrage', say: ['„Bevor wir starten: Wo seid ihr Hate Speech schon begegnet? Scannt den QR-Code – die Umfrage ist anonym.“'],
    do: ['In Particify Frage 1 (Umfrage) freischalten.', 'Nach ca. 2 Min. Ergebnis im Particify-Tab zeigen.', '1–2 Meldungen: „Was ist euch da begegnet?“ – keine Namen, keine Details.'],
    info: ['Kommentar zum Ergebnis: „Hate Speech ist für fast alle Alltag.“'] },

  { titel: 'Leitfrage', say: ['Leitfrage vorlesen.', '„Am Ende der Stunde könnt ihr diese Frage beantworten.“'], do: [], info: [] },

  { titel: 'Eskalationstreppe', say: ['„Wie wird aus Worten Hass – und aus Hass Gewalt? Was kommt zuerst?“'],
    do: ['Schüler nennen die Stufen, ihr klickt die Karten in dieser Reihenfolge an.', '„Prüfen“ → bei Rot nachfragen: „Warum kommt das vorher?“', '„Lösung + Beispiele“ zeigt alle Stufen.'],
    info: ['Lösung: Schublade → Abwerten → Gefahr → Aufruf → Gewalt'] },

  { titel: 'Vom Wort zur Tat', say: ['Definition von einem Schüler vorlesen lassen.'],
    do: [],
    info: ['Autor: Festlegen auf Identität + Herabwürdigung + „Gefahr für das je Eigene“ (Z. 40–48).', 'Hass kann sich „nicht selbst mäßigen“ (Z. 59 f.).', 'Titel „Metastasen“: Hass breitet sich aus wie eine Krankheit.', 'Falls jemand fragt „Ist jede Beleidigung Hassrede?“ → Nein: Hassrede richtet sich gegen Menschen wegen einer Gruppe und stellt sie als Gefahr dar.'] },

  { titel: 'Erarbeitung I', say: ['Arbeitsauftrag kurz erklären: zuordnen, begründen, Kommentar 3 analysieren.'],
    do: ['Arbeitsblätter verteilen (1 pro Paar).', 'Timer starten (T), herumgehen, helfen.', 'Wer früher fertig ist: Zusatzaufgabe (Gegenrede zu Kommentar 1).'],
    info: ['Lösung: 1 H · 2 K · 3 H · 4 H · 5 G · 6 K'] },

  { titel: 'Auflösung', say: ['„Wie habt ihr Kommentar 1 zugeordnet – und warum?“'],
    do: ['Paare nennen ihre Lösung, dann den Kommentar anklicken.'],
    info: ['Oft strittig: Kommentar 6 – darf verärgert sein, richtet sich aber nicht gegen die Familien → Kritik.'] },

  { titel: 'Kennzeichen', say: ['Kennzeichen kurz zusammenfassen.'], do: ['Abfotografieren oder abschreiben lassen.'], info: [] },

  { titel: '4-Seiten-Modell', say: ['„Was sagt Kommentar 3 auf der Sachseite? Und auf der Beziehungsseite?“'],
    do: ['Schüler nennen die Seiten, ihr deckt sie nacheinander auf. Das Fazit erscheint, wenn alle 4 offen sind.'],
    info: ['Optional Axiome: Inhalts- und Beziehungsaspekt – bei Hassrede dominiert die Beziehung; die „Symmetrie der Anerkennung“ bricht zusammen (Z. 17–19).'] },

  { titel: 'Warum so wirkungsvoll?', say: ['„Welcher Kommentar bekommt wohl mehr Likes – 3 oder 5? Warum?“'],
    do: ['Erst Schüler antworten lassen, dann „Auflösen“.'],
    info: ['Autor: Gegenrede ist „im Nachteil gegenüber der kurzen, scharfen, schneidenden Hassrede“ (Z. 99–104).', '→ Leitfrage Teil 1 beantwortet.'] },

  { titel: 'Was hilft?', say: ['„Was hilft wirklich? Verteilt 100 Punkte – je wirksamer, desto mehr.“'],
    do: ['In Particify Frage 2 (Priorisierung) freischalten – 3 Min.', 'Ergebnis im Particify-Tab zeigen: „Was hat bei euch gewonnen?“'], info: [] },

  { titel: 'Vergleich mit dem Autor', say: ['„Wo stimmt ihr dem Autor zu – wo seht ihr es anders?“'],
    do: ['Diskussion 3–4 Min. Impulse: „Können Influencer wirklich Vorbilder sein?“ · „Wo endet Meinungsfreiheit?“'],
    info: ['Strafen: allein reicht das nicht (Z. 108 f.).', 'Plattformen löschen: gehört zu Gesetzen/Kontrolle – aber wer entscheidet? Meinungsfreiheit (Z. 70–85).', 'Vorbilder: kurzfristig, kostenlos (Z. 85–94).', 'Bildung: „wirksamste und günstigste“ Maßnahme (Z. 61–63).', 'Fazit: nur alle zusammen, „wie ein komplementärer Therapieansatz“ (Z. 111–113). → Leitfrage Teil 2.'] },

  { titel: 'Quiz', say: ['„Öffnet wieder die Seite vom QR-Code und macht das Quiz.“'], do: ['Ca. 2 Min. Wenn die Zeit knapp ist: weglassen.'], info: [] },

  { titel: 'Exit-Ticket', say: ['„Beantwortet die Leitfrage in einem Satz.“'],
    do: ['In Particify Frage 3 (Exit-Ticket) freischalten – 2 Min.', '2–3 Antworten vorlesen (anonym) und kurz würdigen.'], info: [] },

  { titel: 'Abschluss', say: ['Zusammenfassung vorlesen, auf Hilfsangebote hinweisen, bedanken.'], do: [], info: [] },
];

// Zu welcher Phase gehört welche Folie (für die Notizen-Seite)
window.SLIDE_PHASES = ['einstieg', 'einstieg', 'einstieg', 'einstieg', 'input', 'input', 'erarbeitung1',
  'sicherung1', 'sicherung1', 'sicherung1', 'sicherung1', 'erarbeitung2', 'erarbeitung2', 'sicherung2', 'sicherung2', 'sicherung2'];
