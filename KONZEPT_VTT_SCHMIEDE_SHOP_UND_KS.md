# Gesamtkonzept: 2D-/3D-Shop, VTT-Schmiede, Patreon & Kickstarter unter einem Dach

## 1. Strategische Bewertung deiner Idee

Kurzantwort: **Ja — die Zusammenlegung auf `baalphemor-gaming.de` und der Umbau zur reinen Wunsch- & Auftrags-Schmiede („VTT-Schmiede“) ist kaufmännisch, technisch und zeitlich der mit Abstand sinnvollste Weg.**

Warum die Trennung in zwei eigene Plattformen (`baalphemor-gaming.de` vs. `miniaturen-schmiede.de`) auf Dauer bremst:
- **Gleiche Zielgruppe, doppelte Pflege:** Beide Seiten richten sich an Spielleiter und Tabletop-Runden (`Foundry VTT`, `Tabletop Simulator`, `Roll20`, `Owlbear Rodeo`, eigener 3D-Druck). Zwei getrennte Domains, Designs, Logins und Warenkörbe kosten doppelte Pflegezeit, ohne mehr Umsatz zu bringen.
- **Saubere Aufgabenteilung zwischen passivem Shop und aktiver Schmiede:**
  - **2D- & 3D-Asset-Shop = Fertige Produkte (Sofort-Download, 0 Min. Zeitaufwand pro Kauf):** Karten, Abenteuer, VTT-Module, 28mm-Gebäude, 4-Farb-Standees, fertige Tisch-Items und Studio-Figuren.
  - **Schmiede = Individuelle Wunsch- & Auftragsarbeiten (48–72 Std. Werkbank):** Kunden reichen eigene Dateien ein *oder* wählen ein bestehendes Shop-Asset aus und lassen es gezielt umbauen (Wunschfarben, Waffentausch, Fraktionswappen, VTT-Konvertierung, Wände/Lichter, Baumstützen oder Sonder-Items). Die vorhandenen Vorher/Nachher- und 4-Stufen-Beispiele bleiben genau dafür als Referenz-Vitrine bestehen.
- **Namenswechsel zu `VTT-Schmiede`:**
  - *„Heldenschmiede“* klingt nach reinem Charakter-Editor (wie HeroForge) und schließt Truhen, Geschütze, Möbel, Status-Marker, Türen oder Battlemap-Props im Kopf des Kunden aus.
  - **`VTT-Schmiede`** öffnet das Feld sofort für **alle Tisch-Assets, Items, Props und Figuren**.
  - *Wichtiger Zusatz im Untertitel:* Damit reine 3D-Drucker-Besitzer nicht denken, es gäbe keine druckfertigen `.STL`-Dateien mehr, lautet die Kombination: **`VTT-Schmiede — Wunsch-Umbauten, Items & Konvertierung für VTT & 3D-Druck`**.

---

## 2. Zusammenspiel: Kickstarter, Patreon, Shop & VTT-Schmiede

```mermaid
flowchart TD
    KS["Kickstarter Kampagnen (Groß-Releases & Themen-Pakete)"] -->|"Nach Auslieferung: 1 Euro = +1 Lifetime-LP + optionales Münz-Add-On"| TRESOR["BAALPHEMOR Konto & Download-Tresor (baalphemor-gaming.de)"]
    PAT["Patreon @baalphemor (Laufende Unterstützung)"] -->|"1 Euro = +1 LP + 12 Bonus-LP pro Jahr"| SCHATZ["Gilden-Schatzkammer (Bis -20 % Dauer-Hausrabatt & 0-Euro-Props)"]
    SCHATZ --> TRESOR
    TRESOR --> SHOP["Bereich A: 2D- & 3D-Asset-Shop (Sofort-Downloads: Module, Props, STLs)"]
    TRESOR --> SCHMIEDE["Bereich B: VTT-Schmiede (Auftragsarbeit: Umbau, Wunschfarben, Konvertierung)"]
    SHOP <-->|"Button an jedem Asset: In der VTT-Schmiede anpassen lassen"| SCHMIEDE
    MUENZEN["Schmiedemünzen (100 Münzen = 1,00 Euro Basiswert)"] --> SHOP
    MUENZEN --> SCHMIEDE
```

### Die 4 Säulen im Detail

