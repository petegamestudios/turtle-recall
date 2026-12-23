# Turtle Recall – Projektregeln

Idle-Game (Unterwasser, jugendfrei) von **Pete GameStudios**. Entwickler: Patrick (Deutsch, Programmier-Anfänger). Antworten immer auf Deutsch, kurz und handyfreundlich.

## Arbeitsablauf (wichtig)
- Wünsche und Fehler erst als **Aufgabenliste** sammeln, nichts vorab programmieren.
- Gebaut wird erst, wenn Patrick **„erstellen“** schreibt. „erstellen“ heißt: bauen, testen und **direkt auf `main` pushen** (live über GitHub Pages).
- Ist ein Paket bereit, Patrick eine **Auswahl zum Antippen** zeigen („Erstellen“ / „Noch sammeln“), statt ihn das Wort tippen zu lassen. Ein Tipp auf „Erstellen“ gilt wie das Wort.
- Fehler sofort als kleines Paket, Neuerungen bündeln (3–6 Punkte, große nicht mit vielen großen).
- Von nicht empfohlenen Umsetzungen begründet abraten (Vor-/Nachteile), Patrick entscheidet.
- Gründlich nachdenken, damit keine Nacharbeit nötig ist. Bei Unsicherheit erst eine Vorschau zeigen.
- UI: aufgeräumt, kompakt, einheitlich. Hinweis-Punkte sind türkis (`#2ec4b6`), Rot nur für echte Gefahr.

## Dateien
- `index.html` – das komplette Spiel (eine Datei, Canvas + HTML/CSS/JS, alle Grafiken im Code gezeichnet).
- `sw.js` – Service Worker, **bei jedem Update `CACHE='turtle-recall-vX.XX'` erhöhen**.
- `vo/` – Stimme und Musik für Intro/Endszene (MP3, im Service Worker gespeichert).
- `manifest.webmanifest`, `icons/`, `fonts/` (Bangers, Lilita One lokal eingebunden).

## Versionen
- Versionsnummer steht im Menü: `<b id="verTap">0.80</b>` und muss mit `sw.js` übereinstimmen.
- Zählung ab 0.36 (Store-Version). 1.0 = öffentlicher Store-Start.
- Commit-Nachricht: `vX.XX: Kurztitel` plus Stichpunkte auf Deutsch.

