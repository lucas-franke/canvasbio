---
title: Erklärung zur Barrierefreiheit
description: Wie barrierefrei diese Website ist, welche Einschränkungen es gibt und wie Sie Barrieren melden können.
---

<!--
  Vorlage. Vor dem Livegang prüfen und anpassen:
  - Rechtsgrundlage: Bundesbehörden → BGG/BITV 2.0; Landesbehörden → jeweiliges Landesgesetz
    (z. B. BITV NRW); private Dienstleistungen → BFSG. Stellen des Bundes und der Länder
    ergänzen einen Abschnitt „Durchsetzungsverfahren“ mit der zuständigen Schlichtungsstelle.
  - Stand der Vereinbarkeit und „Nicht barrierefreie Inhalte“ nach dem eigenen Prüfbericht
    (docs/accessibility-audit.md) aktualisieren.
  - Betreiber und Kontakt-E-Mail wie im Impressum (IMPRINT_ADDRESS, IMPRINT_EMAIL),
    das Datum aus site.config.ts (operator).
-->

{{organisation}} ist bemüht, diese Website barrierefrei zugänglich zu machen. Grundlage sind die Web Content Accessibility Guidelines (WCAG) 2.2 auf Stufe AA und die europäische Norm EN 301 549.

## Stand der Vereinbarkeit

Diese Website ist mit den genannten Anforderungen **teilweise vereinbar**. Die Einschränkungen sind unten aufgeführt.

## Nicht barrierefreie Inhalte

- **Leichte Sprache:** Informationen in Leichter Sprache werden nicht angeboten. Die Biografien stammen aus der Wikipedia, für die es keine Fassungen in Leichter Sprache gibt, und eine eigene Übertragung ist uns nicht möglich.
- **Lebensgeschichten:** Die Texte sind automatisch übernommene Auszüge aus der Wikipedia. Fremdsprachige Wörter und Zitate darin sind nicht als solche ausgezeichnet, sodass Screenreader sie mit deutscher Aussprache vorlesen können.
- **Bildbeschreibungen:** Die Porträts haben einen Alternativtext mit dem Namen der Person, aber keine ausführliche Beschreibung des Bildes.
- **Gebärdensprache:** Informationen in Deutscher Gebärdensprache werden derzeit nicht angeboten.

- **Mosaik:** Das Mosaik ist eine Bildfläche aus Porträts, versetzt angeordnet und mit festen Rändern. Mit der Tastatur lässt es sich vollständig bedienen (Pfeiltasten wechseln das Porträt, Plus und Minus zoomen), Wischgesten sind nicht nötig. Screenreader lesen alle Personen als Liste von Links vor; die räumliche Anordnung wird dabei aber nicht vermittelt. Die **Listen-Ansicht** enthält dieselben Personen und ist mit Screenreader der empfohlene Weg. Startseite und Mosaik weisen darauf hin.

## Erstellung dieser Erklärung

Diese Erklärung wurde am {{statementDate}} erstellt. Sie beruht auf einer Selbstbewertung mit automatisierten Prüfungen (axe-core auf allen Seiten und Zuständen, in heller und dunkler Darstellung, auf Desktop, Android und iOS) und manuellen Prüfungen von Tastaturbedienung, Zoom und Kontrast.

## Barrieren melden: Kontakt

Sind Ihnen Mängel beim barrierefreien Zugang aufgefallen? Oder brauchen Sie Inhalte in einer anderen Form? Dann schreiben Sie uns bitte: [{{contactEmail}}](mailto:{{contactEmail}}). Wir antworten in der Regel innerhalb von zwei Wochen.