1. **Kickstarter (Event-Motor ohne Rabatt-Kannibalisierung)**
   - Auf Kickstarter selbst werden **keine Patreon-Rabattcodes** ausgespielt (schützt deinen sichtbaren Kampagnen-Umsatz und hält die Kickstarter-Regeln sauber ein).
   - **Die Brücke ins Portal:**
     - **Treue-Anrechnung:** Jeder unterstützte Euro aus einem ausgelieferten Kickstarter-Pledge zählt im BAALPHEMOR-Tresor automatisch als **`+1 Lifetime-LP`** für den dauerhaften Hausrabatt in der Gilden-Schatzkammer.
     - **Digitales Pledge-Extra / Add-On:** Du kannst ab mittleren Stufen (oder als reines Digital-Add-On ohne Produktionsrisiko) ein **Schmiedemünzen-Guthaben** (z. B. `500` oder `1.000 Münzen`) beilegen. Damit holen sich alle Backer ihre Kampagnen-Dateien im Tresor ab und lösen ihre Münzen direkt im Shop oder für erste Wunsch-Umbauten in der VTT-Schmiede ein.

2. **Patreon & Gilden-Schatzkammer (Status- & Rabatt-Motor)**
   - Bleibt exakt bei deiner bewährten 2-Zähler-Formel: `1 € = 1 LP` plus `+12 Bonus-LP` pro vollem Unterstützungsjahr -> bis zu **`-20 %` ewiger Hausrabatt** (ab `500 Lifetime-LP`).
   - Der Hausrabatt gilt übergreifend für **den 2D-/3D-Shop und die VTT-Schmiede**.

3. **2D- & 3D-Asset-Shop (Skalierbarer Katalog)**
   - Verkauft alle fertigen Pakete, Einzel-Items, Möbel, Standees, VTT-Module und Bücher als Sofort-Download.
   - **Direkt-Verknüpfung zur Schmiede:** Jede passende Shop-Karte erhält neben *„Sofort kaufen“* den Zweit-Button **„In der VTT-Schmiede anpassen lassen“** (übergibt das gewählte Modell direkt ins Auftragsformular — z. B. *„Diesen Stadtwache-Trupp in Grün/Silber mit Hellebarden für Foundry VTT umfärben“*).

4. **VTT-Schmiede (Auftrags- & Umbau-Werkstatt)**
   - Klar fokussiert auf **individuelle Kundenwünsche & technische Konvertierung**:
     - Eigene `.STL` / `.OBJ` / `.GLB` / 2D-Assets für `Foundry VTT`, `Tabletop Simulator`, `Roll20` oder den eigenen 3D-Drucker aufbereiten lassen.
     - Wunschfarben, Wappen, Waffen-/Schild-Umbauten, `Living-Miniature`-Animationen oder individuelle Tisch-Items/Props auf Anfrage fertigen lassen.
   - Der kostenlose modulare Figuren-Baukasten aus Einzelteilen (*Modul 05 — In Entwicklung*) kann komplett entfallen oder später als interne Studio-Beschleunigung für deine Auftragsarbeiten dienen, statt als Gratis-Spielzeug Zeit zu fressen.

---

## 3. Währung & Rabatte sauber geregelt (Ohne Doppel-Rabatt-Falle)

Damit Kunden nicht zwischen Euro, LP und Münzen verwirrt werden — und damit du bei Zahlungsgebühren und deiner eigenen Arbeitszeit (`10–15 Std./Woche`) geschützt bleibst — gelten drei einfache Grundregeln:

> [!IMPORTANT]
> **Goldene Regel gegen Doppel-Rabattierung:** Der Patreon-/Schatzkammer-Hausrabatt (bis `-20 %`) greift **immer an der Euro-Kasse (Checkout)** — entweder beim direkten Euro-Kauf eines Pakets **oder** beim Aufladen eines Schmiedemünzen-Beutels. Bezahlt man später mit bereits rabattiert gekauften Schmiedemünzen, wird kein zweites Mal Rabatt abgezogen.

### Warum `Schmiedemünzen` (`100 M. = 1,00 €`) für Shop UND VTT-Schmiede ideal sind
- **Kein Gebühren-Fraß bei Kleinbeträgen:** Einzelne VTT-Items (`1,00 €`), Waffen-Sets (`1,50 €`) oder einzelne Datei-Konvertierungen (`1,00 €`) würden bei Einzelzahlung über Stripe (`0,25 €` Fixgebühr + Prozentanteil) fast ein Drittel Marge verlieren.
- **1 Guthaben für alles:** Lädt der Kunde einmal ab `5,49 €` Schmiedemünzen auf, kann er damit **gebührenfrei (`0,00 €` Checkout-Kosten)** sowohl einzelne Kisten, Türen, Tokens und Waffen-Packs im Shop freischalten als auch Umbau-Aufträge in der VTT-Schmiede bezahlen.
- **Klare Abgrenzung zu Schatzkammer-LP:**
  - **Schatzkammer-LP** = *Treue-Belohnung* aus Patreon & Kickstarter (bestimmt deinen Ordensrang, deinen Dauer-Hausrabatt bis `-20 %` und schaltet kleine Treue-Props frei; nicht gegen Geld kaufbar).
  - **Schmiedemünzen** = *Prepaid-Einkaufsguthaben* für Mikro-Käufe im Shop und Aufträge in der VTT-Schmiede.