## Technik-Hinweise
- Tempo-Balancing v0.71: `LD/LH` = 1,14 je Level (v0.67 hatte 1,12, das staute sich bei Stufe 320; Umrechnung `S.m71`) (Kosten 1,15), Müll-Leben `GK` ab 400 stärker (1000: 1,055). Einmalige Umrechnung alter L.dmg/L.hp (`S.m67`). Ziel: ca. 20 Std. bis Stufe 1000.
- Prüfungen v0.68: `trialDps(boss)` mit Nemesis, Krits, Legendär (×1,3), Fähigkeiten (×1,2); Boss-Sekunden 38–60; in Prüfungen Zäh und Panzer-Schutz halb, Bosse 20 % schneller, Tsunami 25 % dichter. Bestzeiten einmalig zurückgesetzt (`S.m68`).
- Pause v0.69: `pauseSet(on)` mit Banner `#pbar` statt Fenster (Kaufen geht weiter), automatisch nach Neustart und Flut. Sterne `starsFor` ×2, nach Flut ⏩×3 bis halber alter Rekord (`S.prevBest`).
- Kauf-Multiplikator: `MULTS`=[1,5,10,25,100,MAX], Auswahl-Knopf mit Aufklapp-Menü in `#mult`, Wahl in localStorage `trMult`.
- Spielzustand `S`, Speicher-Key `turtleRescue_v1`, Spielstand-Slots `KEY+'_slot'+n`.
- `STORE=true`: Entwicklermodus ist aus.
- Grafik v0.71: `farScene(z,Z)` (ferne Kulissen, in `BGF` eingebacken), `softBlur()` statt `ctx.filter` (Safari), `drawLight()` (Strahlen, Leuchten, Teilchen in einem 1/6-Canvas), `shellLight()`. Nichts davon zusätzlich pro Bild zeichnen (Leistung).
- Album > Skins: Karten nur für offene Serien, Bilder werden nach und nach gezeichnet (`data-pv`). Titel passen sich mit `bnFit()` an. Zeitraffer gilt nicht in Prüfungen. `window.__save` für den Service-Worker-Block.
- Bildschirm-Bewegung v0.80: `camStep(dt)` läuft einmal je Bild in Echtzeit und glättet den Schwenk (`camV`, gelesen über `camX()`); Hintergrund-Animationen nutzen `bgT` statt `time`, damit sie bei ⏩×3 nicht schneller laufen. `calm()` = Schalter „Bildschirm-Bewegung“ (`S.snd.shake`) aus oder `fastRun()`: kein Wackeln, kein Schwenk. `shake(t,m)` klingt gleichmäßig ab, schwächere Stöße verlängern nichts.
- Fähigkeiten-Grafik v0.79 (`ab2…`/`a2…`, Block vor `activate()`): Figuren als Vektor-Funktionen `a2opa/a2gull/a2phone/a2sub/a2whale/a2master/a2jelly`, zwischengespeichert über `a2spr()`; Symbole `a2ic` → `AB_URL` (32×32); Farbe je Fähigkeit `ABC`. Ablauf: `ab2Start(id)`, `ab2Upd(dt)`, `ab2Clear()`. Zeichnen: `ab2Back()` hinter, `ab2Front()` vor der Schildkröte, `ab2Fx()` auf der Leucht-Ebene, `ab2Rocket()` statt der Schildkröte. Teilchen: Comic-Wolken `a2puff()`, Einzelteile `a2bit()` (`A2BIT`: Feder, Pommes, Note, Herz …), Bodenrisse `abDe`. `ab2Dance()` lässt den Müll in der Disco tanzen. Nur Optik, Schaden/Dauer stehen weiter in `activate()`/`updateAbilities()`. `drawMaster()` nutzt dieselbe Figur (Geschichte, Tutorial).
- Skins v0.78 (`S2`): Jeder Skin außer Lexy ist ein Eintrag in `S2` (auch die 5 aus `TRIALS`): `pal` (Farben der Schildkröte), Panzer über `shell(A,H,M,E)` (Farbe, Höhe, Metall/Glanz, Leuchten malen) oder `pix:px((x,y)=>[r,g,b,metall,glanz,höhe,leuchten,r,g,b,phase])`, dazu `back/front` (Teile hinter/vor der Schildkröte), `over` (Animation auf der Kuppel), `orb` (kreist herum), `fx(T,P)` (Funken), `post` (Nachbearbeitung). `s2shell()` rechnet Relief und Licht je Bildpunkt; Bilder werden mit `s2warm()` nach und nach vorab berechnet (`S2C`, `S2N` Bilder je 2,4 s, bei `LQ()` 18 und ohne Funken). Zeichnen immer über `s2draw()`. Maße: Schildkröte 42×30, Kopf x 25–42, Auge 36/12,8, Waffe sitzt oben in der Mitte der Kuppel. Formen mit `V(g,'SVG-Pfad',Füllung,{sh,in,lw})`, Text auf dem Panzer braucht `txt:1` (wird für links gespiegelt gerechnet, `S2F`). Je seltener, desto mehr: Episch = Relief + Kopfteil, Legendär = eigene Form, Mythisch = eigener Effekt. Alte Routinen (`drawASkin`) nur noch für Lexy. Skin `synth` heißt jetzt „Tiefseetaucher“.
- Fenster-Stil v0.77: Kopf immer Titel + ✕ in einer Zeile (`.mtop` mit `.mx` oder Blatt mit `.xbtn` + `.atitle`), Guthaben links oben (`.sbar .ppill`), Reiter `.seg/.rseg/.tabs` einheitlich. 🪙/🫧 im Text werden über `icx()` zu den gezeichneten Symbolen. Begriffe: nur „Beste Stufe“ und „Große Flut“. Menü: oben Statuswerte/Hilfe/Spielstände, dann Ton, der Rest eingeklappt (`.mdet`); Löschen liegt unter Spielstände. `frameCap()`: Pause 20, Geschichte 5 Bilder/s. Große Zahlen immer mit `fmt()`.
- Fenster schließen v0.76: `mdCloser()` findet den Schließen-/Abbrechen-Knopf, `mdClose()` drückt ihn bei Tipp daneben, Android-Zurück (`CloseWatcher`) und Escape. Pflicht-Fenster (Belohnung, Erschöpft, Bosshilfe) haben keinen und bleiben offen. **Neue Fenster brauchen `.mx`/`.xbtn` oder einen Knopf „Abbrechen“/„Schließen“.** Vermächtnis immer über `askRebirth(p,zurück)`. Upgrade-Karten: Level ohne „Lv“, ab +900 % als × (`upPct`).
- Start v0.75: Studio-Logo `#intro` → `story('intro',false,{at,tap})` bei **jedem** Start → Titelbild „Tippen zum Starten“ (Szene 5) → Spiel; `splashOn` bleibt bis zum letzten Tipp an. Das alte Startbild `#splash` gibt es nicht mehr. Ein Tipp irgendwo (`tap()`) springt zum Schlussbild, der nächste weiter; kurze Sperre `tgo` gegen Doppeltipps. Ohne Tipp aufs Logo läuft das Intro stumm (Browser-Regel), `sfx/tn/nz` stauen dann nichts an. Nach einem Update mitten im Spiel (`sessionStorage trRl`) oder bei „Bewegung reduzieren“ nur das Titelbild. Aufnahmen werden nach dem Abspielen freigegeben (`STBUF`).
- Intro/Endszene v0.74 (Anime-Stil): `story('intro'|'end',nochmal)`, Texte und Zeiten in `STX` (Sekunden der Aufnahme), Szenen in `SC`, Anime-Mittel `slam/focus/streak/burst2/aura/panel/eyes/still`. Dateien `STV`: Stimme „Reinhardt Ego“ `vo/intro.mp3`, `vo/end.mp3` (Lautstärke 0.46 in `speak()`), Musik `vo/m-intro.mp3`, `vo/m-end.mp3` (Eleven Music, 70 bpm, auf die Szenenzeit geschnitten; `mplay()` senkt sie beim Sprechen). **Szenenzeiten `d` nie ohne neuen Musikschnitt ändern.** Tondateien liegen im Service Worker in einem eigenen Speicher `turtle-recall-ton`, der Updates überlebt: **geänderte Datei = neuer Dateiname** (in `STV` und `sw.js`). Ende über `theEnd()` nach Boss 1000, beides in Menü > Hilfe. `stRun()` wartet am iPhone auf die Tonfreigabe. CSS-Klasse `.stbar` (nicht `.sbar`, die gehört dem Album). Keine schnellen Blitze (max. 3 je Sekunde).
- Tutorial v0.72: `TUT` (Bereich, Stufe `st`, Bedingung `c`, Text `t`, Schritte `s` = [Öffnen, Selektor, Hinweis]), gesehen in `S.tut`. `tutTick()` zeigt Karten nur in ruhigen Momenten (kein Boss, Prüfung, Zeitraffer, Fenster), mind. 45 s Abstand. Schalter `S.snd.tut`, Nachlesen in `helpModal()`. **Neue Spielbereiche immer auch in `TUT` eintragen.**
- 2,5D: `D25`, Hintergrund-Ebenen `BGL/BGF`, Lichtmuster `drawCaus()`, Licht je Biom `LZ` / `zoneFloor()`.
- Leistung: `LQ()` (schwaches Gerät, Akku sparen oder automatische Stufe `PERF_LOW`).
- Riff: `RIFF`, 10 Stufen (`RMAX`), ein Riff pro Biom (`S.riff` / `S.riffB`), Freischaltung in `ZORDER`-Reihenfolge ab 50 % des vorherigen. Punkte `riffZCan()`, „Alles kaufen“ `riffPlan(z)` (nur offenes Biom, günstigstes zuerst). Level-Schwelle `riffGate()` = Freischaltstufe + `RGATE`(80, Riff komplett vor Stufe 1000 = Endboss, danach Endlos-Modus) × Level.
- Geschoss-Skins `PSK` / `S.pskin` (Album > Skins), Farbsehen `S.snd.cb` / `cbApply()`. Tester-Skins: Serie `tester` in `ASKINS`, nur per Code (`SKCODES` = FNV-Hash → Skin-ID, `skRedeem()`, `S.codes`), Code-Feld in Album > Skins. Skin-Flags (nur Lexy): `bw` (Schildkröte schwarz-weiß, `tbw()/grayOf()`), `rc` (Glanzfarbe), Text-Skins in `SKTXT` werden beim Blick nach links gespiegelt gerendert (`SKFLIP`). Lexy-Code: LEXY-W7K3. Zeitraffer ⏩×3 nach Vermächtnis bis `S.prevBest` (`fastRun()`): ohne Boss-Bildschirme. Sprüche-Schalter `S.snd.quip` / `quipOn()`. PC: E/F = Fähigkeit 1/2.
- Fähigkeiten `ABS` (Perlen-Shop), Preis über `AB_RS`, Mindeststufe `AB_MIN`. Max-Level `ABMAX`=25 (Preis ab Lv 10 nach Perlen-Ertrag, Dauer/Anzahl-Effekte gedeckelt bei Lv 10). Effekte: Ringe `abR`/`abRing()`, Herzen `abH`, `LQn()` halbiert Partikel bei schwachen Geräten. Meister Panzerbart: `pz` / `pzGold()` / `a2master`.
- Erwachen legendärer Waffen: `S.aw[leg]` (0–3 Sterne, dauerhaft, übersteht Sintflut), `AW()/AWM()/awDup()/awCost()/awaken()`, Duplikate = `S.album[leg]-1` (Nachbauen zählt nicht), ab Stufe `AWMIN=250`. Perlenpreis `awCost()` = max(alt, Perlen-Ertrag × 0,5/1,5/5).
- Werkstatt (Reiter Waffen/Panzer, `wsTab`): `S.ws={lv:{hersteller},scrap}`, Panzer `wsH/wsRg/wsRed/wsCo`, `sRed()` (bleibt bei Sintflut), `wsL/wsD/wsR/wsJam/wsCost`, Schrott von Bossen (`addScrap`) und Waffenverkauf (`sellGain`, `scrapOf`), Fenster `wsModal()`, Knopf `wsBtn` ab Stufe 30.
- Meerestiere `PETS` / `S.pets`, Futter `S.petF[seltenheit]` (Funde über MAX, `petFeed()`), Pech-Sicherung `S.petP` (spätestens jeder 40. Boss), Expeditionen `S.exp`, Labor `LAB` / `S.lab`.
- iOS 26 zeichnet bei Home-Bildschirm-Web-Apps einen Streifen unten nicht. **Keine eigene Höhenberechnung** (`#app` bleibt `position:fixed; top:0; bottom:0`), sonst wird die Upgrade-Leiste abgeschnitten.
- Vor dem Push testen: Syntax (`node --check`), Bildschirmbreiten 375 und 393 px, keine JS-Fehler.

## Offen / später
- Play Store als TWA (PWABuilder), Paket-ID `com.petegamestudios.turtlerecall`, geschlossener Test mit 12+ Testern über 14 Tage.
- `datenschutz.html` und das Repo `petegamestudios.github.io` (für `assetlinks.json`) erst, wenn Patrick Urlaub hat.
- Skins sind in der Testphase frei (`SKIN_FREE=true`). Echtgeld nur für Kosmetik, das Thema kommt später.
- iOS-App später über Capacitor (Patrick hat einen Mac).
