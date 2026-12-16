/* StudyOS · Versionsverlauf ("Neuigkeiten")
   Neueste Version zuerst. Bei jedem Update oben einen Eintrag ergänzen und sw.js VERSION gleich setzen.
   Muss vor apps.js geladen werden, damit die Seite als Hub-Seite umhüllt wird. */
(function () {
const { esc, PAGES } = App;

const LOG = App.CHANGELOG = [
  { v: "4.69.0", d: "2026-12-16", t: "IT-Infrastruktur: Infrastructure as Code (V7) und App Services (V8)", items: [
    "Neues Kapitel V7 „Infrastructure as Code“ (7 Lektionen) aus dem letzten Teil der Vorlesung vom 27.11.: Pets vs. Cattle, Snowflake-, Phoenix- und Immutable Server, imperativ vs. deklarativ, Idempotenz, What-if und Plan, Drift, ARM-Templates, Bicep, Deployment-Modi und Deployment Stacks, Terraform und OpenTofu.",
    "Neues Kapitel V8 „App Services“ (10 Lektionen) aus dem Foliensatz GL 7: App Service Plan und Tiers, Scale up/out und Autoscale, Node.js deployen, App Settings, Managed Identity und Key Vault, Deployment Slots und Swap, CORS und Custom Domains, Monitoring mit Application Insights und KQL, Private Endpoint vs. VNet Integration. Zu V8 gibt es noch kein Vortragsskript, deshalb kommt hier alles aus den Folien.",
    "10 neue Simulatoren und Animationen: Wegbeschreibung imperativ vs. deklarativ, was beim zweiten Lauf eines abgebrochenen Skripts passiert, Incremental/Complete/Stack, ein Terraform-Plan zum Durchspielen, Tier-Finder, Autoscale mit und ohne Scale in, Key-Vault-Referenz, was beim Slot-Swap mitwandert, Health Check und das Two-Tier-Szenario mit Private Endpoint.",
    "Über 340 neue Übungsfragen, 54 Lernkarten und 104 neue Quick-Test-Fragen (davon 9 längere Fallfragen). Im Quick-Test lassen sich V7 und V8 einzeln auswählen."
  ] },
  { v: "4.68.0", d: "2026-11-29", t: "IT-Infrastruktur: V5 und V6 aus der Vorlesung vom 27.11.", items: [
    "Zwei neue Kapitel im Skriptum von IT-Infrastruktur: V5 „Virtual Machines & Virtual Networks“ (11 Lektionen) und V6 „Routing, Backup & Restore“ (7 Lektionen). Inhalt und Aufteilung kommen aus dem, was in der Vorlesung gesagt wurde. Was nur auf den Folien steht, ist zugeklappt und wird nicht abgefragt.",
    "8 neue Rechner und Simulatoren zum Ausprobieren: VM-Namen entschlüsseln (z. B. D4ads_v6), was eine „ausgeschaltete“ VM kostet, Subnetz-Rechner mit den 5 reservierten Adressen, NSG-Regeln mit First Match, welche Route gewinnt, Datenverlust und Ausfallzeit (RPO/RTO), Full/inkrementell/differenziell und ein Recovery-Points-Rechner mit dem Beispiel aus der Vorlesung.",
    "5 neue Animationen: vier Wege auf eine VM (Public IP, Jump Host, Bastion, Just-in-Time), Live Migration, Peering ist nicht transitiv, das Routing-Beispiel von Microsoft Learn und das Freitag-Szenario mit Ransomware.",
    "Über 360 neue Übungsfragen, 63 Lernkarten und 104 neue Quick-Test-Fragen (davon 11 längere Fallfragen). Im Quick-Test lassen sich V5 und V6 einzeln auswählen.",
    "Infrastructure as Code kommt erst in der nächsten Einheit dran und ist deshalb noch nicht dabei."
  ] },
  { v: "4.67.0", d: "2026-11-23", t: "Projektmanagement: mehr Netzpläne, mehr Grafiken, Prüfung repariert", items: [
    "Prüfung repariert: Nach 15 bis 30 Sekunden flog man aus der Netzplan-Prüfung und landete wieder auf der Startseite. Grund war der Abgleich mit dem zweiten Gerät im Hintergrund, der die Seite neu gezeichnet hat. Jetzt bleibt man im laufenden Versuch, und Antworten eines alten Versuchs mischen sich nicht mehr in einen neuen. Dasselbe gilt für die BWL-Altprüfung.",
    "Lösungsblatt zur Netzplan-Prüfung: ausgefüllter Netzplan mit kritischem Pfad, derselbe Plan als Balkenplan und jede Aufgabe mit Lösung und Lösungsweg. Für das Original vom 10.03.2023, für den letzten Versuch, im Lernmodus und nach der Abgabe. Lässt sich drucken oder als PDF speichern.",
    "Netzplan-Übungen: 8 verschiedene Netzpläne (4 neu: Fitness-App, neue Filiale, Fachkonferenz, Lagerhalle) als Grafik. Jeden kann man Schritt für Schritt vorrechnen lassen, selbst ausfüllen und prüfen, als Balkenplan sehen oder die Lösung aufschlagen. Die neuen Netzpläne kommen auch in der Prüfung vor.",
    "Mehr Grafiken im Projektmanagement-Skriptum: magisches Dreieck zum Antippen, Projektphasen mit Meilensteinen, PM-Regelkreis, die fünf Organisationsformen als Organigramm, Projektstrukturplan als Baum, Balkenplan aus dem Netzplan, Belastungsdiagramm (termintreu oder kapazitätstreu), Meilensteintrendanalyse und Scrum als Kreislauf."] },
  { v: "4.66.0", d: "2026-11-23", t: "Klarer aufgebaut: was ist was, was kann ich antippen", items: [
    "Jedes Fach startet mit einer Übersicht aus Kacheln: Skriptum, Wiederholen, Altfragen, Prüfungs-Überblick, Probeprüfung und Material. Jede Kachel sagt in einem Satz, was drin ist, und hat unten rechts einen Knopf mit Pfeil.",
    "Jeder Inhaltstyp hat überall dieselbe Farbe und dasselbe Zeichen: Skriptum blau, Wiederholen grün, Altfragen orange, Prüfungs-Überblick lila, Probeprüfung rot. Die gleichen Farben stehen in der Seitenleiste, auf der Fächer-Seite und in den Seitenköpfen.",
    "Die Seitenleiste im Fach erklärt jeden Eintrag mit einer kurzen Zeile. „Altfragen“ hat jetzt einen eigenen Eintrag, „Skript“ heißt „Skriptum“, „Prüfungssimulation“ heißt „Probeprüfung“ und „Üben“ heißt „Wiederholen“.",
    "Die Probeprüfung sagt oben, was passiert. Bei Projektmanagement und BWL ist die Originalprüfung als empfohlene Karte markiert, der Multiple-Choice-Test steht klar darunter als zweite Möglichkeit.",
    "Der Prüfungs-Überblick hat oben drei Abkürzungen: Altfragen üben, Probeprüfung und ein Sprung zu den Aufgaben mit Lösungsblatt. „Lösung anzeigen“ sieht jetzt wie ein Knopf aus.",
    "Knöpfe, die bisher wie normaler Text aussahen, haben jetzt einen Rahmen. Aufklappbare Bereiche zeigen einen Pfeil.",
    "Die Fächer-Karten zeigen, was im Fach steckt (Lektionen, Altfragen, Probeprüfung)."
  ] },
  { v: "4.65.0", d: "2026-11-15", t: "BWL: Lösungsblatt zur Altprüfung", items: [
    "Die BWL-Altprüfung gibt es jetzt auch als Lösungsblatt: alle 31 Fragen schon richtig beantwortet, die richtige Antwort grün markiert und der Lösungsweg darunter.",
    "Alle Antworten wurden noch einmal nachgerechnet (Deckungsgrad, Kapitalwert, Debitorendauer, Abnutzungsgrad usw.).",
    "Das Lösungsblatt lässt sich direkt ausdrucken oder als PDF speichern."
  ] },
  { v: "4.64.0", d: "2026-11-12", t: "FH-Zugang ohne Studiengangs-Code", items: [
    "Fächer und Lerngruppen schaltet jetzt jede bestätigte Adresse der FH JOANNEUM frei (@edu.fh-joanneum.at oder @fh-joanneum.at). Der Studiengangs-Code fällt weg, der Code aus der E-Mail reicht.",
    "Admins können einzelnen Personen den Zugang entziehen und wieder zurückgeben. Braucht supabase-update-13.sql."
  ] },
  { v: "4.63.5", d: "2026-11-12", t: "FH-Bestätigung klarer", items: [
    "Fehler beim Bestätigen der FH-Adresse stehen jetzt direkt im Fenster, mit der genauen Meldung. Meldungen unten rechts liegen nicht mehr hinter einem abgedunkelten Fenster.",
    "Der Hinweis auf einen Link in der E-Mail ist weg. Nach „Code schicken“ gibt es nur noch „Neuen Code schicken“, mit Rückfrage, weil dann der alte Code nicht mehr gilt."
  ] },
  { v: "4.63.4", d: "2026-11-12", t: "Testmodus für die FH-Freischaltung", items: [
    "Admins können unter Admin → Werkzeuge einen Testmodus einschalten und die FH-Freischaltung mit E-Mail-Code und Studiengangs-Code selbst durchspielen. Braucht supabase-update-12.sql."
  ] },
  { v: "4.63.3", d: "2026-11-12", t: "Gruppen ohne Fach-Auswahl für normale User", items: [
    "Normale User und Gäste sehen beim Entdecken und Gründen von Gruppen keine Fach-Auswahl mehr. Im Gast-Profil gibt es außerdem kein „Profil wechseln“."
  ] },
  { v: "4.63.2", d: "2026-11-12", t: "Gast und Konto getrennt, eigene Startseite", items: [
    "Gäste und normale User haben eine eigene Startseite „Heute“: Termine von heute, die nächste Verbindung und Global-Chat bzw. Konto, ohne Lernstoff und Lern-Statistiken.",
    "Wer sich abmeldet oder als Gast weitermacht, landet in einem eigenen, leeren Gast-Profil. Stundenplan, Kalender, Name und Lernstand deines Kontos bleiben in deinem Profil und sind ohne Anmeldung nicht zu sehen.",
    "Meldest du dich wieder an, öffnet StudyOS automatisch dein Profil mit allen Daten. Ein anderes Konto bekommt auf demselben Gerät sein eigenes Profil."
  ] },
  { v: "4.63.1", d: "2026-11-12", t: "Neuigkeiten in zwei Fassungen", items: [
    "Gäste und normale User sehen in den Neuigkeiten eine allgemeine Fassung ohne Fächer und Prüfungstrainer. Studierende und Lehrende der FH JOANNEUM sehen weiter alles.",
    "Den Hinweis nach einem Update bekommen alle, ohne FH-Konto mit der allgemeinen Fassung."
  ] },
  { v: "4.63.0", d: "2026-11-12", t: "Startbildschirm: Gast, Konto oder FH-Konto", items: [
    "Beim ersten Öffnen fragt StudyOS, wie du es nutzen willst: mit Konto anmelden bzw. eines erstellen, oder als Gast weiter.",
    "Nach der Anmeldung wählst du, wer du bist: Student:in oder Lehrende:r an der FH JOANNEUM (mit Bestätigung der FH-Adresse) oder normaler User.",
    "Gäste nutzen Kalender, Unterwegs und Neuigkeiten. Mit Konto kommen Global-Chat, Freunde, Direktchats und Gruppen ohne Fach dazu.",
    "Die Fächer mit Skript, Üben und Prüfungstraining sowie die Lerngruppen gibt es nur für Studierende der Wirtschaftsinformatik und Lehrende der FH JOANNEUM.",
    "Unten im Menü meldest du dich jetzt direkt ab (oder als Gast an). Die Anmeldung unter Gemeinsam ist dafür weggefallen."
  ] },
  { v: "4.62.0", d: "2026-11-12", t: "Lerngruppen nur für die FH JOANNEUM", items: [
    "Lerngruppen zu einem Fach sind jetzt nur für Studierende der Wirtschaftsinformatik und Lehrende der FH JOANNEUM. So bleiben Unterlagen und Fragen zu den Lehrveranstaltungen unter uns.",
    "Freischalten in drei Schritten: FH-Adresse (@edu.fh-joanneum.at) hinterlegen, mit dem Code aus der E-Mail bestätigen und den Studiengangs-Code eingeben. Lehrende mit @fh-joanneum.at brauchen keinen Studiengangs-Code.",
    "Alles andere bleibt für alle offen: Kalender, Unterwegs, die Fächer, Freunde, Direktchats, Gruppen ohne Fach und der Global-Chat. Auch ohne FH-Konto kannst du mit Studierenden befreundet sein und schreiben.",
    "Geprüft wird auf dem Server, nicht nur in der App. Den Studiengangs-Code sieht und ändert nur der Admin."
  ] },
  { v: "4.61.1", d: "2026-11-11", t: "Unterwegs: Standort auf der Karte statt Wegbeschreibung", items: [
    "Die Wegbeschreibung Abbiegung für Abbiegung ist wieder weg. Der Fußweg zeigt Minuten und Meter und ist auf der Karte gepunktet eingezeichnet.",
    "Dafür siehst du auf der Karte sofort als blauen Punkt, wo du gerade bist. In „Ich fahre mit“ bleibt die Karte bei dir, während du gehst oder fährst."
  ] },
  { v: "4.61.0", d: "2026-11-11", t: "Unterwegs von Tür zu Tür: genaue Adresse, Fußwege und Wegbeschreibung", items: [
    "Wohnort, Studienort und jede Suche dürfen jetzt eine genaue Adresse sein, zum Beispiel „Birkfelder Straße 21“ oder „FH Joanneum“. StudyOS rechnet dann den ganzen Weg von Tür zu Tür.",
    "Jeder Fußweg zeigt Minuten und Meter und eine Wegbeschreibung Abbiegung für Abbiegung („Rechts abbiegen in …, 80 m“). Mit „Auf der Karte“ siehst du genau diesen Abschnitt groß.",
    "„Ab meinem Standort“: ein Tipp, und die Verbindung startet dort, wo du gerade stehst. In „Ich fahre mit“ zeigt StudyOS beim Gehen die nächste Abbiegung und wie weit es noch ist.",
    "Neues Aussehen nach dem Vorbild von ÖBB Scotty und BusBahnBim: groß „Losgehen in … um …“, eine Zeitleiste mit allen Teilstrecken, der Fahrtverlauf mit Uhrzeiten links, farbiger Linie, Steig und Umstiegen.",
    "Dazu: „Ganz zu Fuß“ als eigene Möglichkeit, Abfahrten an der Haltestelle, an der du einsteigst, und ein Gehtempo (gemütlich, normal, flott) in den Einstellungen unter Wege & Öffis."
  ] },
  { v: "4.60.0", d: "2026-11-06", t: "Projektmanagement: Die Prüfung ist der Netzplan", items: [
    "Die Prüfung sieht jetzt aus wie das Prüfungsblatt vom 10.03.2023: ein fertig gezeichneter Netzplan mit Kästchen (Name, Nr., Dauer und sechs Felder), in die du Frühester Anfang, Freie Pufferzeit, Frühestes Ende, Spätester Anfang, Gesamte Pufferzeit und Spätestes Ende selbst einträgst.",
    "Danach Fragen, die du aus dem Netzplan ableitest: kritischer Pfad, Dauer, Projektende, spätester Beginn, Verzögerung, größter Puffer, was verkürzen, Prozesszweige und Meilensteine. Dazu ein kritischer Pfad direkt aus der Angabe und Bonusfragen aus der VO.",
    "Wählbar: der Original-Netzplan mit den echten Dauern (Start 3.4.2023) oder neue Zahlen bei jedem Versuch, in Kalendertagen oder Zeiteinheiten.",
    "Neu im Lernteil Netzplantechnik: der Prüfungs-Netzplan Schritt für Schritt als Animation (vorwärts, rückwärts, Puffer, kritischer Pfad) und ein zweiter Netzplan zum Mitrechnen mit neuen Zahlen."
  ] },
  { v: "4.59.0", d: "2026-11-06", t: "Projektmanagement: Prüfungssimulator mit Zufallszahlen", items: [
    "Neuer Prüfungssimulator für GL-PMGT, aufgebaut wie die schriftliche Prüfung bei Prof. Fritz: 5 Aufgaben mit 100 Punkten plus Bonusfragen.",
    "Netzplan wie in der Prüfung vom 10.03.2023 vorgegeben und durchrechnen: FAZ, FEZ, SAZ, SEZ, Gesamt- und freier Puffer, kritischer Pfad, Projektdauer, Verzögerungen und welcher Vorgang zum Verkürzen dran ist. Mal in Kalendertagen mit Datum, mal in abstrakten Zeiteinheiten.",
    "Kritischer Pfad nur aus der Angabe, Prozentsatzmethode, gewichtete Schätzung in der Gruppe, Termintreue, Fertigstellungsgrad, Kalkulationsarten, Folie 117, Strukturplan und Meilensteine.",
    "Jeder Versuch hat neue Zahlen und Fallbeispiele. Lernmodus mit Lösungsweg und fertig gerechnetem Netzplan; Freitexte bewertest du mit der Musterantwort selbst."
  ] },
  { v: "4.58.0", d: "2026-11-03", t: "IT-Infrastruktur: V1 genau nach der Vorlesung vom 28.09.", items: [
    "V1 ist neu gebaut – nur aus dem, was in der Vorlesung am 28.09. gesagt wurde: Horseless Carriage, NIST, Deployment-Modelle, Multi-Cloud, Bare Metal bis Serverless, IaaS/PaaS/SaaS, Shared Responsibility, Vorteile, SLAs, Economies of Scale, Workloads, p/a, Wohnmobil, Pizza und Granularität.",
    "Jede Lektion hat einen Kasten „Zusatz aus den Folien“ – der erklärt mehr, wird aber nicht abgefragt.",
    "Die Kapitel stehen jetzt in der Reihenfolge V1, V2, V3, V4. Die alten Folien-Kapitel zu Cloud Concepts heißen „Folien-Fassung“ und stehen hinter V4.",
    "Neue Quick-Test-Fragen und Fallfragen zu V1; im Quick-Test gibt es die Folien-Fassung als eigene Einheit."
  ] },
  { v: "4.57.0", d: "2026-11-03", t: "IT-Infrastruktur: V2 und V3 genau nach den Vorlesungen", items: [
    "V2 enthält jetzt genau das, was am 8.10. gesagt wurde: KI im Studium, CapEx/OpEx und TCO, die Azure-Preismodelle mit passenden Workloads, Kostenfallen und Budget-Alerts, Markt und Hype Cycle, die fünf Gebote, die acht Fallacies, Lock-in und Ausfälle, DSGVO, CLOUD Act, NIS2, Souveränität und Energie.",
    "V3 enthält genau die Vorlesung vom 13.10.: Atomstrom, Zusammenfassung und die sieben Wiederholungsfragen, Rechenzentren und Global Network, Regionen, Region Pairs, Geografien, Availability Zones und SLAs, PUE/WUE mit den Rechenbeispielen, Net Zero und Resource Groups.",
    "Folien-Inhalte stehen in jeder Lektion nur noch als eingeklappter „Zusatz aus den Folien“ und werden nicht abgefragt. Dazu 274 Übungsfragen, 51 Lernkarten, 73 Quick-Test-Fragen und 12 neue Fallfragen.",
    "Folien ohne Vortrag sind ein eigenes Kapitel: „Nur Folien · Governance & Identität“ (Entra-Foliensatz) und „Folien-Fassung · Azure Datacenter“ (mit Tags, ARM, Werkzeugen) stehen nach V4 und haben eigene Quick-Tests."] },
  { v: "4.56.0", d: "2026-11-03", t: "IT-Infrastruktur V4: Teil A der Vorlesung vom 2.11.", items: [
    "V4 beginnt jetzt wie die Vorlesung vom 2.11. mit dem Abschluss des Entra-Foliensatzes: drei Benutzerarten, Security- und dynamische Gruppen, Administrative Units, Azure RBAC, die zwei getrennten Rollensysteme (RBAC vs. Entra-Rollen), Microsoft Graph und die klassischen Administratoren.",
    "Dazu 26 Übungsfragen, 6 Lernkarten und 7 neue Fragen im Quick-Test V4."] },
  { v: "4.55.0", d: "2026-11-03", t: "IT-Infrastruktur V4: nach dem gesprochenen Skript", items: [
    "Das Kapitel V4 Storage folgt jetzt dem gesprochenen Skript vom 2.11.: Aufteilung und Inhalte der acht Lektionen kommen aus dem Vortrag, mit den Beispielen und Hinweisen des Vortragenden (Synology und QuickConnect, Proxmox, Cloud-Shell-Account, US CLOUD Act, Thumbnail-Fabrik, Bookstore …).",
    "Was nur auf den Folien steht, ist am Ende jeder Lektion als „Zusatz aus den Folien“ markiert und wird nicht mehr abgefragt.",
    "Übungsfragen, Lernkarten, Kapiteltest, Quick-Test V4 (60 Fragen) und die V4-Fallfragen prüfen nur noch Inhalte aus dem Vortrag."] },
  { v: "4.54.0", d: "2026-11-03", t: "IT-Infrastruktur: Fallfragen im Quick-Test", items: [
    "40 neue Fallfragen für V1 bis V4: Statt kurzer Aussagen beschreibt jede Frage eine Situation aus der Praxis (z. B. ein Ausfall bei MurBikes, eine Policy für 40 Subscriptions, ein falsch geteilter Access Key), und die Antworten sind ganze Sätze mit Entscheidungen und Begründungen.",
    "Weiterhin Multiple Choice mit fünf Antworten, von denen eine bis alle fünf richtig sind. Die Fallfragen erscheinen automatisch im Quick-Test der jeweiligen Einheit."] },
  { v: "4.53.0", d: "2026-11-03", t: "IT-Infrastruktur: Kapitel V4 Storage", items: [
    "Neues Kapitel V4 „Storage & Azure Storage“ mit 8 Lektionen: Datenarten und Block-, File- & Object-Storage, DAS/NAS/SAN mit Ceph und ZFS, der Storage Account, Redundanz und Failover, Blob Storage mit Tiers, Smart Tier und Lifecycle, Files, Queue, Table und Managed Disks, Security und Netzwerk sowie Backup und Tools. Durchgehend am Beispiel MurBikes aus der Vorlesung.",
    "Drei Simulatoren zum Ausprobieren nach dem Vorbild der Moodle-Seiten: Redundanz und Ausfall (LRS bis RA-GZRS, Failover), ein Tier-Rechner mit Early-deletion Fee und ein Netzwerk-Simulator mit Service Endpoint, Private Endpoint und Exfiltration.",
    "190 Übungsfragen, 37 Lernkarten, ein Kapiteltest und 49 Quick-Test-Fragen im Prüfungsstil (1 bis 5 richtige Antworten). Im Quick-Test gibt es jetzt die Einheit V4.",
    "Korrekturen aus dem Vortrag sind eingearbeitet, etwa dass ein Worker die Queue abfragt und wie man eine SAS widerruft."] },
  { v: "4.52.0", d: "2026-11-02", t: "Likes, Profile antippen und ein strengerer Filter", items: [
    "Nachrichten kann man jetzt mit ♥ liken, im Global-Chat, in Gruppen und in Direktchats. Die Zahl aktualisiert sich live.",
    "Profilbild oder Name im Chat antippen öffnet das Profil: dort direkt „Freund hinzufügen“, eine Anfrage annehmen oder den Chat öffnen.",
    "Der Schimpfwort-Filter kennt jetzt rund 340 Wörter und Wendungen in über 20 Sprachen, von Deutsch, Österreichisch und Englisch über Türkisch, Bosnisch/Kroatisch/Serbisch, Polnisch und Russisch (auch Kyrillisch) bis Arabisch und Chinesisch. Normale Wörter wie MongoDB, Assistent, Nudeln oder putovanje bleiben unberührt.",
    "In der Wortliste kann der Admin jetzt Wörter in jeder Sprache und Schrift eintragen."] },
  { v: "4.51.0", d: "2026-11-02", t: "Moderation: Schimpfwort-Filter, Melden und Admin", items: [
    "Schimpfwörter und Beleidigungen werden im Chat, in Namen und in Gruppennamen zu ★★★. Vor dem Senden fragt StudyOS nach, wenn ein solches Wort drinsteht.",
    "Fremde Nachrichten kann man jetzt melden (mit Grund). Die Meldung geht an den Admin, die Person erfährt nicht, wer gemeldet hat.",
    "Eigene Nachrichten löschen geht wie bisher über „löschen“ unter der Nachricht.",
    "Neu für Admins: eine Admin-Seite mit Meldungen, Personen, Wortliste und Werkzeugen. Admins können jede Nachricht löschen, verwarnen, stummschalten, Namen zurücksetzen und den Global-Chat leeren. Alle anderen sehen davon nichts.",
    "Wer verwarnt wurde, sieht den Hinweis beim nächsten Öffnen. Wer stummgeschaltet ist, kann bis zum angegebenen Zeitpunkt nichts schreiben."] },
  { v: "4.50.3", d: "2026-10-29", t: "Unterwegs: jede Verbindung als Fahrt wählbar", items: [
    "„▶ Ich fahre mit“ gibt es jetzt bei jeder Verbindung, die noch nicht angekommen ist, auch bei späteren und bei gesuchten. Bis zur Abfahrt zeigt die Fahrt, wie lange es noch dauert."] },
  { v: "4.50.2", d: "2026-10-29", t: "Haltestelle eingeben: einfach wieder raus", items: [
    "Das Fenster zum Eintippen von Wohnort, Studienort und anderen Haltestellen hat jetzt oben links ein großes „‹ Zurück“, wie in Unterwegs.",
    "Die Zurück-Taste vom Handy schließt nur das Fenster, du bleibst in den Einstellungen. Am Laptop geht auch Escape."] },
  { v: "4.50.1", d: "2026-10-29", t: "Unterwegs: Knöpfe reagieren nur noch einmal", items: [
    "Nach dem automatischen Aktualisieren reagierten Knöpfe in Unterwegs mehrfach, zum Beispiel kam „Gute Fahrt“ fünf- oder siebenmal. Jetzt zählt jeder Tipp genau einmal."] },
  { v: "4.50.0", d: "2026-10-29", t: "Unterwegs neu: klare Ansichten und Suche nach Tag und Uhrzeit", items: [
    "Alles, was man antippen kann, sieht jetzt gleich aus: eine Karte mit Rahmen und grünem Pfeil ›.",
    "Eine Verbindung, eine Abfahrt oder deine laufende Fahrt öffnet sich als eigene Ansicht mit Zusammenfassung, Karte und allen Halten. Raus kommst du über „‹ Zurück“ oben, die Zurück-Taste vom Handy oder Escape.",
    "Neu: „Zeit oder Strecke ändern“. Wähl Von und Nach (auch andere Haltestellen), den Tag, die Uhrzeit und ob du dann abfahren oder spätestens ankommen willst. Mit „‹ Früher“ und „Später ›“ blätterst du weiter.",
    "Eine eigene Suche ist oben klar markiert, „✕ Zurück zu jetzt & automatisch“ bringt dich zurück.",
    "Während du mitfährst, zeigt eine Leiste oben den nächsten Halt. Antippen öffnet deine Fahrt."] },
  { v: "4.49.1", d: "2026-10-28", t: "Unterwegs: Karte repariert und in der Verbindung", items: [
    "Die Karte zeigt wieder Straßen statt „API KEY REQUIRED“. Sie nutzt jetzt die freien OpenStreetMap-Karten, im Dunkelmodus abgedunkelt.",
    "Klappst du eine Verbindung auf, erscheint ihre Karte direkt darin. Klappst du sie zu, zeigt die Karte unten wieder die nächste Verbindung.",
    "Die leere grüne Leiste oben ist weg, sie erscheint nur noch, wenn du mitfährst.",
    "Die Verbindungen unter „Danach“ sind jetzt nach Abfahrt sortiert."] },
  { v: "4.49.0", d: "2026-10-28", t: "Gemeinsam: ein Global-Chat für alle", items: [
    "Neu: ein Global-Chat für alle, die StudyOS nutzen. Du findest ihn unter Gemeinsam und direkt in der Seitenleiste. Nachrichten bleiben wie bisher 24 Stunden.",
    "Die offenen Live-Chats pro Fach sind weg. In jedem Fach heißt der Punkt jetzt „Lerngruppen“ und zeigt deine Gruppen zu diesem Fach, mit Gruppe gründen, offenen Gruppen und Beitritt per Code.",
    "Gruppenchats, Direktchats und Fach-Gruppen bleiben genau wie sie waren."] },
  { v: "4.48.0", d: "2026-10-28", t: "Unterwegs: Karte und „Ich fahre mit“", items: [
    "Neue Karte unter den Verbindungen: die ganze Strecke in den Linienfarben, alle Halte, Fußwege gestrichelt, Start A und Ziel B. Mit „📍 Wo bin ich“ siehst du dich als blauen Punkt, „⤢ Größer“ macht die Karte groß.",
    "„▶ Ich fahre mit“: StudyOS begleitet dich bis zur Ankunft. Oben steht, in welcher Linie du sitzt, der nächste Halt mit Uhrzeit, wie viele Halte noch kommen, die Verspätung und ein Fortschrittsbalken bis zur Ankunft.",
    "Auf der Karte wandert die Linie mit: Ihre Position wird aus Fahrplan und Live-Verspätung zwischen den Halten geschätzt.",
    "Jede Verbindung hat jetzt „🗺 Auf der Karte“.",
    "Handy: Die Haltestellensuche öffnet sich als eigenes Fenster mit „Fertig“ und lässt sich jederzeit schließen. Am Laptop schließt die Liste beim Klick daneben oder mit Escape."
  ] },
  { v: "4.47.0", d: "2026-10-28", t: "Unterwegs: alle Details zu jeder Fahrt", items: [
    "Jede Verbindung lässt sich antippen: jede Teilstrecke mit Abfahrt, Ankunft und Steig, Linie mit Richtung und Betreiber, alle Zwischenhalte, Umsteigezeit (mit Hinweis, wenn es knapp wird) und Fußweg.",
    "Verspätungen stehen bei jeder Abfahrt und Ankunft, mit der planmäßigen Zeit daneben. „● live“ zeigt, wo Echtzeitdaten dabei sind. Hinweise wie Ersatzverkehr erscheinen direkt bei der Fahrt.",
    "Auch im Abfahrtsmonitor lässt sich jede Abfahrt aufklappen: Steig, Betreiber und Verspätung.",
    "Verbindungen aktualisieren sich alle 90 Sekunden, Abfahrten jede Minute. Aufgeklappte Fahrten bleiben dabei offen."
  ] },
  { v: "4.46.0", d: "2026-10-28", t: "Fahrplan repariert, kein ständiges Neuladen mehr", items: [
    "Unterwegs holt den Live-Fahrplan jetzt von Transitous (Fahrpläne der österreichischen Verkehrsverbünde und der ÖBB). Antwortet das nicht, springt automatisch der ÖBB-Fahrplan ein.",
    "Haltestellensuche und „📍 Hier“ zeigen jetzt auch den Ort dazu, z. B. „Weiz“. Klappt die Suche gerade nicht, kannst du den Namen trotzdem übernehmen.",
    "Neuer Knopf „In ÖBB Scotty öffnen“: zeigt dieselbe Strecke in der Fahrplanauskunft der ÖBB, das geht immer.",
    "Behoben: Waren Handy und Laptop mit dem Konto verbunden, hielten sie den Kalender gegenseitig für geändert, und Heute und Kalender zeichneten sich ständig neu. Jetzt passiert das nur noch bei echten Änderungen."
  ] },
  { v: "4.45.0", d: "2026-10-28", t: "Unterwegs: nächster Bus, Bim und Zug", items: [
    "Neu in den Einstellungen: „Wege & Öffis“. Dort legst du Wohnort und Studienort fest (Haltestelle suchen oder „📍 Hier“), dazu bis zu vier weitere Orte und den Fußweg zur Haltestelle.",
    "Neue Seite „Unterwegs“ (im Menü unter Planen): die nächste Verbindung groß mit Countdown, „Losgehen in …“, Linien, Steig, Verspätung und Umstiegen, darunter die nächsten Verbindungen und ein Abfahrtsmonitor wie bei BusBahnBim.",
    "Die Richtung passt sich von selbst an: vor deiner ersten Vorlesung zur FH, danach nach Hause. Mit ⇅ drehst du sie um.",
    "Alles aktualisiert sich jede Minute von selbst, der Countdown läuft live mit. Auf „Heute“ zeigt eine kleine Karte die nächste Verbindung.",
    "Fahrplandaten der ÖBB für alle Öffis in Österreich, auch Graz Linien."
  ] },
  { v: "4.44.0", d: "2026-10-28", t: "Ladebildschirm beim Seitenwechsel", items: [
    "Wenn StudyOS in einer anderen Sprache läuft und du eine neue Seite öffnest (z. B. ein Skript), zeigt ein kurzer Ladebildschirm, dass die Seite gerade übersetzt wird.",
    "Sobald alles übersetzt ist, erscheint kurz „Seite übersetzt“ mit Häkchen und der Bildschirm verschwindet von selbst.",
    "Seiten, die schon einmal übersetzt wurden, gehen sofort auf, ohne Ladebildschirm."
  ] },
  { v: "4.43.0", d: "2026-10-28", t: "Übersetzung repariert, Updates schneller", items: [
    "Beim Übersetzen zeigt ein Ladebildschirm, wie weit es ist und wann es fertig ist. Du kannst abbrechen (dann bleibt Deutsch) oder im Hintergrund weitermachen lassen, dann zeigt ein kleiner Hinweis oben den Fortschritt.",
    "Updates kommen schneller an: Solange StudyOS offen ist, wird alle 2 Minuten und beim Zurückkehren in die App nachgesehen. Ein neues Update zeigt sofort „Jetzt neu laden“.",
    "Übersetzen funktioniert wieder: Google hat seinen Übersetzer-Baustein für Webseiten am 1. Oktober 2026 abgeschaltet. StudyOS fragt Google Übersetzer jetzt direkt ab, in wenigen gesammelten Anfragen.",
    "Gilt auch am Handy. Bereits übersetzte Texte merkt sich StudyOS, Seitenwechsel sind danach sofort übersetzt.",
    "Ohne Internet übersetzt der Browser auf dem Gerät, falls er das kann (Chrome, Edge)."
  ] },
  { v: "4.42.1", d: "2026-10-28", t: "Bessere Übersetzung", items: [
    "Übersetzt wird jetzt standardmäßig online mit Google: ganze Sätze statt einzelner Satzteile, dadurch genauer (z. B. Ukrainisch) und deutlich schneller.",
    "Unter Einstellungen › Profil & Konto › Sprache kannst du „Auf dem Gerät“ wählen, das geht auch offline. Ohne Internet schaltet StudyOS automatisch darauf um.",
    "Auf dem Gerät wird jetzt zuerst übersetzt, was du gerade siehst, und mehrere Texte gleichzeitig."
  ] },
  { v: "4.42.0", d: "2026-10-28", t: "Einstellungen wie am iPhone", items: [
    "Einstellungen aufgebaut wie am iPhone: oben dein Profil, darunter die Bereiche mit farbigen Symbolen. Am Handy öffnet ein Tipp den Bereich, „‹ Einstellungen“ führt zurück.",
    "Am Laptop stehen Liste und Bereich nebeneinander, wie am iPad.",
    "Behoben: Beim Wechseln der Bereiche blieben alle Bereiche sichtbar."
  ] },
  { v: "4.41.0", d: "2026-10-28", t: "Profilbild, neue Einstellungen, weniger Neuladen", items: [
    "Eigenes Foto als Profilbild: hochladen, zurechtziehen und zoomen. Oder ein Emoji aus über 250 Avataren in Kategorien wie Katzen, Hunde, Tiere, Essen oder Sport.",
    "In der Profil-Karte stehen nur ein paar Vorschläge, „Mehr“ öffnet alle. Dazu Hintergrundfarben für Emoji und Buchstabe.",
    "Einstellungen neu gestaltet im Stil der Startseite: immer nur ein Bereich auf einmal, mit Beschreibung, die Suche findet alles.",
    "Die App lädt sich nicht mehr ständig neu: Sync im Hintergrund zeichnet die Seite nur bei echten Änderungen neu und nie, während du tippst oder ein Fenster offen ist.",
    "Updates werden beim Öffnen übernommen oder per Tipp auf „Jetzt neu laden“, nicht mehr mitten in der Nutzung."
  ] },
  { v: "4.40.0", d: "2026-10-28", t: "Lehrende im Kalender", items: [
    "Neuer Knopf „Lehrende“ im Kalender: Name eintragen und sehen, was die Person gerade und in den nächsten Wochen unterrichtet.",
    "Mit Studiengang (z. B. IMA oder DAT) nur die Fächer dort, ohne Studiengang alle Fächer, die sie unterrichtet.",
    "Dein eigener Stundenplan bleibt dabei unverändert, ein Tipp bringt dich zurück."
  ] },
  { v: "4.39.1", d: "2026-10-27", t: "Termine mit Endzeit", items: [
    "Beim Termin kannst du jetzt optional eintragen, bis wann er dauert. Ohne Angabe dauert er 1 Stunde.",
    "Die Endzeit erscheint im Kalender, im Export und in Google, Apple oder Outlook."
  ] },
  { v: "4.39.0", d: "2026-10-27", t: "Kalender auf jedem Gerät", items: [
    "Wer unter Gemeinsam mit E-Mail und Passwort angemeldet ist, hat eigene Termine und Stundenplan jetzt auf jedem Gerät. Neue, geänderte und gelöschte Termine werden automatisch abgeglichen.",
    "Eigene Termine sehen anders aus als Lehrveranstaltungen (Stern und eigene Markierung) und bleiben immer erhalten, auch wenn du einen anderen Stundenplan holst oder ihn entfernst.",
    "Neu: „In meinen Kalender“. Den Stundenplan mit einem Tipp in Google Kalender, Apple Kalender oder Outlook abonnieren, oder Stundenplan und eigene Termine als .ics-Datei übernehmen."
  ] },
  { v: "4.38.1", d: "2026-10-23", t: "Feinschliff im BWL-Skript", items: [
    "Breite Tabellen im Skript laufen nicht mehr über den Rand hinaus, lange Texte brechen jetzt in der Zelle um.",
    "In der Grafik „Auszahlung, Aufwand, Kosten“ kreuzt der gestrichelte Rahmen keine Beschriftung mehr.",
    "Bei Schritt-für-Schritt-Animationen sind die kommenden Schritte schon blass zu sehen, die Grafik wirkt am Anfang nicht mehr leer."
  ] },
  { v: "4.38.0", d: "2026-10-23", t: "BWL: die Altprüfung 1:1", items: [
    "Die echte BWL-Altprüfung ist jetzt als eigene Prüfung drin: alle 31 Fragen in der Originalreihenfolge, mit Originaltexten, Bilanz, Anlagenspiegel und allen Antwortmöglichkeiten.",
    "Prüfungsmodus wie am Termin: 90 Minuten, 90 Punkte, wählbare Minuspunkte, Auswertung erst nach der Abgabe und Note nach dem Schlüssel der Vorlesung.",
    "Lernmodus ohne Zeitlimit: jede Frage sofort prüfen, mit Lösungsweg. Die 10 Fragen, die beim echten Termin danebengingen, sind markiert.",
    "Ein angefangener Versuch bleibt gespeichert und lässt sich später fortsetzen. Zu finden unter BWL 2, Prüfung üben und Prüfungstrainer."
  ] },
  { v: "4.37.0", d: "2026-10-23", t: "Großes BWL-Update für die Klausur", items: [
    "Neuer Prüfungstrainer: 18 Rechenarten wie in Moodle mit neuen Zahlen bei jedem Versuch. Die falschen Antworten sind typische Fehler aus der Altprüfung, danach siehst du den ganzen Lösungsweg.",
    "16 neue Animationen und Schieberegler, z. B. Fixkostendegression aus dem VO-Excel, BAB im Stufenleiterverfahren, Deckungsgrade, Debitorenumschlag mit USt-Falle, Buchführungspflicht, Rückstellung und URG-Ampel.",
    "Neue Welt „Prüfungstraining kompakt“: die 10 Fallen aus deiner Altprüfung, Fallstudie 1 und 2 (Pix-Mania, Müller KG, Fine Print) und Übung 3 komplett durchgerechnet, dazu eine Formelsammlung.",
    "25 neue Theoriefragen aus den Vorlesungsfolien und Mitschriften, 10 neue Karteikarten und Beispiele aus der Vorlesung in den bestehenden Lektionen."
  ] },
  { v: "4.36.0", d: "2026-10-23", t: "Schneller und sicherer", items: [
    "Updates laden nur noch die Dateien, die sich geändert haben, statt jedes Mal die ganze App (rund 6 MB).",
    "Beim Start fragt StudyOS nicht mehr jede Datei einzeln beim Server nach. Die App öffnet direkt aus dem Offline-Speicher, das spart Daten und Akku am Handy.",
    "Schriften laden im Hintergrund, die App wartet beim Start nicht mehr auf sie.",
    "Schutzschild gegen fremden Code: Nur Skripte von StudyOS und wenigen geprüften Quellen dürfen laufen. StudyOS lässt sich auch nicht mehr in fremde Seiten einbetten.",
    "Der PIN wird jetzt mit Salz und 150.000 Runden gespeichert. Nach 5 Fehlversuchen kommt eine Wartezeit, die bis 15 Minuten wächst.",
    "Neu unter Einstellungen › Sicherheit: „Schutz & Tempo“ zeigt Startzeit und alle Schutzfunktionen auf einen Blick."
  ] },
  { v: "4.35.1", d: "2026-10-21", t: "Zuverlässigere KI-Antworten", items: [
    "Bricht eine KI-Antwort wegen ihrer Länge ab, schreibt die KI jetzt automatisch an derselben Stelle weiter.",
    "Ist der KI-Server kurz ausgelastet, versucht StudyOS es nach ein paar Sekunden selbst nochmal.",
    "Fotos werden kleiner verschickt und gehen zuerst an KI-Modelle, die Bilder lesen können. Das geht schneller und ist seltener überlastet.",
    "Formeln, die mittendrin enden, werden trotzdem als Formel angezeigt."] },
  { v: "4.35.0", d: "2026-10-21", t: "Fotos an den KI-Assistenten", items: [
    "Im KI-Assistenten kannst du jetzt mit 📷 ein Foto oder Bild einer Aufgabe anhängen. Am Handy geht auch direkt die Kamera, am PC Strg+V oder Hineinziehen.",
    "Die KI liest die Aufgabe aus dem Bild und löst sie Schritt für Schritt mit Lösungsweg, Formeln und Ergebnis, z. B. in Mathematik 2.",
    "Bis zu 3 Bilder pro Frage. Sie werden vor dem Senden verkleinert und nicht gespeichert."] },
  { v: "4.34.1", d: "2026-10-21", t: "Formeln und schnellere KI-Antworten", items: [
    "KI-Antworten erscheinen jetzt Wort für Wort, sobald die KI losschreibt, statt erst nach der ganzen Antwort.",
    "Mathe-Formeln in allen KI-Antworten (z. B. in Mathematik 2) werden jetzt als echte Formeln mit Brüchen und Matrizen angezeigt statt als LaTeX-Code.",
    "Ohne Internet zeigt StudyOS eine vereinfachte, lesbare Schreibweise."] },
  { v: "4.34.0", d: "2026-10-21", t: "Schönerer KI-Assistent", items: [
    "„Frag zur Lektion“ ist größer und übersichtlicher. Antworten zeigen Fettdruck, Aufzählungen und Code sauber formatiert statt Sternchen und Backticks.",
    "Mit ⤢ öffnest du den Assistenten als großes Fenster über der Lektion. Lange Antworten öffnen es am PC automatisch, Esc schließt es.",
    "Vorschläge wie „Gib mir ein Beispiel“ oder „Stell mir eine Übungsfrage“ fragen mit einem Klick, jede Antwort lässt sich kopieren."] },
  { v: "4.33.0", d: "2026-10-21", t: "KI-Hilfe für alle", items: [
    "Der KI-Assistent ist jetzt für alle mit StudyOS-Konto automatisch eingeschaltet, ohne eigenen Schlüssel und ohne Einrichtung.",
    "Die Fragen laufen über den KI-Server von StudyOS (OmniRoute). In den Einstellungen siehst du, ob er gerade online ist. Pro Tag sind 60 Fragen frei.",
    "Wer lieber ein eigenes OmniRoute oder einen Anthropic-Schlüssel nutzt, kann das weiterhin unter Einstellungen → App wählen."] },
  { v: "4.32.0", d: "2026-10-21", t: "Mitteilungen auch bei geschlossener App", items: [
    "Mit „Am Gerät“ kommen neue Nachrichten von Freunden und Gruppen jetzt auch dann als Mitteilung, wenn StudyOS geschlossen ist (Web Push über den Server).",
    "In den Einstellungen siehst du, ob dein Gerät dafür angemeldet ist. Am Xiaomi-Handy braucht Chrome dafür Autostart und Akku „Keine Einschränkungen“.",
    "Der KI-Assistent ist jetzt in allen Fächern verfügbar."] },
  { v: "4.31.0", d: "2026-10-21", t: "KI-Hilfe über OmniRoute", items: [
    "Der KI-Assistent kann jetzt über OmniRoute laufen. OmniRoute verteilt die Fragen auf freie KI-Anbieter, ein eigener Anthropic-Schlüssel ist nicht mehr nötig.",
    "Zwei Adressen: OmniRoute am PC (lokal) und optional eine Online-Adresse, etwa für das Handy. StudyOS fragt zuerst am PC und weicht sonst auf online aus.",
    "In den Einstellungen gibt es dafür „Verbindung testen“. Der Weg mit eigenem Anthropic-Schlüssel bleibt wählbar."] },
  { v: "4.30.0", d: "2026-10-21", t: "Benachrichtigungen für Chats", items: [
    "Schreibt dir ein Freund oder jemand aus deiner Gruppe, gibt StudyOS sofort Bescheid, auch wenn du gerade woanders in der App bist. Antippen öffnet den Chat.",
    "Du wählst unter Einstellungen → Profil & Konto oder mit der Glocke unter Gemeinsam: „Am Gerät“ (Mitteilung von Windows, macOS oder Handy, auch wenn StudyOS im Hintergrund ist), „Nur in der App“ oder „Aus“.",
    "Zähler zeigen, was neu ist: an „Freunde & Gruppen“, bei jedem Freund und jeder Gruppe, im Fenstertitel und am App-Symbol. Neue Freunde und Anfragen werden ebenfalls gemeldet."] },
  { v: "4.29.1", d: "2026-10-21", t: "Gruppe auf jedem Termin", items: [
    "Im Kalender zeigt ein kleines Abzeichen oben rechts, zu welcher Gruppe ein Termin gehört (1, 2, A, B …). So hältst du parallele Gruppen auseinander.",
    "Die Gruppe steht auch in den Details eines Termins. Räume werden ohne die vorangestellten Satzzeichen der FH angezeigt."] },
  { v: "4.29.0", d: "2026-10-21", t: "FH-Gruppen einfach antippen", items: [
    "StudyOS liest die Gruppen jetzt aus dem echten Stundenplan deines Studiengangs aus. Jeder Studiengang bekommt genau die Gruppen, die es dort gibt.",
    "Du tippst nur deine Gruppen an, zum Beispiel 1 und A. Alle anderen werden ausgeblendet, Vorlesungen für alle (Standardgruppe) bleiben immer drin.",
    "Eine Live-Vorschau zeigt mit echten Lehrveranstaltungen, was du sehen wirst und was ausgeblendet wird."] },
  { v: "4.28.2", d: "2026-10-21", t: "Profilbild oben aktualisiert sich", items: [
    "Wer in den Einstellungen einen Avatar wählt oder den Namen ändert, sieht das jetzt sofort auch im großen Profil oben."] },
  { v: "4.28.1", d: "2026-10-21", t: "Profil-Menü", items: [
    "Der Knopf unten im Menü öffnet jetzt ein Profil-Menü, statt die App neu zu laden. Mit nur einem Profil heißt er „Profil hinzufügen“, mit mehreren „Profil wechseln“ und wechselt direkt zum gewählten Profil."] },
  { v: "4.28.0", d: "2026-10-21", t: "Neuer Kalender", items: [
    "Der Kalender ist jetzt ein echtes Stundenplan-Raster: Wochentage nebeneinander, Uhrzeiten links, jede Lehrveranstaltung als Block in der Farbe ihres Fachs mit Zeit und Raum. Überschneidungen stehen nebeneinander, eine rote Linie zeigt die aktuelle Uhrzeit.",
    "Umschalten zwischen Woche und Tag. Am Handy startet die Tagesansicht, die Wahl wird gemerkt.",
    "Neue Stundenplan-Leiste: wann zuletzt aktualisiert wurde, „Aktualisieren“ zum sofortigen Neuladen, „Ändern“ und „Entfernen“, um einen anderen Stundenplan zu holen.",
    "In eine freie Stelle tippen legt dort einen Termin an. Ein Tipp auf eine Vorlesung zeigt Zeit, Raum und Wiederholung und führt zur Fach-App."] },
  { v: "4.27.1", d: "2026-10-21", t: "FH-Stundenplan: 6 Semester", items: [
    "Bei „FH JOANNEUM“ gibt es jetzt nur noch die Semester 1 bis 6, so viele hat das Studium."] },
  { v: "4.27.0", d: "2026-10-21", t: "FH-Stundenplan direkt auswählen", items: [
    "Unter Kalender → Stundenplan holen gibt es jetzt den Bereich „FH JOANNEUM“: Studiengang (z. B. IMA), Fachsemester und auf Wunsch deine Gruppe wählen, dann „Stundenplan abonnieren“. StudyOS baut den Abo-Link der FH-Stundenplan-Suche selbst, du musst nichts mehr kopieren.",
    "Wie in der FH-Suche gehen auch weitere Suchbegriffe wie titel:, referent: oder ein Minus zum Ausschließen. Deine Auswahl bleibt gespeichert und lässt sich jederzeit ändern."] },
  { v: "4.26.1", d: "2026-10-21", t: "Zurücksetzen ohne Sprung", items: [
    "Nach dem Zurücksetzen eines Fachs oder des Git-Labors bleiben die Einstellungen an derselben Stelle, statt nach oben zu springen."] },
  { v: "4.26.0", d: "2026-10-21", t: "Neue Einstellungen, klare Fach-Apps", items: [
    "Die Einstellungen sind neu geordnet: Bereiche mit eigener Navigation, ein Suchfeld (Taste /) und oben dein Profil mit Version, Sync, PIN und Installation auf einen Blick.",
    "Neu unter Darstellung: Farbschema Hell, Dunkel oder wie das System, Schriftgröße, weniger Bewegung und die Farbe der App. Unter Start wählst du, welche Seite beim Öffnen kommt, auch „Wo ich aufgehört habe“.",
    "Neu unter Speicher & Daten: wie viel Platz StudyOS belegt, Daten dauerhaft sichern, nach Updates suchen und die App frisch laden.",
    "Fach-Apps haben oben eine farbige Leiste mit „Alle Fächer“ und einen Farbrand, die Übersicht zeigt die Fächer als neutrale Kacheln. So verwechselt man Übersicht und Fach nicht mehr.",
    "Kein blinkender Schreibcursor mehr, wenn man normalen Text anklickt; Knöpfe und Menüs lassen sich nicht mehr versehentlich markieren."] },
  { v: "4.25.0", d: "2026-10-21", t: "PIN seltener eingeben", items: [
    "Unter Einstellungen → Sperre wählst du, nach welcher Zeit ohne Nutzung StudyOS wieder nach dem PIN fragt: sofort, nach 5 oder 15 Minuten, 1 oder 4 Stunden oder einem Tag.",
    "Das gilt jetzt auch nach einem Neustart der App: Öffnest du sie innerhalb dieser Zeit wieder, bleibt sie entsperrt. „Jetzt sperren“ sperrt sofort, egal was eingestellt ist."] },
  { v: "4.24.0", d: "2026-10-21", t: "Stundenplan-Link der FH direkt laden", items: [
    "Erlaubt ein Kalender-Server keinen Abruf aus dem Browser (wie der FH-Stundenplan), lädt StudyOS den Link jetzt über den eigenen Kalender-Dienst. Den Abo-Link einfach einfügen, ohne Datei herunterzuladen.",
    "Die Anleitung erklärt Schritt für Schritt, wo du den Abo-Link in der Stundenplan-Suche der FH JOANNEUM findest."] },
  { v: "4.23.2", d: "2026-10-21", t: "Stundenplan alle 30 Minuten aktuell", items: [
    "Ein abonnierter Kalender-Link wird jetzt alle 30 Minuten neu geladen statt einmal am Tag, auch wenn die App länger offen bleibt. Änderungen erscheinen direkt im Kalender und auf der Startseite."] },
  { v: "4.23.1", d: "2026-10-21", t: "Klarere Anleitung zum Stundenplan", items: [
    "„Stundenplan holen“ erklärt jetzt, was eine .ics-Datei ist und wo du sie bekommst: im Stundenplan-System der FH, nicht in Studo, da Studo Kalender nur importieren kann."] },
  { v: "4.23.0", d: "2026-10-21", t: "Schönere Fächer-Kacheln", items: [
    "„Deine Fächer“ auf der Startseite zeigt jedes Fach als eigene Kachel in seiner Farbe, mit Symbol, Fachkürzel und Fortschrittsring.",
    "Jede Kachel nennt die nächste Lektion und zeigt deinen Wissensstand als Balken."] },
  { v: "4.22.0", d: "2026-10-20", t: "Gemeinsam nur mit Konto, Freunde sofort", items: [
    "Für Freunde, Chats und Gruppen erstellst du jetzt ein Konto mit E-Mail und Passwort oder meldest dich an. So bist du in der App, im Browser und auf jedem Gerät dieselbe Person.",
    "Bisherige Gastkonten werden einmal mit E-Mail und Passwort gesichert, Freunde und Gruppen bleiben dabei erhalten.",
    "Wer deinen Freundescode benutzt, ist sofort mit dir befreundet und erscheint direkt in der Freundesliste.",
    "Die Freundesliste aktualisiert sich live und zeigt offene Anfragen deutlich an."] },
  { v: "4.21.0", d: "2026-10-20", t: "Offene und private Gruppen mit Tags", items: [
    "Gruppen gibt es jetzt für alles: fürs Lernen in einem Fach, mit Freunden oder für ein Projekt. Ein Fach ist optional.",
    "Beim Gründen wählst du, ob die Gruppe privat ist (nur mit Einladung) oder offen (alle können sie finden und beitreten), und vergibst Tags wie #Prüfung, #Freunde oder eigene.",
    "Neu unter Gemeinsam: „Gruppen entdecken“ mit Suche, Fach-Filter und Tags. Offenen Gruppen trittst du mit einem Tipp bei.",
    "Wer eine Gruppe gegründet hat, kann Name, Sichtbarkeit, Tags und Beschreibung später ändern."] },
  { v: "4.20.0", d: "2026-10-20", t: "Richtige Konten und QR-Scanner", items: [
    "Gemeinsam: Dein Gastkonto lässt sich mit E-Mail und Passwort sichern. Damit meldest du dich in der App, im Browser und auf jedem anderen Gerät als dieselbe Person an, Freunde und Gruppen bleiben erhalten.",
    "Neuer QR-Scanner direkt in der App (Gemeinsam → QR scannen), damit Einladungen nicht im Browser landen.",
    "Auf Android öffnen Einladungslinks von der normalen Kamera direkt die installierte App, wenn sie installiert ist, sonst den Browser.",
    "Landet ein Einladungslink doch im Browser, zeigt StudyOS den Code zum Abtippen in der App an."] },
  { v: "4.19.0", d: "2026-10-19", t: "Bilder und Dateien im Chat", items: [
    "In allen Chats lassen sich über 📎 Bilder, GIFs und Dateien bis 5 MB senden, auch per Einfügen oder Hineinziehen. Fotos werden vorher automatisch verkleinert.",
    "Anhänge sind 24 Stunden abrufbar und werden danach gelöscht.",
    "Der offene Live-Chat pro Fach zeigt nur die letzten 24 Stunden. Lerngruppen und Direktchats bleiben erhalten."] },
  { v: "4.18.1", d: "2026-10-19", t: "Leerer Kalender zum Start", items: [
    "Die vorab eingetragenen Prüfungen, Abgaben und Termine sind entfernt. Kalender und Startseite zeigen nur noch deinen Stundenplan und Termine, die du selbst anlegst.",
    "Gemeinsam: Fehlermeldungen beim Verbinden zeigen jetzt den genauen Grund von Supabase an."] },
  { v: "4.17.0", d: "2026-10-19", t: "Neues Design in FH-Grün", items: [
    "StudyOS trägt jetzt das Grün der Wirtschaftsinformatik an der FH JOANNEUM, mit Facetten-Muster auf Startseite und Willkommensbildschirm.",
    "Neues App-Symbol in Grün. Es erneuert sich auf Handy und Laptop von selbst, sobald die neue Version geladen ist.",
    "Die frühere Farbe Petrol und weitere Farben lassen sich weiterhin unter Einstellungen → Profil wählen."] },
  { v: "4.16.0", d: "2026-10-19", t: "Gemeinsam lernen: Freunde, Chats und Lerngruppen", items: [
    "Neuer Bereich „Gemeinsam“: Freunde per QR-Code oder Freundescode hinzufügen und privat schreiben.",
    "Lerngruppen pro Fach gründen, per Code oder QR-Code einladen und gemeinsam an Fragen grübeln.",
    "Jedes Fach hat einen offenen Live-Chat für alle, die StudyOS nutzen (im Fach-Menü unter „Live-Chat & Gruppen“).",
    "Der Online-Modus ist freiwillig. Sichtbar sind nur Name und Avatar, alles andere funktioniert weiter ohne Internet."] },
  { v: "4.15.0", d: "2026-10-19", t: "Rechner, Animationen und mehr Übung in allen Fächern", items: [
    "Neue Rechner mit Live-Graph: Werte eintippen oder Regler ziehen, Ergebnis und Rechenweg erscheinen sofort, beim Darüberfahren zeigt der Graph die Werte an jeder Stelle.",
    "In allen Fächern mehr durchgerechnete Beispiele, neue Animationen und zusätzliche Übungsfragen zu jedem Thema.",
    "Neues Logo, sanftes Einblenden beim Scrollen, Lesefortschritt in Lektionen und Skript, schönere Fach-Übersicht.",
    "Profil: Avatar, Farbe der App und ein Tagesziel in Minuten, das auf der Startseite angezeigt wird.",
    "Neue Seite „Feedback“: Feedback, Vorschläge, Fehler und Bewertungen direkt per E-Mail an den Entwickler.",
    "Handy: Die Seite verrutscht nicht mehr seitlich, breite Tabellen lassen sich innerhalb ihrer Box wischen."] },
  { v: "4.14.0", d: "2026-10-19", t: "Neue Startseite und Kalender mit Stundenplan", items: [
    "Neue Startseite „Heute“: Begrüßung, deine nächste Lektion, was heute an der FH ansteht und alle Fächer mit Fortschritt auf einen Blick.",
    "Neuer Kalender als Wochenansicht. Den Stundenplan holst du dir als iCal-Link oder .ics-Datei, zum Beispiel aus Studo oder dem FH-System.",
    "„Aufgaben & Lernplan“ und die Aufforderungen, Prüfungstermine einzutragen, sind entfernt.",
    "Sanfte Animationen und mehr Feinschliff in der ganzen App, auch im Willkommensbildschirm."] },
  { v: "4.13.0", d: "2026-10-19", t: "Freundlicher Start und Sprache am Handy", items: [
    "Neuer Willkommensbildschirm: erklärt in drei Schritten, wie StudyOS funktioniert, und fragt nur nach Name und Semester.",
    "Die Startseite „Heute“ zeigt zuerst einen klaren nächsten Schritt. Woche, Termine und alle Fächer sind eingeklappt.",
    "Die Spracheinstellung funktioniert jetzt auch am Handy: Ohne eingebauten Übersetzer im Browser übersetzt StudyOS online mit Google Übersetzer."] },
  { v: "4.12.0", d: "2026-10-19", t: "Sprache, besserer Sync, aufgeräumt", items: [
    "Neue Einstellung „Sprache“: Die ganze App lässt sich in über 20 Sprachen anzeigen. Übersetzt wird direkt auf dem Gerät mit dem Übersetzer des Browsers.",
    "Sync zwischen Handy und Laptop führt jetzt den Fortschritt beider Geräte zusammen, statt einen Stand zu überschreiben.",
    "Weiteres Gerät per QR-Code verbinden, ohne Token abzutippen.",
    "Die Bereiche Pokémon-Sammlung und Stricken & Häkeln sind entfernt, StudyOS konzentriert sich aufs Studium."] },
  { v: "4.11.0", d: "2026-10-19", t: "Versionsverlauf", items: [
    "Neue Seite „Neuigkeiten“: zeigt, was in welcher Version dazugekommen ist.",
    "Nach einem Update weist die App einmal auf die Neuerungen hin."] },
  { v: "4.10.0", d: "2026-10-18", t: "Mathematik 2: eigene Maple-Übungen", items: [
    "5 neue Arbeitsblätter im Maple-Labor mit 60 Aufgaben aus den eigenen Maple-Dateien: Extremwerte und Lagrange, Interpolation und Fit, Integrale, Matrizen, Markov-Ketten.",
    "5 neue Aufgaben in „Prüfung üben“ nach den eigenen Tests.",
    "Maple-Engine kann jetzt assign/unassign, solve mit Parametern, Splines mit Endpunkten und symbolische Inversen."] },
  { v: "4.9.0", d: "2026-10-18", t: "Neues Fach Mathematik 2 und Semesterwahl", items: [
    "Mathematik 2 (Semester 2) mit 5 Kapiteln: Differentialrechnung, Numerik, Integralrechnung, Computergrafik, Markov-Ketten.",
    "Maple-Labor: Maple-Befehle direkt im Browser ausführen, mit Plots und Matrizen.",
    "Prüfungssimulation mit zufällig erzeugten Aufgaben, dazu die Altklausuren mit Lösungen.",
    "Semesterwahl: Fächer sind nach Semester 1, 2 und 3 sortiert."] },
  { v: "4.8.0", d: "2026-10-14", t: "Bilder und Animationen", items: [
    "Lektionen können interaktive Grafiken und Schritt-Animationen enthalten.",
    "24 Grafiken für IT-Infrastruktur V1–V3."] },
  { v: "4.7.0", d: "2026-10-14", t: "Jedes Fach als eigene App", items: [
    "Jedes Fach öffnet sich mit eigenem Design und eigenem Menü.",
    "IT-Infrastruktur: Mehrfachauswahl-Fragen und Quick-Test-Modus."] },
  { v: "4.6.0", d: "2026-10-14", t: "IT-Infrastruktur V2 und V3", items: [
    "Kapitel V2 und V3 neu, V1 um Vorlesungsnotizen ergänzt, viele neue Übungsfragen."] },
  { v: "4.5.0", d: "2026-10-07", t: "Kotlin-Labor", items: [
    "Kotlin-Labor zum Üben direkt in der App.",
    "Neue Kapitel für Mobile App Development.",
    "Anleitung überarbeitet."] },
  { v: "4.4.0", d: "2026-10-05", t: "Vertiefung für alle Fächer", items: [
    "Zu jedem Thema Vertiefungen, Alltagsbeispiele und aufklappbare Tipps, in allen 11 Fächern."] },
  { v: "4.2.0", d: "2026-10-02", t: "Skript-Ansicht", items: [
    "Jedes Fach hat eine Skript-Ansicht zum Durchlesen.",
    "Organisatorisches aus dem Syllabus ist kein Lernstoff mehr."] },
  { v: "4.1.0", d: "2026-10-02", t: "Prüfung üben", items: [
    "Prüfungsvorbereitung aus Altprüfungen für alle Fächer.",
    "Neues Fach SUNW2."] },
  { v: "4.0.0", d: "2026-10-01", t: "Semester 3 und neues Lernsystem", items: [
    "6 neue Fächer für Semester 3.",
    "Ruhiges Lernsystem mit Wiederholung im richtigen Abstand statt Punkten.",
    "Neu gestaltete Oberfläche."] },
  { v: "3.0.0", d: "2026-09-27", t: "Profile", items: [
    "Mehrere Profile auf einem Gerät, jeweils mit eigenem Inhalt."] },
  { v: "2.2.0", d: "2026-09-27", t: "Zurücksetzen und Git-Labor", items: [
    "Fächer und Lektionen lassen sich zurücksetzen, um neu zu lernen.",
    "Git-Labor mit eigener Übungsumgebung pro Aufgabe."] },
  { v: "2.0.0", d: "2026-09-27", t: "Erste Version", items: [
    "StudyOS als installierbare App für Handy und Laptop, funktioniert offline.",
    "Lektionen, Quiz, Karteikarten, Kalender und Lernplan."] }
];
App.VERSION = LOG[0].v;

/* Allgemeine Fassung für Gäste und normale User (ohne FH-Konto): nichts über Fächer, Lernstoff oder Prüfungen.
   Bei jedem Update, das auch für sie etwas bringt, hier einen Eintrag ergänzen: Version -> [Titel, [Punkte]].
   Versionen ohne Eintrag sehen sie nicht; der Update-Hinweis sagt dann nur „StudyOS wurde aktualisiert“. */
const PUB = {
  "4.64.0": ["FH-Bestätigung einfacher", ["Studierende und Lehrende der FH JOANNEUM bestätigen ihre Adresse nur noch mit dem Code aus der E-Mail."]],
  "4.63.5": ["FH-Bestätigung klarer", ["Fehler beim Bestätigen der FH-Adresse stehen jetzt direkt im Fenster.", "Meldungen sind auch über offenen Fenstern gut lesbar."]],
  "4.63.2": ["Neue Startseite und getrennte Profile", ["„Heute“ zeigt deine Termine, die nächste Verbindung und den Global-Chat auf einen Blick.", "Als Gast startest du mit einem eigenen, leeren Profil. Die Daten eines Kontos siehst du erst nach der Anmeldung."]],
  "4.63.1": ["Neuigkeiten für alle", ["Hier siehst du ab jetzt, was in StudyOS für dich neu ist."]],
  "4.63.0": ["Neuer Startbildschirm", ["Beim ersten Öffnen meldest du dich an, erstellst ein Konto oder machst als Gast weiter.", "Unten im Menü meldest du dich direkt an oder ab.", "Mit Konto bekommst du den Global-Chat, Freunde, Direktchats und Gruppen."]],
  "4.61.1": ["Unterwegs: dein Standort auf der Karte", ["Auf der Karte siehst du als blauen Punkt, wo du gerade bist. In „Ich fahre mit“ bleibt die Karte bei dir."]],
  "4.61.0": ["Unterwegs von Tür zu Tür", ["Wohnort, Ziel und jede Suche dürfen eine genaue Adresse sein. StudyOS rechnet den ganzen Weg mit Fußwegen.", "„Ab meinem Standort“ startet die Verbindung dort, wo du gerade stehst.", "Neue Ansicht mit Zeitleiste, Fahrtverlauf, Steig und Umstiegen, dazu ein einstellbares Gehtempo."]],
  "4.50.0": ["Unterwegs: Suche nach Tag und Uhrzeit", ["Verbindungen für jeden Tag und jede Uhrzeit suchen, mit klareren Ansichten."]],
  "4.49.0": ["Ein Global-Chat für alle", ["Ein offener Chat für alle mit Konto. Nachrichten verschwinden nach 24 Stunden."]],
  "4.45.0": ["Unterwegs: nächster Bus, Bim und Zug", ["Neue Seite Unterwegs mit den nächsten Verbindungen zwischen Wohnort und Ziel, auch auf „Heute“."]],
  "4.39.0": ["Kalender auf jedem Gerät", ["Mit Konto ist dein Kalender auf allen Geräten gleich. Termine lassen sich zu Google, Apple oder Outlook exportieren."]],
  "4.28.0": ["Neuer Kalender", ["Wochen- und Monatsansicht mit Stundenplan-Import als .ics-Datei oder Link."]]
};
const fhView = () => !App.tier || App.tier() === "fh";
const entries = () => fhView() ? LOG : LOG.filter(e => PUB[e.v]).map(e => ({ v: e.v, d: e.d, t: PUB[e.v][0], items: PUB[e.v][1] }));

const date = d => new Date(d + "T12:00:00").toLocaleDateString("de-AT", { day: "numeric", month: "long", year: "numeric" });

PAGES.news = el => {
  el.innerHTML = `<div class="page"><div><h1>Neuigkeiten</h1><p class="muted">Was in welcher Version von StudyOS dazugekommen ist. Aktuell: Version ${esc(App.VERSION)}.</p></div>
    <div class="cl">${entries().map((e, i) => `<div class="card cl-e${i ? "" : " cl-new"}">
      <div class="cl-h"><span class="cl-v">v${esc(e.v)}</span><b>${esc(e.t)}</b><small class="cl-d">${date(e.d)}</small></div>
      <ul>${e.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div></div>`;
  const s = App.S(); if (s.settings && s.settings.seenVer !== App.VERSION) { s.settings.seenVer = App.VERSION; App.save(); }
};

/* Nach einem Update einmal auf die Neuerungen hinweisen */
App.afterBoot.push(() => setTimeout(() => {
  const s = App.S(); if (!s.settings) return;
  if (!s.settings.seenVer) { s.settings.seenVer = App.VERSION; App.save(); return; }
  if (s.settings.seenVer === App.VERSION) return;
  const pub = !fhView() && !PUB[App.VERSION]; /* ohne FH-Konto und ohne allgemeinen Eintrag: nur „aktualisiert“ */
  const box = document.querySelector("#toasts"); if (!box) return;
  const t = document.createElement("div"); t.className = "toast ach";
  t.innerHTML = `<div class="ti">✦</div><div><div class="eyebrow">Neu in Version ${esc(App.VERSION)}</div><div>${pub ? "StudyOS wurde aktualisiert." : esc(entries()[0].t)}</div></div>${pub ? "" : `<button class="btn sm pri">Ansehen</button>`}`;
  const tb = t.querySelector("button"); if (tb) tb.onclick = () => { t.remove(); App.go("news"); };
  box.appendChild(t); setTimeout(() => t.remove(), 12000);
  s.settings.seenVer = App.VERSION; App.save();
}, 1800));
})();