### Schutz deiner eigenen Arbeitszeit bei Auftragsarbeiten
- Auf digitale **Sofort-Downloads im Shop** kosten dich `-20 %` Hausrabatt + optionaler `+25 %` LP-Booster keinerlei Arbeitszeit.
- Auf **manuelle Einzel-Auftragsarbeiten in der VTT-Schmiede** (Wunschfarben von Hand, Spezial-Umbauten, Sonder-Items) gilt zwar der reguläre **Hausrabatt (bis `-20 %`)**, aber **kein zusätzlicher `+25 %` LP-Booster** — und du arbeitest mit klaren Wochen-Slots (*„Kapazität frei / X Auftragsplätze diese Woche“*). So drückt dir kein Rabatt deinen effektiven Stundensatz unter eine gesunde Grenze.

> [!NOTE]
> **Rechtlicher Rahmen (ZAG & Steuer):** Solange Schmiedemünzen ausschließlich für eigene digitale Produkte und Dienstleistungen von BAALPHEMOR GAMING einlösbar sind (kein Auszahlen in Euro, kein Handel zwischen Nutzern, keine Dritt-Verkäufer), greift die gesetzliche Bereichsausnahme für geschlossene Ein-Anbieter-Systeme (§ 2 Abs. 1 Nr. 10 ZAG — keine BaFin-/E-Geld-Erlaubnis erforderlich).

---

## 4. Sinnvoller Umbau-Fahrplan in 3 Stufen (Ohne Baustellen-Risiko)

| Phase | Zeitpunkt | Konkrete Schritte | Vorteil |
| :--- | :--- | :--- | :--- |
| **Stufe 1: Schärfung & Verzahnung** | Sofort umsetzbar | 1. Schmiede klar auf **Wunsch-Umbauten, Konvertierung & Auftrags-Assets** ausrichten (Beispiele bleiben).<br>2. Im `baalphemor-gaming.de/shop/` an den Produktkarten den Direkt-Link *„Wunsch-Umbau / Sonderformat anfragen“* ergänzen. | Sofortige Verbindung von Shop & Schmiede ohne Backend-Umbau. |
| **Stufe 2: Gemeinsamer Tresor & Checkout** | Zum Start von Stripe MoR / KS #1 | 1. Ein gemeinsames Kundenkonto + Download-Tresor auf `baalphemor-gaming.de` (für Shop-Käufe, KS-Auslieferungen & Schmiede-Ergebnisse).<br>2. Schmiedemünzen & Patreon-Hausrabatt im gemeinsamen Checkout verankern. | KS-Backer, Patrons und Shop-Kunden landen alle im selben Konto. |
| **Stufe 3: Verschmelzung zur `VTT-Schmiede`** | Langfristig (Konsolidierung) | 1. Werkbank, 360°-Prüfer, Beispiele & Auftragsformular direkt nach **`baalphemor-gaming.de/vtt-schmiede/`** umziehen.<br>2. `miniaturen-schmiede.de` per dauerhaftem **`301-Redirect`** auf `/vtt-schmiede/` weiterleiten; eigenes Repo stilllegen. | Nur noch **1 Webseite, 1 Design, 1 Linter und 0 doppelte Wartung**. |

---

## 5. Offene Entscheidungen für deine Freigabe

1. **Name ab wann wechseln?** Sollen wir den Namen **`VTT-Schmiede`** (*„Wunsch-Umbauten, Items & Konvertierung für VTT & 3D-Druck“*) erst in Stufe 3 beim kompletten Umzug einführen — oder direkt jetzt schon auf `baalphemor-gaming.de` und `miniaturen-schmiede.de` einheitlich auf **VTT-Schmiede** umstellen?
2. **Modul 05 („Eigene Miniaturen im Browser zusammenklicken — In Entwicklung“):** Da der Fokus künftig klar auf Wunsch- & Auftragsarbeiten sowie fertigen Shop-Assets liegt — sollen wir diesen gesperrten Selbstbau-Tab aus der öffentlichen Werkbank ganz herausnehmen, damit die Seite noch aufgeräumter wirkt?
3. **Direkt-Brücke im Shop (Stufe 1):** Soll ich im bestehenden `2D- & 3D-Shop` schon jetzt an den passenden Karten den Button *„Individuellen Umbau / Wunschfarbe anfragen“* zur Schmiede ergänzen?
