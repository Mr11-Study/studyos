/* ITINF-GL · Quick-Test-Fragen V6 (Vorlesung 27.11.2026, Nachmittag: Routing, Backup & Restore)
   Mehrfachauswahl, 5 Antworten, 1 bis 5 richtig. Nur Inhalte aus dem gesprochenen Skript.
   Infrastructure as Code kommt erst in der nächsten Einheit und wird hier nicht abgefragt.
   Helfer M kommt aus mc-v1.js (window.ITINF_M). */
(function () {
const M = window.ITINF_M, X = window.STUDYOS_EXT = window.STUDYOS_EXT || {}; if (!M) return;
const questions = [
/* ---- Wiederholung ---- */
M("itn6-1", "vo6-review", "Welche Befehle bzw. Aktionen deallozieren eine VM?", [
  ["Der Button Stop im Portal", true],
  ["az vm deallocate", true],
  ["az vm stop", false, "Stoppt nur, die VM bleibt zugewiesen."],
  ["Herunterfahren im Betriebssystem", false],
  ["Ein Neustart über das Portal", false]
], ""),
M("itn6-2", "vo6-review", "Wie kommunizieren Subnetze und VNets standardmäßig?", [
  ["Innerhalb eines VNets können alle Subnetze miteinander kommunizieren.", true],
  ["Zwischen zwei VNets gibt es standardmäßig keine Verbindung.", true],
  ["VNets verbindet man per Peering oder VPN-Gateway.", true],
  ["Subnetze im selben VNet brauchen ein Peering.", false],
  ["Alle VNets einer Subscription sind automatisch verbunden.", false]
], ""),
M("itn6-3", "vo6-review", "Was passiert am Ende einer Live-Migration?", [
  ["Die VM wird kurz angehalten, der Rest und der Gerätezustand werden übertragen.", true],
  ["Die alte Instanz wird beendet.", true],
  ["Die Unterbrechung liegt im Bereich von Millisekunden bis wenigen Sekunden.", true],
  ["Die VM bootet auf dem neuen Host neu.", false],
  ["Alle Disks werden kopiert.", false]
], ""),
/* ---- Routing ---- */
M("itn6-4", "vo6-route", "Woraus besteht eine Route?", [
  ["Aus einem Adresspräfix (Ziel)", true],
  ["Aus einem Next Hop", true],
  ["Aus einer Priorität zwischen 100 und 4096", false, "Das ist bei NSG-Regeln so."],
  ["Aus einem Port", false],
  ["Aus einer Allow/Deny-Aktion", false]
], ""),
M("itn6-5", "vo6-route", "Welche Next-Hop-Typen gibt es in Azure?", [
  ["Virtual network und VNet peering", true],
  ["Virtual network gateway", true],
  ["Internet", true],
  ["Virtual appliance", true],
  ["None – der Traffic wird verworfen", true]
], "Alle fünf stimmen."),
M("itn6-6", "vo6-route", "Ziel 10.10.1.20. Es gibt 10.10.0.0/16 (Virtual network), 10.10.1.0/24 (Virtual appliance, UDR), 0.0.0.0/0 (Internet) und 10.0.0.0/8 (None). Welche Aussagen stimmen?", [
  ["Alle vier Routen passen auf das Ziel.", true],
  ["Es gewinnt 10.10.1.0/24 → Virtual appliance.", true],
  ["Entscheidend ist der Longest Prefix Match.", true],
  ["Es gewinnt 0.0.0.0/0, weil sie als erste in der Liste steht.", false],
  ["Es gewinnt 10.0.0.0/8, weil None immer Vorrang hat.", false]
], ""),
M("itn6-7", "vo6-route", "Für 10.10.0.0/16 gibt es eine System Route und eine UDR. Was gilt?", [
  ["Die UDR gewinnt.", true],
  ["Die System Route wird Invalid.", true],
  ["Bei gleichem Präfix gilt: UDR → BGP → System Route.", true],
  ["Die System Route gewinnt, weil sie älter ist.", false],
  ["Beide werden abwechselnd genutzt.", false]
], ""),
M("itn6-8", "vo6-route", "Was unterscheidet die Routenauswahl von Firewall-Regeln?", [
  ["Es wird nicht die erste passende Route genommen.", true],
  ["Alle Routen werden geprüft, die spezifischste gewinnt.", true],
  ["Routen werden wie Firewall-Regeln nach First Match ausgewertet.", false],
  ["Die Route mit der kleinsten Prioritätszahl gewinnt.", false],
  ["Die zuletzt angelegte Route gewinnt.", false]
], ""),
M("itn6-9", "vo6-route", "Wie richtet man User-Defined Routes ein?", [
  ["Eine Route Table als Ressource anlegen.", true],
  ["Routen mit Adresspräfix und Next Hop definieren.", true],
  ["Eine Route Table gilt automatisch für alle Subnetze aller VNets.", false, "Man ordnet sie Subnetzen zu."],
  ["Die Zuordnung erfolgt pro VNet.", false, "Pro Subnetz."],
  ["Die Route Table wird an der VM-Disk hinterlegt.", false]
], ""),
M("itn6-10", "vo6-route", "Ziel 10.20.0.7 aus einem VNet 10.10.0.0/16 ohne Peering und ohne UDR. Was passiert?", [
  ["Der Traffic wird verworfen.", true],
  ["Er geht ins Internet, weil 0.0.0.0/0 passt.", false, "10.0.0.0/8 ist spezifischer."],
  ["Er geht ins eigene VNet.", false],
  ["Er geht über das VPN Gateway.", false],
  ["Er geht über eine Virtual Appliance.", false]
], "10.0.0.0/8 mit Next Hop None ist spezifischer als 0.0.0.0/0."),
M("itn6-11", "vo6-route", "Wofür setzt man User-Defined Routes laut Vortrag ein?", [
  ["Um Traffic zwischen Frontend und Backend über eine Virtual Appliance zu leiten.", true],
  ["Um zu sehen oder zu filtern, was zwischen Subnetzen passiert.", true],
  ["Um ein Backend vom Internet abzuschotten.", true],
  ["Um die Größe einer VM zu ändern.", false],
  ["Um DNS-Namen aufzulösen.", false]
], ""),
/* ---- Hub & Spoke ---- */
M("itn6-12", "vo6-hub", "Was ist Hub-and-Spoke?", [
  ["Der Hub ist das zentrale VNet, in dem der Traffic zusammenläuft.", true],
  ["Im Hub wird der Traffic meist durch eine Firewall gefiltert.", true],
  ["Die Spokes sind per Peering angebundene VNets für einzelne Workloads.", true],
  ["Der Name kommt vom Rad: Nabe und Speichen.", true],
  ["Alle Spokes sind automatisch transitiv miteinander verbunden.", false]
], ""),
M("itn6-13", "vo6-hub", "Was unterscheidet Service Endpoint und Private Endpoint?", [
  ["Beim Service Endpoint wird ein Subnetz für einen Azure-Dienst freigeschaltet.", true],
  ["Beim Service Endpoint bleibt der Traffic im Azure-Backbone.", true],
  ["Beim Private Endpoint bekommt der Dienst eine private IP im eigenen VNet.", true],
  ["Der Private Endpoint heißt auch Private Link.", true],
  ["Beim Service Endpoint kann der Dienst den Zugriff auf dieses Subnetz beschränken.", true]
], ""),
M("itn6-14", "vo6-hub", "Was gilt im Beispiel von Microsoft Learn?", [
  ["Aller ausgehende Traffic aus Subnetz 1 läuft über die Virtual Appliance – außer zu Azure Storage.", true],
  ["Traffic zwischen Subnetzen desselben VNets wird nicht inspiziert.", true],
  ["Traffic aus einem bestimmten Subnetz in ein anderes VNet wird verworfen (Next Hop None).", true],
  ["In Subnetz 2 bleibt alles auf Default.", true],
  ["Auch der Storage-Traffic muss zwingend über die Appliance.", false]
], ""),
M("itn6-15", "vo6-hub", "Routing und NSG: Wer macht was?", [
  ["Routing bestimmt, wohin der Traffic geht.", true],
  ["Die NSG bestimmt, ob der Traffic erlaubt ist.", true],
  ["Stimmt die Route, ist der Traffic automatisch auch erlaubt.", false, "Ob er erlaubt ist, entscheidet die NSG."],
  ["Die NSG bestimmt den Next Hop.", false],
  ["Routing entscheidet über Allow oder Deny.", false]
], ""),
/* ---- Anforderungen: RPO, RTO, Retention ---- */
M("itn6-16", "vo6-req", "Ransomware verschlüsselt am Freitag um 2:00 den Fileserver, bemerkt wird es am Sonntag. Der Server wird in Echtzeit repliziert. Was gilt?", [
  ["Die Replik ist ebenfalls verschlüsselt.", true],
  ["Man braucht ein Backup mit einem Stand vor der Infektion.", true],
  ["Zur Sicherheit geht man oft auf Donnerstag zurück.", true],
  ["Solche Angriffe passieren gern am Wochenende, weil niemand hinschaut.", true],
  ["Die Replik rettet die Daten, weil sie in einem anderen Rechenzentrum liegt.", false]
], ""),
M("itn6-17", "vo6-req", "Was ist das RPO?", [
  ["Die Zeit zwischen dem letzten guten Backup und dem Vorfall – das ist verloren.", true],
  ["Es bestimmt die Backup-Frequenz.", true],
  ["Es wird vom Business festgelegt, nicht von der IT.", true],
  ["Die Zeit vom Vorfall, bis der Service wieder läuft.", false, "Das ist das RTO."],
  ["Je kleiner das RPO, desto billiger.", false]
], ""),
M("itn6-18", "vo6-req", "Welche RPO-Beispiele wurden genannt?", [
  ["Zahlungssystem: 5 Minuten", true],
  ["CRM: 1 Stunde", true],
  ["Fileserver: 0 Sekunden", false, "Etwa ein Arbeitstag."],
  ["Zahlungssystem: 1 Woche", false],
  ["Fileserver: 5 Minuten", false]
], ""),
M("itn6-19", "vo6-req", "Wovon hängt das RTO ab?", [
  ["Von der Entfernung zwischen Backup und Service", true],
  ["Von der Datenmenge und Bandbreite", true],
  ["Von langen Ketten inkrementeller Backups", true],
  ["Von Menschen und Prozessen – gibt es ein Runbook?", true],
  ["Von der Infrastruktur, die eventuell neu aufgebaut werden muss", true]
], "Alle fünf stimmen – das RTO ist die schwierigere Definition."),
M("itn6-20", "vo6-req", "Was ist das beste RPO mit Azure VM Backup?", [
  ["24 Stunden mit der Standard Policy", true],
  ["4 Stunden mit der Enhanced Policy", true],
  ["Für Minuten braucht es Replikation (z. B. Azure Site Recovery) oder Log-Backups.", true],
  ["5 Minuten mit der Standard Policy", false],
  ["1 Minute mit der Enhanced Policy", false]
], ""),
M("itn6-21", "vo6-req", "Welches Ereignis wurde als Beispiel für den Ausfall eines ganzen Rechenzentrums genannt?", [
  ["Der Brand im OVHcloud-Rechenzentrum SBG2 in Straßburg im März 2021", true],
  ["Ein Hochwasser in einem Azure-Rechenzentrum in Wien", false],
  ["Ein Erdbeben bei AWS in Frankfurt", false],
  ["Ein Stromausfall bei Google in Graz", false],
  ["Ein Brand bei Microsoft in Dublin 2025", false]
], ""),
M("itn6-22", "vo6-req", "Welche Retention gehört zum typischen Generationenprinzip (Grandfather-Father-Son) aus dem Vortrag?", [
  ["Täglich: 7 Tage", true],
  ["Wöchentlich: 1 Jahr", true],
  ["Monatlich: 60 Monate", true],
  ["Jährlich: 10 Jahre", true],
  ["So reicht eine Kette aus wenigen Backups trotzdem lückenlos weit zurück.", true]
], ""),
M("itn6-23", "vo6-req", "Welche Aussagen zu Meldepflichten stimmen?", [
  ["Das NISG 2026 (Umsetzung von NIS-2) ist seit 1. Oktober 2026 in Kraft.", true],
  ["Es betrifft rund 4.000 Unternehmen in Österreich.", true],
  ["Nach DSGVO muss eine Datenpanne in der Regel binnen 72 Stunden gemeldet werden.", true],
  ["Es gibt keine allgemeine Pflicht, Azure, AWS oder Google über einen Angriff zu informieren.", true],
  ["Das NISG gilt nur für Atomkraftwerke.", false]
], ""),
/* ---- Backup vs. Replikation ---- */
M("itn6-24", "vo6-repl", "Was unterscheidet Backup und Replikation?", [
  ["Backup: Point-in-Time mit Versionen, hilft gegen Löschen, Korruption und Ransomware.", true],
  ["Replikation: kontinuierlich, ohne Historie.", true],
  ["Replikation schützt vor Hardware-, Standort- und Regionsausfällen und erlaubt schnellen Failover.", true],
  ["Replikation hält online, Backup bringt zurück – man braucht beides.", true],
  ["Replikation ersetzt das Backup.", false]
], ""),
M("itn6-25", "vo6-repl", "Welche Backup-Art braucht für den Restore Full + alle folgenden Backups?", [
  ["Inkrementell", true],
  ["Differenziell", false, "Full + letztes Differenzielles."],
  ["Full", false],
  ["Snapshot", false],
  ["Replikation", false]
], "Bricht ein Glied der Kette, ist der Restore nicht mehr möglich."),
M("itn6-26", "vo6-repl", "Welche Aussagen zu Azure Backup und Recovery Points stimmen?", [
  ["Azure Backup arbeitet inkrementell: zuerst Full, dann geänderte Blöcke.", true],
  ["Jedes Backup erzeugt einen Recovery Point.", true],
  ["Pro geschützter Instanz sind bis zu 9.999 Recovery Points möglich.", true],
  ["Das reicht bei täglichen Backups für rund 27 Jahre.", true],
  ["Bei wöchentlichen Backups reicht das für rund 191 Jahre.", true]
], ""),
M("itn6-27", "vo6-repl", "Was bedeutet die 3-2-1-1-0-Regel?", [
  ["3 Kopien der Daten", true],
  ["2 unterschiedliche Speichertypen", true],
  ["1 Kopie an einem anderen Ort", true],
  ["1 Kopie unveränderbar (immutable) bzw. offline", true],
  ["0 Fehler beim Restore-Test", true]
], "„Ein Backup ist nur so gut wie sein letzter Restore.“"),
M("itn6-28", "vo6-repl", "Wie replizieren Storage Accounts?", [
  ["LRS und ZRS synchron innerhalb einer Region", true],
  ["GRS/GZRS asynchron in die gepaarte Region", true],
  ["Mit einer garantierten Verzögerung von 0 Sekunden", false, "Typisch unter 15 Minuten, garantiert ist nichts."],
  ["GRS synchron in die gepaarte Region", false],
  ["LRS asynchron über drei Regionen", false]
], ""),
/* ---- Azure Backup ---- */
M("itn6-29", "vo6-azbk", "Welche Konsistenzstufen unterscheidet Azure VM Backup?", [
  ["Applikationskonsistent (Standard, über VSS bzw. Skripte)", true],
  ["Dateisystemkonsistent (Fallback)", true],
  ["Absturzkonsistent (wie nach einem Stromausfall)", true],
  ["RAM-konsistent – der laufende Arbeitsspeicher wird eingefroren", false, "Die wiederhergestellte VM bootet neu."],
  ["Netzwerkkonsistent", false]
], ""),
M("itn6-30", "vo6-azbk", "Was ist der Recovery Services Vault?", [
  ["Der Tresor, in dem die Backups landen.", true],
  ["Eine eigene Sicherheitsgrenze – Admin-Rechte auf eine VM reichen nicht für die Backups.", true],
  ["Der Dienst, der die Backups orchestriert.", false, "Das ist Azure Backup."],
  ["Ein Storage Account, den man selbst verwaltet.", false],
  ["Ein Tool für Backups von AWS-Instanzen.", false]
], ""),
M("itn6-31", "vo6-azbk", "Was unterscheidet die Standard- und die Enhanced Policy?", [
  ["Standard: 1× täglich, RPO 24 h.", true],
  ["Enhanced: alle 4 bis 24 h, RPO 4 h.", true],
  ["Enhanced ist Pflicht für Trusted Launch VMs.", true],
  ["Von Standard kann man auf Enhanced migrieren, zurück nicht.", true],
  ["Von Enhanced kann man jederzeit auf Standard zurück.", false]
], ""),
M("itn6-32", "vo6-azbk", "Tägliches Backup ab Mittwoch, 1. Jänner; Daily 7 Tage, Weekly (Sonntag) 12 Wochen, Monthly (am 2.) 60 Monate, Yearly (8. Jänner) 10 Jahre. Wie viele Recovery Points gibt es am 9. Jänner nach dem Backup?", [
  ["8", true],
  ["7", false],
  ["9", false],
  ["10", false],
  ["11", false]
], "7 Daily (3.–9.), Weekly und Yearly liegen darin, dazu Monthly vom 2. → 8."),
M("itn6-33", "vo6-azbk", "Warum gehören wertvolle Daten nicht auf die OS-Disk?", [
  ["Sie gehören auf eine eigene Data Disk bzw. einen eigenen Dienst.", true],
  ["So wird die VM selbst austauschbar.", true],
  ["Weil die OS-Disk nicht gesichert werden kann.", false],
  ["Weil die OS-Disk eine Temp-Disk ist.", false],
  ["Weil OS-Disks nicht repliziert werden.", false]
], ""),
/* ---- Schutz ---- */
M("itn6-34", "vo6-prot", "Was gilt für den MARS-Agent?", [
  ["Er läuft unter Windows und wird am Vault registriert.", true],
  ["Er sichert Dateien, Ordner, Volumes und System State.", true],
  ["Bis zu 3× pro Tag.", true],
  ["Er braucht keinen Zusatzserver.", true],
  ["Er koordiniert die Snapshots bei Azure-VM-Backups.", false, "Das macht die Backup-Extension."]
], ""),
M("itn6-35", "vo6-prot", "Was machen Angreifer laut Vortrag zuerst – und was schützt davor?", [
  ["Sie löschen zuerst die Backups.", true],
  ["Enhanced Soft Delete hält gelöschte Backups 14 bis 180 Tage (14 gratis).", true],
  ["Ein Immutable Vault verhindert Löschung und kürzere Retention.", true],
  ["Multi-User Authorization verlangt eine zweite Person über einen Resource Guard.", true],
  ["Ein Locked Immutable Vault lässt sich jederzeit wieder entsperren.", false, "Locked ist irreversibel – nie im Lab."]
], ""),
M("itn6-36", "vo6-prot", "Was leistet Azure Site Recovery (ASR)?", [
  ["Es repliziert ganze VMs kontinuierlich in eine andere Region.", true],
  ["Mit Recovery Plans und Test-Failover lässt sich der Ernstfall üben.", true],
  ["Compute zahlt man erst beim Failover.", true],
  ["Es muss nicht zwingend die Paired Region sein.", true],
  ["Es ersetzt das Backup, weil es eine Historie aller Stände hat.", false]
], "")
];
(X.itinf = X.itinf || []).push({ id: "itinf-mc-vo6", questions });
})();
