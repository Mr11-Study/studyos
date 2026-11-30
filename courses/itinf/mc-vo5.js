/* ITINF-GL · Quick-Test-Fragen V5 (Vorlesung 27.11.2026, Vormittag: Virtual Machines & Virtual Networks)
   Mehrfachauswahl, 5 Antworten, 1 bis 5 richtig. Nur Inhalte aus dem gesprochenen Skript.
   Helfer M kommt aus mc-v1.js (window.ITINF_M). */
(function () {
const M = window.ITINF_M, X = window.STUDYOS_EXT = window.STUDYOS_EXT || {}; if (!M) return;
const questions = [
/* ---- Datendisk einbinden ---- */
M("itn5-1", "vo5-disk", "Nach dem Anhängen einer Datendisk an eine Linux-VM ist sie im Dateisystem nicht nutzbar. Was war in der Übung die Ursache?", [
  ["Die Disk war nie partitioniert und formatiert.", true],
  ["Das Zielverzeichnis war nie gemountet.", true],
  ["Das Dateisystem der Disk war kaputt.", false, "Es gab noch gar keines."],
  ["Azure hängt Datendisks grundsätzlich erst nach 24 Stunden an.", false],
  ["Die VM hatte keine Public IP.", false]
], "Partitionieren, formatieren, mounten – dann ist die Disk nutzbar."),
M("itn5-2", "vo5-disk", "In welcher Reihenfolge bindet man eine neue Datendisk unter Linux ein?", [
  ["lsblk → parted → partprobe → mkfs.xfs → mkdir → mount → df -h", true],
  ["mount → mkfs.xfs → parted → lsblk", false],
  ["mkdir → mount → parted → mkfs.xfs", false],
  ["df -h → mount → lsblk → partprobe", false],
  ["mkfs.xfs → lsblk → mount → parted", false]
], "Erst finden (lsblk), dann partitionieren, formatieren, Verzeichnis anlegen, mounten und prüfen."),
M("itn5-3", "vo5-disk", "Welche Tipps zum Einbinden einer Datendisk wurden gegeben?", [
  ["Die Befehle Schritt für Schritt ausführen, nicht den ganzen Block auf einmal kopieren.", true],
  ["Gerätenamen wie /dev/sdb sind nicht fix – /dev/sdb ist oft die Temp-Disk unter /mnt.", true],
  ["Einträge in /etc/fstab mit UUID und nofail, sonst bootet die VM ohne die Disk nicht sauber.", true],
  ["Wird die Disk abgehängt, bleibt das Verzeichnis bestehen, ist aber leer.", true],
  ["Hängt man die Disk an eine andere VM, sind die Daten dort wieder da.", true]
], ""),
/* ---- IaaS & Verantwortung ---- */
M("itn5-4", "vo5-iaas", "Wofür ist der Kunde bei einer Azure-VM (IaaS) verantwortlich?", [
  ["Für Betriebssystem und OS-Patches", true],
  ["Für Anwendung, Konfiguration und Backup", true],
  ["Für die Firewall innerhalb der VM", true],
  ["Für den Hypervisor", false],
  ["Für die physischen Server und das physische Netzwerk", false]
], "Bei IaaS ist der Kunde ab dem Betriebssystem aufwärts zuständig."),
M("itn5-5", "vo5-iaas", "Wofür steht RACI?", [
  ["Responsible, Accountable, Consulted, Informed", true],
  ["Recovery, Availability, Compliance, Integrity", false],
  ["Region, Availability Zone, Cluster, Instance", false],
  ["Read, Approve, Change, Inspect", false],
  ["Resource, Account, Container, Identity", false]
], "Die RACI-Matrix lässt sich für jedes Projekt nutzen."),
M("itn5-6", "vo5-iaas", "Hinter welchen Azure-Diensten stecken laut Vortrag ebenfalls VMs?", [
  ["App Service bzw. Functions (der Plan entspricht VM-Instanzen)", true],
  ["AKS-Node-Pools (Scale Sets)", true],
  ["Application Gateway", true],
  ["Verwaltete Datenbanken", true],
  ["Keiner – PaaS läuft ohne Server", false, "„Serverless“ heißt nur, dass man die Server nicht sieht."]
], ""),
M("itn5-7", "vo5-iaas", "Ein Lock liegt auf der Resource Group mit der Übungs-VM. Ein Skript soll danach alles löschen. Was gilt?", [
  ["Der Lock schützt die Resource Group und alle Ressourcen darin.", true],
  ["Die VM bleibt stehen und läuft weiter – sie kostet weiter Geld.", true],
  ["Den Lock besser gezielt auf die Ressource setzen, die man schützen will.", true],
  ["Der Lock schützt nur die Resource Group selbst, nicht die VM.", false],
  ["Locks gelten nur für Subscriptions.", false]
], ""),
M("itn5-8", "vo5-iaas", "Welche Aussagen zu den Kosten einer VM stimmen?", [
  ["Compute und Storage werden getrennt verrechnet.", true],
  ["Disk, Netzwerkkarte und Public IP sind eigene Ressourcen.", true],
  ["Die Disk ist im VM-Preis immer enthalten.", false],
  ["Eine Public IP ist Teil der VM und kann nicht getrennt verrechnet werden.", false],
  ["Netzwerkkarten kosten pro GB.", false]
], ""),
/* ---- Größen & Namen ---- */
M("itn5-9", "vo5-size", "Was bedeutet der Name Standard_D4ads_v6?", [
  ["D = Familie (General Purpose)", true],
  ["4 = Zahl der vCPUs", true],
  ["a = AMD-Prozessor", true],
  ["d = lokale Temp-Disk", true],
  ["s = Premium-Storage-fähig, v6 = Version", true]
], "Alle fünf stimmen."),
M("itn5-10", "vo5-size", "Welche RAM-Faktoren pro vCPU wurden für die Familien genannt?", [
  ["F-Familie: Faktor 2 (2 vCPUs mit 4 GiB)", true],
  ["D-Familie: Faktor 4 (2 vCPUs mit 8 GiB)", true],
  ["E-Familie: Faktor 4 (2 vCPUs mit 8 GiB)", false, "E hat Faktor 8 (2 vCPUs mit 16 GiB)."],
  ["F-Familie: Faktor 8", false],
  ["Alle Familien haben denselben Faktor.", false]
], ""),
M("itn5-11", "vo5-size", "Ein Team braucht „8 vCPUs mit 10 GB RAM“. Was gilt?", [
  ["Frei kombinieren geht nicht – man nimmt die nächstpassende Größe.", true],
  ["Man kann jede beliebige Kombination bestellen.", false],
  ["Azure baut die VM dafür eigens zusammen.", false],
  ["Man muss zwei VMs kombinieren.", false],
  ["Das geht nur mit einem Dedicated Host.", false]
], "Größen sind fertige Konfektionsgrößen wie T-Shirts."),
M("itn5-12", "vo5-size", "Welche Aussagen zu Buchstaben im VM-Namen stimmen?", [
  ["p steht für einen ARM-Prozessor.", true],
  ["Ohne a und ohne p ist es ein Intel-Prozessor.", true],
  ["m steht für Multi-Region.", false, "m = mehr Arbeitsspeicher (B2s 4 GiB, B2ms 8 GiB)."],
  ["p steht für Premium Storage.", false, "Das ist s."],
  ["d steht für Dedicated Host.", false, "d = lokale Temp-Disk."]
], ""),
M("itn5-13", "vo5-size", "Welche Aussagen zur Größe einer VM stimmen?", [
  ["Eine Größe heißt in Azure SKU.", true],
  ["Die Größe lässt sich ändern, das braucht aber einen Neustart.", true],
  ["Neuere Versionen (v2 bis v7) haben meist ein besseres Preis-Leistungs-Verhältnis.", true],
  ["Die Version bezeichnet die Hardware-Generation.", true],
  ["Die Größe lässt sich nie mehr ändern.", false]
], ""),
M("itn5-14", "vo5-size", "Was gilt für die Windows-Lizenz einer Azure-VM?", [
  ["Sie steckt im Stundenpreis der VM.", true],
  ["Bei einer deallozierten VM fallen keine Lizenzkosten an.", true],
  ["Azure Hybrid Benefit geht nur mit Lizenzen mit Software Assurance.", true],
  ["Windows ist in Azure immer gratis.", false],
  ["Die Lizenz wird pro Disk verrechnet.", false]
], ""),
M("itn5-15", "vo5-size", "Was unterscheidet Isolated Size und Dedicated Host?", [
  ["Bei einer Isolated Size ist die VM die einzige auf dem physischen Server, z. B. wegen Compliance.", true],
  ["Beim Dedicated Host mietet man den ganzen Server und zahlt pro Host.", true],
  ["Beim Dedicated Host kann man eigene Lizenzen mitbringen.", true],
  ["Bei einer Isolated Size teilt man den Server mit anderen Kunden.", false],
  ["Ein Dedicated Host wird pro VM verrechnet.", false]
], ""),
/* ---- Disks & Status ---- */
M("itn5-16", "vo5-state", "Eine Datei auf Laufwerk D: (Temporary Storage) einer Windows-VM ist nach Stoppen und Starten im Portal weg. Warum?", [
  ["Die Temp-Disk liegt direkt auf dem physischen Server.", true],
  ["Nach dem Deallocate landet die VM beim Start meist auf einem anderen Server.", true],
  ["Die Temp-Disk ist eine Managed Disk mit LRS.", false],
  ["Windows löscht Laufwerk D: bei jedem Login.", false],
  ["Azure hat die Datei als Virus erkannt.", false]
], "Auf der Temp-Disk keine Daten ablegen, die man behalten will – sie eignet sich z. B. für die Auslagerungsdatei."),
M("itn5-17", "vo5-state", "Eine VM wird im Betriebssystem heruntergefahren. Was gilt?", [
  ["Sie bleibt auf dem physischen Server alloziert.", true],
  ["Compute wird weiter verrechnet.", true],
  ["Damit spart man die Compute-Kosten.", false],
  ["Der Status ist Stopped (deallocated).", false],
  ["Die Temp-Disk wird sofort gelöscht.", false]
], ""),
M("itn5-18", "vo5-state", "Was kostet nach einem Deallocate weiter?", [
  ["OS- und Datendisks", true],
  ["Standard Public IPs", true],
  ["Snapshots und Backups", true],
  ["Bastion, NAT Gateway und VPN Gateway", true],
  ["Compute", false]
], ""),
M("itn5-19", "vo5-state", "Welche Aussagen zu Managed Disks stimmen?", [
  ["Sie werden dreifach repliziert, lokal (LRS) oder über drei Zonen (ZRS).", true],
  ["Fällt eine Kopie aus, schaltet Azure automatisch um.", true],
  ["Unmanaged Disks sind weiterhin die Standardwahl.", false, "Seit 31.03.2026 eingestellt."],
  ["Ultra Disk und Premium SSD v2 kann man als OS-Disk nehmen.", false],
  ["Für die Übungen braucht man Ultra Disks.", false, "Standard SSD reicht."]
], ""),
M("itn5-20", "vo5-state", "Welche Aussagen zur Temp-Disk stimmen?", [
  ["Nur Größen mit „d“ im Namen haben eine.", true],
  ["Viele aktuelle Größen wie D2s_v6 haben gar keine lokale Disk.", true],
  ["Sie wird beim Deallocate geleert.", true],
  ["Sie wird im Remote-Storage gespeichert.", false],
  ["Sie ist die OS-Disk.", false]
], ""),
M("itn5-21", "vo5-state", "Was gilt für den Auto-Shutdown einer VM?", [
  ["Er ist kostenlos.", true],
  ["Die VM wird dabei dealloziert.", true],
  ["Er startet die VM nicht automatisch wieder.", true],
  ["Er fährt die VM nur im OS herunter, Compute kostet weiter.", false],
  ["Er braucht Defender for Servers.", false]
], ""),
/* ---- Verbindung ---- */
M("itn5-22", "vo5-conn", "Was zeichnet Azure Bastion aus?", [
  ["Die Sitzung öffnet sich im Browser.", true],
  ["Die VM braucht keine Public IP.", true],
  ["Man braucht keinen lokalen RDP-Client.", true],
  ["Man meldet sich zuerst mit Entra ID am Portal an.", true],
  ["Der Zugang läuft über TLS auf Port 443.", true]
], "Deshalb ist Bastion deutlich sicherer als offenes RDP."),
M("itn5-23", "vo5-conn", "Welche Aussagen zur Developer-SKU von Bastion stimmen?", [
  ["Sie ist kostenlos.", true],
  ["Sie erlaubt nur eine Verbindung gleichzeitig.", true],
  ["Sie unterstützt kein Peering.", true],
  ["Sie braucht ein AzureBastionSubnet mit mindestens /26.", false, "Das brauchen Basic, Standard und Premium."],
  ["Mehrere Personen können gleichzeitig auf dieselbe VM.", false]
], ""),
M("itn5-24", "vo5-conn", "Was ist ein Jump Host?", [
  ["Ein einzelner, gehärteter Server mit Public IP.", true],
  ["Er ist nur von bestimmten Quellen erreichbar, z. B. nur über Port 22 von einer IP.", true],
  ["Er leitet zu Zielservern weiter, die nur private IPs haben.", true],
  ["Mit ssh -J gibt man ihn als Zwischenstation an.", true],
  ["Er gehört in ein eigenes Subnetz, z. B. JumpHostSubnet.", true]
], ""),
M("itn5-25", "vo5-conn", "Welcher Zugriffsweg gilt laut Vortrag als empfohlener Standard?", [
  ["Azure Bastion", true],
  ["Public IP mit NSG auf jeder VM", false, "Nur für schnelle Tests."],
  ["Telnet", false],
  ["RDP mit Benutzername und Passwort direkt aus dem Internet", false],
  ["FTP", false]
], ""),
M("itn5-26", "vo5-conn", "Was gilt für Just-in-Time-Zugriff (JIT)?", [
  ["Defender for Cloud öffnet die Ports in der NSG nur auf Anfrage.", true],
  ["Die Ports sind nur zeitlich begrenzt offen.", true],
  ["Dafür ist Defender for Servers Plan 2 nötig.", true],
  ["JIT ist immer kostenlos.", false],
  ["JIT ersetzt die NSG.", false]
], ""),
M("itn5-27", "vo5-conn", "Warum ist SSH mit Schlüssel über Bastion „unschön“ und was hilft?", [
  ["Man muss den Private Key im Portal hochladen.", true],
  ["Alternativ nimmt man ein Passwort.", true],
  ["Oder einen eigens erzeugten Schlüssel aus einem Key Vault.", true],
  ["Bastion kann gar kein SSH.", false],
  ["Man muss den Public Key per E-Mail an Microsoft schicken.", false]
], ""),
/* ---- Wartung & Verfügbarkeit ---- */
M("itn5-28", "vo5-avail", "Welche Aussagen zur Live Migration stimmen?", [
  ["Der Arbeitsspeicher wird im laufenden Betrieb kopiert.", true],
  ["Geänderte Seiten (dirty pages) werden nachkopiert.", true],
  ["Am Ende wird die VM kurz pausiert, typisch höchstens 5 Sekunden.", true],
  ["Die Managed Disks müssen nicht mitwandern.", true],
  ["Anwendungen merken davon in der Regel nichts.", true]
], ""),
M("itn5-29", "vo5-avail", "Eine VM fällt unerwartet aus und wird automatisch auf einem anderen Host neu gestartet. Wie heißt das?", [
  ["Service Healing", true],
  ["Live Migration", false, "Die gibt es bei vorhergesagten Fehlern."],
  ["Scheduled Maintenance", false],
  ["Cloud Bursting", false],
  ["Spot Eviction", false]
], "Hier greift das SLA."),
M("itn5-30", "vo5-avail", "Was gilt für geplante Wartungen mit Neustart?", [
  ["Azure benachrichtigt vorab.", true],
  ["In der Self-Service-Phase (typisch vier Wochen) wählt man den Zeitpunkt selbst.", true],
  ["Lässt man die Frist verstreichen, führt Azure die Wartung selbst durch.", true],
  ["Die Temp-Disk geht dabei verloren.", true],
  ["Die VM wird auf einen aktualisierten Host verschoben.", true]
], ""),
M("itn5-31", "vo5-avail", "Welche Aussagen zum Instance Metadata Service (IMDS) stimmen?", [
  ["Er ist unter 169.254.169.254 erreichbar.", true],
  ["Er ist nur von innerhalb der VM erreichbar.", true],
  ["Der Header „Metadata: true“ ist Pflicht – als Schutz gegen SSRF.", true],
  ["So etwas gibt es auch bei AWS und GCP.", true],
  ["Bei der Abfrage muss man eine api-version angeben.", true]
], ""),
M("itn5-32", "vo5-avail", "Was unterscheidet Availability Set und Availability Zones?", [
  ["Ein Availability Set verteilt VMs in einem Rechenzentrum auf Fault Domains und Update Domains.", true],
  ["Availability Zones schützen auch vor dem Ausfall eines ganzen Rechenzentrums.", true],
  ["Ab 2 VMs im Availability Set gibt es 99,95 %, mit 2+ VMs in 2+ Zonen 99,99 %.", true],
  ["Ein Availability Set kann man nachträglich jeder VM zuweisen.", false, "Das legt man beim Anlegen fest."],
  ["Eine Region hat höchstens zwei Zonen.", false, "Mindestens drei."]
], ""),
M("itn5-33", "vo5-avail", "Wofür ist eine Proximity Placement Group (PPG) gut und was ist der Haken?", [
  ["VMs werden nah zusammengestellt, damit die Latenz niedrig ist.", true],
  ["Sie ist nur ein Hinweis – ein AllocationFailure ist möglich.", true],
  ["Es gibt einen Zielkonflikt mit der Ausfallsicherheit.", true],
  ["Sie garantiert 99,99 % Verfügbarkeit.", false],
  ["Sie verteilt VMs über Regionen.", false]
], ""),
/* ---- Skalierung ---- */
M("itn5-34", "vo5-scale", "Was unterscheidet vertikale und horizontale Skalierung?", [
  ["Vertikal = mehr Ressourcen für eine VM, braucht einen Neustart.", true],
  ["Horizontal = mehr Instanzen, ohne Ausfall.", true],
  ["Vertikal bringt automatisch Ausfallsicherheit mit.", false, "Das bringt die horizontale Skalierung."],
  ["Vertikal geht ohne jeden Neustart.", false],
  ["Horizontal heißt, die VM in eine andere Region zu verschieben.", false]
], ""),
M("itn5-35", "vo5-scale", "Welche Aussagen zu Virtual Machine Scale Sets stimmen?", [
  ["Uniform = identische VMs, Flexible = mischbar und empfohlen.", true],
  ["Der Modus (Uniform/Flexible) ist nach dem Anlegen fix.", true],
  ["Autoscale arbeitet mit Minimum, Maximum, Standard und Metriken wie CPU.", true],
  ["Auch zeitgesteuerte Regeln sind möglich.", true],
  ["Ein Scale Set kann höchstens 10 VMs haben.", false, "Bis 1.000."]
], ""),
M("itn5-36", "vo5-scale", "Für welche Workloads eignen sich Spot-VMs?", [
  ["Batch-Verarbeitung", true],
  ["Rendering", true],
  ["CI/CD-Agents", true],
  ["Datenbanken für Benutzer", false, "Eviction mit 30 s Vorwarnung, kein SLA."],
  ["Webanwendungen, auf die Kunden zugreifen", false]
], "Spot nutzt billige Reservekapazität, die Azure jederzeit zurückholen kann."),
M("itn5-37", "vo5-scale", "Was gilt für cloud-init?", [
  ["Es läuft beim allerersten Start einer frisch aufgesetzten Linux-VM.", true],
  ["Beim zweiten Start wird es nicht mehr ausgeführt.", true],
  ["Es ist ein Linux-Standard, nicht Azure-spezifisch.", true],
  ["Man übergibt es z. B. mit --custom-data.", true],
  ["Damit ist ein frischer Server nicht nackt, z. B. ist Apache gleich installiert.", true]
], ""),
/* ---- VNet ---- */
M("itn5-38", "vo5-vnet", "Wie viele Adressen sind in einem Azure-Subnetz nutzbar?", [
  ["/24 → 251", true],
  ["/26 → 59", true],
  ["/29 → 6", false, "8 − 5 = 3."],
  ["/24 → 254", false, "Azure reserviert 5, nicht 2."],
  ["/26 → 62", false]
], "Azure reserviert die ersten vier und die letzte Adresse."),
M("itn5-39", "vo5-vnet", "Welche Adressen reserviert Azure im Subnetz 10.0.1.0/26?", [
  ["10.0.1.0 – Netzwerkadresse", true],
  ["10.0.1.1 – Default Gateway", true],
  ["10.0.1.2 und 10.0.1.3 – Azure-DNS", true],
  ["10.0.1.63 – Broadcast", true],
  ["10.0.1.4 – Load Balancer", false, "Die ist die erste nutzbare Adresse."]
], ""),
M("itn5-40", "vo5-vnet", "Eine neue VM ohne Public IP kommt nicht ins Internet, sudo apt update schlägt fehl. Was gilt?", [
  ["Neue Subnetze sind privat – es gibt keinen Default Outbound Access mehr.", true],
  ["Sie braucht einen expliziten Weg nach draußen.", true],
  ["Bevorzugt nimmt man ein NAT Gateway.", true],
  ["Das ist ein Fehler in Ubuntu.", false],
  ["Bestehende VNets wurden ebenfalls alle umgestellt.", false, "Die bleiben unverändert."]
], ""),
M("itn5-41", "vo5-vnet", "Welche Aussagen zum NAT Gateway stimmen?", [
  ["Es bringt ganze Subnetze ausgehend ins Internet.", true],
  ["Eingehende Verbindungen aus dem Internet sind nicht möglich.", true],
  ["Es hat feste Public IPs.", true],
  ["Es hat Vorrang vor einer Public IP an der NIC und vor dem Load Balancer.", true],
  ["Es ist ein vollständig verwalteter SNAT-Dienst.", true]
], ""),
M("itn5-42", "vo5-vnet", "Welche Grenzen hat ein VNet?", [
  ["Es liegt in genau einer Subscription.", true],
  ["Es liegt in genau einer Region.", true],
  ["Es spannt sich über alle Availability Zones der Region.", true],
  ["Die Resource Group spielt keine Rolle.", true],
  ["Adressbereiche von VNets, die man verbinden will, dürfen sich nie überlappen.", true]
], ""),
/* ---- IP ---- */
M("itn5-43", "vo5-ip", "Welche Aussagen zur Standard Public IP stimmen?", [
  ["Sie ist immer statisch.", true],
  ["Sie bleibt beim Deallocate erhalten.", true],
  ["Sie ist secure by default – ohne erlaubende NSG kommt nichts herein.", true],
  ["Basic-IPs wurden am 30.09.2025 eingestellt.", true],
  ["Sie ist immer dynamisch.", false]
], ""),
M("itn5-44", "vo5-ip", "Warum ändert man die IP-Adresse nie innerhalb der VM?", [
  ["Man sperrt sich damit aus.", true],
  ["Die IP wird immer an der NIC in Azure geändert.", true],
  ["Weil Azure dann die VM löscht.", false],
  ["Weil private IPs immer statisch sein müssen.", false],
  ["Weil die VM danach keine Disk mehr hat.", false]
], ""),
M("itn5-45", "vo5-ip", "Was ist ExpressRoute?", [
  ["Eine dedizierte Leitung über einen Provider.", true],
  ["Sie läuft nicht über das Internet.", true],
  ["Sie ist teurer als ein VPN.", true],
  ["Ein anderer Name für VNet Peering.", false],
  ["Eine kostenlose Public IP.", false]
], ""),
/* ---- NSG ---- */
M("itn5-46", "vo5-nsg", "Welche fünf Werte prüft eine NSG-Regel?", [
  ["Quelle und Quellport", true],
  ["Ziel und Zielport", true],
  ["Protokoll", true],
  ["Den Benutzernamen", false],
  ["Die Uhrzeit", false]
], "Das 5-Tupel."),
M("itn5-47", "vo5-nsg", "Welche Default-Inbound-Regeln hat jede NSG?", [
  ["65000 AllowVnetInBound", true],
  ["65001 AllowAzureLoadBalancerInBound", true],
  ["65500 DenyAllInBound", true],
  ["100 AllowSSHInBound", false, "Die legt man selbst an."],
  ["65000 AllowInternetInBound", false]
], ""),
M("itn5-48", "vo5-nsg", "Eine NSG hat nur die Regel „RDP-inbound, Priorität 100, Allow“. Aus dem Internet kommt eine HTTP-Anfrage (Port 80). Was passiert?", [
  ["Sie passt nicht auf die RDP-Regel.", true],
  ["Sie passt nicht auf AllowVnetInBound, weil die Quelle das Internet ist.", true],
  ["Sie wird von DenyAllInBound verworfen.", true],
  ["Sie kommt durch, weil Priorität 100 alles erlaubt.", false],
  ["Sie kommt durch, weil ausgehender Internetverkehr erlaubt ist.", false]
], "First Match bis zur abschließenden Deny-Regel."),
M("itn5-49", "vo5-nsg", "An Subnetz und NIC hängt je eine NSG. Was gilt?", [
  ["Der Verkehr muss von beiden erlaubt werden.", true],
  ["Eingehend wird zuerst die Subnetz-NSG geprüft, dann die NIC-NSG.", true],
  ["Eine Ebene ohne NSG lässt alles durch.", true],
  ["Empfohlen ist trotzdem eine NSG pro Subnetz.", true],
  ["Es reicht, wenn eine der beiden erlaubt.", false]
], ""),
M("itn5-50", "vo5-nsg", "Was bedeutet „NSGs sind stateful“?", [
  ["Wird eine eingehende Verbindung erlaubt, darf die Antwort automatisch wieder hinaus.", true],
  ["Neue ausgehende Verbindungen prüfen trotzdem die Outbound-Regeln.", true],
  ["Klassische Router-ACLs sind oft stateless – dort braucht der Rückweg eine eigene Regel.", true],
  ["Jede Antwort braucht eine eigene Outbound-Regel.", false],
  ["Die NSG speichert die Daten der Verbindung dauerhaft.", false]
], ""),
M("itn5-51", "vo5-nsg", "Was unterscheidet die Azure Firewall von einer NSG?", [
  ["Die Firewall arbeitet bis Schicht 7.", true],
  ["Sie wird zentral eingesetzt, der Verkehr kommt per UDR zu ihr.", true],
  ["Sie kostet extra.", true],
  ["TLS-Inspektion gibt es nur in der Premium-Variante.", true],
  ["Eine NSG kann Inhalte von HTTPS-Verbindungen lesen.", false]
], ""),
M("itn5-52", "vo5-nsg", "Wofür sind Application Security Groups (ASG) gut?", [
  ["Man fasst VMs zu Gruppen wie WebServers oder AppServers zusammen.", true],
  ["Diese Gruppen nutzt man in NSG-Regeln als Quelle oder Ziel statt IP-Adressen.", true],
  ["Sie ersetzen die NSG komplett.", false],
  ["Sie verteilen Last auf mehrere VMs.", false],
  ["Sie sind eine eigene Firewall mit TLS-Inspektion.", false]
], ""),
/* ---- DNS, Peering, VPN ---- */
M("itn5-53", "vo5-dns", "Welche Aussagen zu Azure DNS stimmen?", [
  ["Eine eigene Domain verifiziert man mit einem TXT- oder MX-Eintrag.", true],
  ["Bei der Delegation trägt man die 4 Name-Server der Zone beim Registrar ein.", true],
  ["Azure DNS ist kein Registrar.", true],
  ["Die Tenant-Domain lautet name.onmicrosoft.com.", true],
  ["In der DNS Zone legt man Record Sets wie A, CNAME, MX und TXT an.", true]
], ""),
M("itn5-54", "vo5-dns", "VNet A ist mit B gepeert, B mit C. Was gilt?", [
  ["Zwischen A und C besteht keine Verbindung – Peering ist nicht transitiv.", true],
  ["Lösung: A und C direkt peeren.", true],
  ["Lösung: Hub & Spoke mit einer NVA im Hub (IP Forwarding + UDR).", true],
  ["Das kann sogar gewollt sein, wenn alles über eine zentrale Firewall laufen soll.", true],
  ["A erreicht C automatisch über B.", false]
], ""),
M("itn5-55", "vo5-dns", "Welche Aussagen zum VNet Peering stimmen?", [
  ["Es gibt regionales und globales Peering – technisch gleich.", true],
  ["Es funktioniert auch über Subscriptions und Tenants.", true],
  ["Der Verkehr läuft über das Azure-Backbone.", true],
  ["Es läuft verschlüsselt über das öffentliche Internet.", false],
  ["Es geht nur innerhalb einer Resource Group.", false]
], ""),
M("itn5-56", "vo5-dns", "Welche Aussagen zum VPN Gateway stimmen?", [
  ["Es kann Site-to-Site (IPsec), VNet-to-VNet und Point-to-Site.", true],
  ["Es braucht ein GatewaySubnet mit mindestens /27.", true],
  ["Das Anlegen dauert lange (45 Minuten und mehr).", true],
  ["Es wird pro Stunde verrechnet, auch wenn keine VM läuft.", true],
  ["Es braucht eine Standard Public IP.", true]
], ""),
M("itn5-57", "vo5-dns", "Was leistet eine Private DNS Zone?", [
  ["Namen werden in den verknüpften VNets aufgelöst.", true],
  ["Mit Autoregistration tragen sich VMs selbst ein.", true],
  ["Sie überdeckt öffentliche Namen gleicher Zone.", true],
  ["Sie ist Grundlage für Private Endpoints.", true],
  ["Sie ist aus dem Internet auflösbar.", false]
], "")
];
(X.itinf = X.itinf || []).push({ id: "itinf-mc-vo5", questions });
})();
