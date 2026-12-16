/* ITINF-GL · Quick-Test-Fallfragen V1–V4: längere Situationen aus der Praxis, Antworten als ganze Sätze
   (Entscheidungen, Begründungen, Folgen). Weiterhin Mehrfachauswahl mit 5 Antworten, 1 bis 5 richtig.
   Helfer M kommt aus mc-v1.js (window.ITINF_M). */
(function () {
const M = window.ITINF_M, X = window.STUDYOS_EXT = window.STUDYOS_EXT || {}; if (!M) return;
const questions = [
/* ================= V1 · Cloud Concepts ================= */
M("itfa1-1", "itg-nist", "Ein Start-up meldet sich im Azure-Portal an, legt um 23 Uhr ohne Rückfrage beim Anbieter selbst drei VMs an, sieht am Monatsende in der Rechnung jede einzelne CPU-Stunde und weiß nur, dass seine Daten „in Westeuropa“ liegen. Welche NIST-Merkmale werden in dieser Situation beschrieben?", [
  ["On-demand self-service, weil die VMs ohne menschliche Interaktion mit dem Anbieter selbst bereitgestellt werden.", true],
  ["Broad network access, weil die Rechnung per E-Mail kommt.", false, "Broad network access = Zugriff übers Netz mit Standardmechanismen."],
  ["Measured service, weil jede CPU-Stunde gemessen und abgerechnet wird.", true],
  ["Rapid elasticity, weil die Rechnung am Monatsende kommt.", false, "Elastizität heißt schnelles Hinzufügen und Freigeben von Ressourcen."],
  ["Hochverfügbarkeit, die laut NIST das sechste Merkmal ist.", false, "Es gibt nur fünf Merkmale; Hochverfügbarkeit gehört nicht dazu."]
], "Die fünf Merkmale: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service."),
M("itfa1-2", "itg-deploy", "Eine Bank betreibt ihre Kernbanken-Datenbank aus rechtlichen Gründen im eigenen Rechenzentrum. Vor Weihnachten reicht die Kapazität für das Online-Banking nicht, deshalb werden zusätzliche Webserver automatisch in Azure gestartet und danach wieder abgebaut. Welche Aussagen beschreiben das richtig?", [
  ["Das ist eine Hybrid Cloud, weil eine Private Cloud und eine Public Cloud zusammen genutzt werden.", true],
  ["Das zeitweise Auslagern von Spitzenlast in die Public Cloud heißt Cloud Bursting.", true],
  ["Die Kernbanken-Datenbank liegt dabei in der Public Cloud.", false],
  ["Das ist eine Multi-Cloud, weil zwei Rechenzentren beteiligt sind.", false, "Multi-Cloud = mehrere Public-Cloud-Anbieter."],
  ["Das ist eine Community Cloud, weil viele Bankkunden sie nutzen.", false]
], ""),
M("itfa1-3", "itg-svc", "Ein Webshop-Team will sich nicht mehr um Betriebssystem-Updates, Patches und das Netzwerk der Server kümmern, aber weiterhin seinen eigenen Code deployen. Die Buchhaltung nutzt dagegen nur noch Microsoft 365 im Browser. Welche Einordnungen sind richtig?", [
  ["Für das Webshop-Team passt PaaS, etwa Azure App Service.", true],
  ["Microsoft 365 im Browser ist SaaS.", true],
  ["Das Webshop-Team bräuchte IaaS, weil nur dort eigener Code laufen kann.", false, "Auch bei PaaS deployt der Kunde seinen Code."],
  ["Bei SaaS verwaltet die Buchhaltung das Betriebssystem der Server selbst.", false],
  ["Bei PaaS bleibt das Team trotzdem für die Betriebssystem-Patches verantwortlich.", false, "Das übernimmt der Anbieter."]
], ""),
M("itfa1-4", "itg-shared", "Eine Firma nutzt Microsoft 365 (SaaS). Ein Mitarbeiter verwendet überall dasselbe schwache Passwort, sein Konto wird übernommen und vertrauliche Dateien werden geteilt. Wer ist laut Shared Responsibility Model zuständig?", [
  ["Die Firma, weil Konten und Identitäten immer beim Kunden liegen.", true],
  ["Die Firma, weil Informationen und Daten immer beim Kunden liegen.", true],
  ["Microsoft, weil bei SaaS der Anbieter für alles verantwortlich ist.", false],
  ["Microsoft wäre verantwortlich, wenn das physische Rechenzentrum ausfällt.", true],
  ["Niemand, weil Fehlkonfigurationen in der Cloud nicht vorkommen.", false, "Fehlkonfiguration beim Kunden ist die häufigste Ursache."]
], "Immer beim Kunden: Daten, Geräte, Konten und Identitäten."),
M("itfa1-5", "itg-sla", "Ein Webshop braucht gleichzeitig App Service (SLA 99,95 %), eine SQL Database (99,99 %) und Storage (99,9 %). Der Chef fragt, wie verfügbar der Shop insgesamt ist. Welche Antworten sind richtig?", [
  ["Man multipliziert die Verfügbarkeiten, weil alle drei Dienste gebraucht werden (seriell).", true],
  ["Das Composite SLA liegt bei etwa 99,84 % und damit unter jedem einzelnen Dienst.", true],
  ["Das ergibt rund 14 Stunden möglichen Ausfall pro Jahr.", true],
  ["Parallel betriebene, redundante Instanzen erhöhen die Verfügbarkeit nach A = 1 − (1 − A)ⁿ.", true],
  ["Mehr Verfügbarkeit erreicht man mit redundanten Instanzen in mehreren Zonen oder Regionen.", true]
], "0,9995 · 0,9999 · 0,999 ≈ 0,9984."),
M("itfa1-6", "itg-pa", "Ein Onlinehändler braucht im Jahresdurchschnitt 2 Server, zur Spitze im Dezember aber 10. Ein Cloud-Server kostet pro Stunde das 4-Fache eines eigenen Servers. Lohnt sich die Cloud nach Weinman?", [
  ["Ja, weil c/d = 4 kleiner ist als p/a = 5.", true],
  ["Nein, weil die Cloud pro Stunde teurer ist und das immer entscheidet.", false, "Entscheidend ist der Vergleich c/d mit p/a."],
  ["Würde die Cloud das 6-Fache kosten, wäre eigene Hardware günstiger.", true],
  ["In-house muss man für die Spitze kaufen und zahlt die 10 Server das ganze Jahr.", true],
  ["Bei perfekt statischer Last (p/a = 1) wäre die Cloud trotz 4-fachem Preis günstiger.", false]
], "Cloud lohnt, solange c/d < p/a."),
M("itfa1-7", "itg-cost", "Eine Firma hat eine Datenbank-VM, die rund um die Uhr gleich ausgelastet ist, und einen Testserver, der nur während der Bürozeiten gebraucht wird. Außerdem gibt es nächtliche Rechenjobs, die ruhig unterbrochen werden dürfen. Welche Preismodelle passen?", [
  ["Für die gleichmäßig ausgelastete Datenbank-VM passen Reserved Instances oder ein Savings Plan.", true],
  ["Den Testserver bucht man als Reserved Instance für drei Jahre, damit er rund um die Uhr läuft.", false, "Periodisch → abschalten, Pay-as-you-go."],
  ["Für die Nachtjobs muss man Dedicated Hosts kaufen.", false, "Unterbrechbare Jobs → Spot VMs."],
  ["Spot VMs sind ideal für die Datenbank, weil sie nie verdrängt werden.", false, "Spot VMs können jederzeit evicted werden."],
  ["Ein Budget-Alert schaltet die VMs automatisch ab, wenn das Budget erreicht ist.", false, "Er schickt nur eine E-Mail."]
], ""),
M("itfa1-8", "itg-dist", "Ein Admin hat seinen Webserver „Zeus“ getauft, pflegt ihn seit Jahren von Hand und repariert ihn bei jedem Problem. Ein Cloud-Architekt rät zu „cattle, not pets“. Was meint er damit?", [
  ["Server sollen aus Images oder Templates erzeugt und bei Problemen ersetzt statt repariert werden.", true],
  ["„Zeus“ ist ein typischer Pet-Server mit Namen und Handpflege.", true],
  ["Statt einen Server immer größer zu machen, nimmt man mehr Instanzen (scale out, not up).", true],
  ["Man sollte davon ausgehen, dass alles ständig ausfallen kann (everything fails all the time).", true],
  ["Wichtiger als ein langer MTTF ist ein kurzer MTTR.", true]
], ""),
M("itfa1-9", "itg-reg", "Ein österreichisches Krankenhaus speichert Patientendaten bei einem US-Hyperscaler in einem Rechenzentrum in Frankfurt. Die IT-Leitung sagt: „Die Daten liegen in der EU, also sind wir souverän.“ Welche Einwände sind berechtigt?", [
  ["Die Datenresidenz (Speicherort EU) ist erfüllt, die Datensouveränität aber nicht automatisch.", true],
  ["Über den CLOUD Act können US-Behörden Daten von US-Anbietern verlangen, auch wenn sie in der EU liegen.", true],
  ["Die EU Data Boundary ändert nichts daran, dass US-Recht für den Anbieter gilt.", true],
  ["Weil die DSGVO eine Richtlinie ist, gilt sie in Österreich erst nach Umsetzung.", false, "Die DSGVO ist eine Verordnung und gilt direkt."],
  ["Europäische Angebote wie STACKIT, IONOS oder OVHcloud wären eine mögliche Alternative.", true]
], ""),
M("itfa1-10", "itg-faas", "Ein Webshop soll nach jeder Bestellung eine Bestätigungsmail schicken und jede Nacht um 2 Uhr einen Verkaufsbericht erstellen. Tagsüber kommen die Bestellungen sehr unregelmäßig. Warum passt Serverless (Azure Functions) gut, und was ist zu beachten?", [
  ["Die Bestellung kann eine Function per HTTP-Trigger auslösen, der Bericht per Timer-Trigger.", true],
  ["Ohne Aufrufe skaliert Serverless auf null, es entstehen dann keine Rechenkosten.", true],
  ["Nach längerer Pause kann ein Cold Start die erste Ausführung verzögern.", true],
  ["Functions eignen sich besonders für Jobs, die viele Stunden am Stück laufen.", false, "Ausführungszeitlimits."],
  ["Serverless bringt eine starke Bindung an die Plattform (Lock-in) mit sich.", true]
], ""),
M("itfa1-11", "itg-workload", "Eine Steuerberatungs-Software in den USA hat fast das ganze Jahr wenig Last, aber kurz vor dem 15. April eine riesige Spitze. Welche Aussagen treffen zu?", [
  ["Das ist ein Industry-specific Workload Pattern.", true],
  ["On-premises reicht eine Kapazität für den Durchschnitt, die Spitze fällt nicht ins Gewicht.", false],
  ["Gerade hier bringt die Elastizität der Cloud wenig, weil die Last statisch ist.", false],
  ["In der Cloud kann die Kapazität dem Bedarf folgen.", true],
  ["Das p/a-Verhältnis liegt bei etwa 1.", false, "Spitze weit über dem Durchschnitt → p/a hoch."]
], ""),
M("itfa1-12", "itg-virt", "Ein Team betreibt zehn kleine Microservices. Jeder läuft heute in einer eigenen VM mit eigenem Betriebssystem, die Server sind kaum ausgelastet. Was spricht für Container?", [
  ["Container teilen sich den Kernel des Hosts und booten kein eigenes Betriebssystem.", true],
  ["Container haben kleinere Deployment Units und sparen Ressourcen.", true],
  ["Container brauchen eine Container-Runtime auf Bare Metal oder in einer VM.", true],
  ["Container sind laut Vorlesung der de-facto-Standard moderner Softwareentwicklung.", true],
  ["Container laufen ganz ohne Betriebssystem auf der Hardware.", false]
], ""),

/* ================= Folien-Fassung · Azure Datacenter (alte Folienthemen itv-*) ================= */
M("itfa2-1", "itv-region", "Ein Wiener Onlineshop hat fast nur Kunden in Österreich und muss Daten in der EU halten. Er überlegt, seine Ressourcen in „East US“ anzulegen, weil das dort etwas billiger ist. Was ist dazu richtig?", [
  ["Man sollte eine Region nahe bei den Kunden wählen, damit die Latenz gering bleibt.", true],
  ["Compliance und Data Residency sprechen für eine Region in der Geography Europe.", true],
  ["East US hat für österreichische Kunden die gleiche Latenz wie West Europe.", false],
  ["Die Region wird einmal pro Microsoft-Konto festgelegt und gilt für alle Ressourcen.", false],
  ["Region Pairs liegen immer im selben Rechenzentrum.", false, "Mindestens 300 Meilen auseinander."]
], ""),
M("itfa2-2", "itv-az", "Ein Unternehmen betreibt eine wichtige Anwendung auf zwei VMs. Fällt ein ganzes Rechenzentrum in West Europe aus, soll die Anwendung trotzdem weiterlaufen. Welche Lösung und welche Aussagen passen?", [
  ["Die beiden VMs in verschiedene Availability Zones verteilen.", true],
  ["Mit VMs über Availability Zones gibt Microsoft ein SLA von 99,99 %.", true],
  ["Ein Availability Set (99,95 %) schützt genauso gut vor dem Ausfall eines ganzen Rechenzentrums.", false, "Availability Sets verteilen innerhalb eines Rechenzentrums."],
  ["Eine VM ist ein zonaler Dienst: Replikation und Failover muss der Kunde selbst organisieren.", true],
  ["Zwischen den Zonen gibt es private Glasfaser mit weniger als 2 ms Round-Trip.", true]
], ""),
M("itfa2-3", "itv-rg", "Ein Team baut einen Webshop mit Web-App, Datenbank und Storage, die immer gemeinsam erstellt und gelöscht werden. Ein zweites, großes Unternehmen hat eigene Teams für Netzwerk, Datenbanken und VMs. Welche Strategien für Resource Groups passen?", [
  ["Für den Webshop: alles in eine Resource Group, weil alle Ressourcen denselben Lebenszyklus haben.", true],
  ["Für das große Unternehmen: Resource Groups nach Rolle, etwa eine fürs Netzwerk und eine für VMs.", true],
  ["Wird die Resource Group des Webshops gelöscht, werden alle Ressourcen darin mitgelöscht.", true],
  ["Alle Ressourcen einer Resource Group müssen in derselben Region liegen.", false, "Regionen dürfen gemischt werden."],
  ["Eine Ressource kann gleichzeitig in zwei Resource Groups liegen.", false]
], ""),
M("itfa2-4", "itv-rg", "Die Geschäftsführung will am Monatsende sehen, welche Kosten auf die Marketing-Kampagne entfallen. Die Ressourcen dafür liegen in verschiedenen Resource Groups. Was hilft?", [
  ["Den Ressourcen ein Tag wie „Projekt = Kampagne2026“ geben.", true],
  ["Tags funktionieren nur, wenn alle Ressourcen in derselben Resource Group liegen.", false],
  ["Man muss alle Ressourcen in eine neue Subscription verschieben, sonst geht es nicht.", false],
  ["Ohne Tags kann Azure gar keine Rechnung erstellen.", false],
  ["Tags ändern die Region der Ressource.", false]
], ""),
M("itfa2-5", "itv-tools", "Ein Student will auf einem Leih-Laptop ohne Installation schnell eine VM per Skript anlegen. Ein Kollege arbeitet lieber mit PowerShell-Befehlen im Verb-Nomen-Stil. Welche Aussagen sind richtig?", [
  ["Die Azure Cloud Shell läuft im Browser und braucht keine Installation.", true],
  ["Die Cloud Shell bietet Bash oder PowerShell und meldet automatisch an.", true],
  ["Die Cloud Shell braucht eine Resource Group, einen Storage Account und einen File Share.", true],
  ["In Azure PowerShell legt man eine VM mit New-AzVM an, in der Azure CLI mit az vm create.", true],
  ["Portal, CLI und PowerShell laufen alle über den Azure Resource Manager.", true]
], ""),
M("itfa2-6", "itv-green", "Ein Rechenzentrum verbraucht im Jahr 1.500 MWh, davon entfallen 1.000 MWh auf die IT-Geräte. Der Betreiber behauptet, er sei „so effizient wie ein Hyperscaler“. Was stimmt?", [
  ["Die PUE beträgt 1,5.", true],
  ["Hyperscaler erreichen eine PUE von etwa 1,1 – die Behauptung stimmt also nicht.", true],
  ["Eine PUE von 1,0 wäre das theoretische Ideal.", true],
  ["Die PUE berechnet man als IT-Energie geteilt durch Gesamtenergie.", false, "Gesamtenergie ÷ IT-Energie."],
  ["Die WUE gibt an, wie viele Liter Wasser pro kWh verbraucht werden.", true]
], ""),

/* ================= Nur Folien · Governance & Identität ================= */
M("itfa3-1", "itv-mgmt", "Ein Konzern hat 40 Subscriptions. In allen Produktions-Subscriptions sollen VMs nur in West Europe angelegt werden dürfen, und kein Subscription-Owner soll das ändern können. Wie setzt man das am besten um?", [
  ["Die Produktions-Subscriptions in eine Management Group „Production“ legen.", true],
  ["Eine Policy „Allowed locations“ auf der Management Group zuweisen; sie wird an alle Subscriptions vererbt.", true],
  ["Der Owner einer Subscription kann die vererbte Policy jederzeit löschen.", false],
  ["Die Regel in jeder der 40 Subscriptions einzeln per RBAC-Rolle festlegen.", false, "RBAC regelt wer, Policy regelt wie."],
  ["Ein Management-Group-Baum darf höchstens zwei Ebenen tief sein.", false, "Bis zu sechs Ebenen."]
], ""),
M("itfa3-2", "itv-policy", "Ein Entwickler startet in der Test-Subscription versehentlich eine riesige GPU-VM, die über das Wochenende tausende Euro kostet. Außerdem fehlt auf vielen Ressourcen das Tag „CostCenter“. Was hilft mit Azure Policy?", [
  ["Eine Policy „Allowed virtual machine size SKUs“ erlaubt nur noch kleine VM-Größen.", true],
  ["Eine Policy kann ein Tag „CostCenter“ für jede Ressource erzwingen.", true],
  ["Mehrere solche Policies lassen sich zu einer Initiative bündeln.", true],
  ["Bestehende nicht konforme Ressourcen kann ein Remediation Task beheben.", true],
  ["Azure Policy prüft die Compliance nur ein einziges Mal beim Erstellen.", false, "Alle 24 h, neue Zuweisung nach ca. 5 min, on demand."]
], ""),
M("itfa3-3", "itv-iam", "Eine Studentin meldet sich bei einer Lern-App mit „Mit Microsoft anmelden“ an, gibt ihr Passwort und einen Code aus der Authenticator-App ein, und die App zeigt danach nur die Kurse, für die sie eingeschrieben ist. Welche Aussagen sind richtig?", [
  ["Passwort plus Authenticator-Code ist MFA, weil Wissen und Besitz kombiniert werden.", true],
  ["Die Anmeldung beim Identity Provider ist die Authentifizierung.", true],
  ["Dass sie nur ihre Kurse sieht, ist Autorisierung.", true],
  ["Die Lern-App sieht ihr Passwort nie, sie bekommt nur ein signiertes Token.", true],
  ["Die App vertraut dem Identity Provider (claim-based access).", true]
], ""),
M("itfa3-4", "itv-loa", "Eine Behörde will, dass sich Mitarbeitende für ein Steuersystem phishing-resistent mit einem kryptografischen Schlüssel anmelden, dessen privater Teil das Gerät nicht verlassen kann. Was ist richtig?", [
  ["Das entspricht AAL3 nach NIST SP 800-63-4.", true],
  ["Ein FIDO2-Sicherheitsschlüssel oder eine Smartcard erfüllt das.", true],
  ["Passwort plus SMS-Code reicht für AAL3.", false],
  ["AAL beschreibt die Prüfung des Ausweises vor Ort.", false, "Das ist IAL."],
  ["AAL3 verlangt, dass die Person persönlich beim Anbieter erscheint.", false, "Das ist IAL3."]
], ""),
M("itfa3-5", "itv-entra", "Ein Unternehmen mit 800 Mitarbeitenden hat jeden Monat rund 120 Helpdesk-Tickets wegen vergessener Passwörter. Außerdem sollen Logins aus unbekannten Ländern zusätzlich geprüft werden. Was bietet Microsoft Entra ID?", [
  ["Self-Service Password Reset (SSPR) entlastet den Helpdesk.", true],
  ["Für SSPR legt man fest, wer es nutzen darf, wie viele Methoden nötig sind, und die Benutzer registrieren sich.", true],
  ["Conditional Access ist ab Entra ID P1 enthalten.", true],
  ["Conditional Access ist im Free-Plan enthalten.", false, "Ab P1."],
  ["Risikobasierte Conditional Access und PIM gibt es mit P2.", true]
], ""),
M("itfa3-6", "itv-users", "Zum Semesterbeginn sollen 60 Tutorinnen und Tutoren als Benutzer angelegt werden, außerdem bekommt eine externe Firma Zugriff als Gäste. Nach dem Semester wird ein Tutor versehentlich gelöscht. Was stimmt?", [
  ["Viele Benutzer legt man per CSV und Schleife mit New-MgUser an.", true],
  ["Externe Personen bekommen einfach das Passwort eines bestehenden Kontos.", false],
  ["Gelöschte Benutzer sind sofort endgültig weg.", false, "30 Tage wiederherstellbar."],
  ["Zum Anlegen reicht die Azure-RBAC-Rolle Reader.", false, "Mindestens User Administrator."],
  ["Gäste müssen zuerst im lokalen Active Directory angelegt werden.", false]
], ""),
M("itfa3-7", "itv-rbac", "Die Gruppe „Support“ soll in der Resource Group rg-shop-prod VMs neu starten können, aber keine Rechte an andere vergeben und nichts außerhalb dieser Resource Group sehen. Welche Aussagen sind richtig?", [
  ["Security Principal ist die Gruppe Support.", true],
  ["Als Rolle passt Virtual Machine Contributor (oder eine eigene Rolle).", true],
  ["Als Scope wählt man die Resource Group rg-shop-prod.", true],
  ["Die Rolle gilt automatisch auch für die übergeordnete Subscription.", false, "Vererbung nur nach unten."],
  ["Owner wäre hier die passende Rolle, weil sie am wenigsten erlaubt.", false, "Least Privilege – Owner darf alles."]
], ""),
M("itfa3-8", "itv-rbac", "Ein Global Administrator in Entra ID wundert sich, dass er die VMs der Firma nicht verwalten kann. Was ist die Erklärung?", [
  ["Entra-Rollen und Azure-RBAC-Rollen sind zwei getrennte Rollensysteme.", true],
  ["Global Administrator verwaltet Benutzer, Gruppen und Apps, nicht automatisch Azure-Ressourcen.", true],
  ["Über „Elevate Access“ kann er sich zum User Access Administrator am Root (/) machen.", true],
  ["Global Administrator ist eine Azure-RBAC-Rolle auf der Subscription.", false],
  ["Er muss einen klassischen Co-Administrator anlegen.", false, "Seit 31.8.2024 nicht mehr unterstützt."]
], ""),

/* ================= V4 · Storage ================= */
M("itfa4-1", "itv-red", "MurBikes speichert Rechnungen, die sieben Jahre aufbewahrt werden müssen und sogar den Verlust der ganzen Region West Europe überstehen sollen. Der Webshop soll außerdem bei einem Regionsausfall Produktdaten weiter lesen können. Welche Entscheidungen sind richtig?", [
  ["Für die Rechnungen GZRS wählen.", true],
  ["Für die Produktdaten RA-GZRS wählen, damit man über den Secondary Endpoint lesen kann.", true],
  ["Zusätzlich Immutable Storage und Soft Delete für die Rechnungen einschalten, weil Redundanz kein Backup ist.", true],
  ["LRS reicht für die Rechnungen, weil es auch drei Kopien hat.", false, "Alle drei liegen an einem Ort."],
  ["Mit GZRS kann man ohne Failover sofort in North Europe lesen.", false, "Dafür braucht es RA-GZRS."]
], ""),
M("itfa4-2", "itv-red", "Um 10:00 fällt West Europe komplett aus. Der Storage Account von MurBikes ist GRS, die Last Sync Time steht auf 09:52. Die IT startet einen ungeplanten Failover. Was passiert?", [
  ["North Europe wird zur neuen Primärregion.", true],
  ["Schreibvorgänge zwischen 09:52 und 10:00 sind verloren.", true],
  ["Nach dem Failover ist der Account automatisch wieder GRS.", false, "Er ist LRS."],
  ["Es geht garantiert nichts verloren, weil die RPO per SLA bei 0 liegt.", false, "Typisch < 15 min, ohne SLA."],
  ["Die Daten nach 09:52 werden später automatisch nachgeliefert.", false]
], ""),
M("itfa4-3", "itv-blob", "Die Buchhaltung braucht Rechnungen vom letzten Jahr nur selten, zwei bis drei Jahre alte kaum und vier bis sieben Jahre alte praktisch nie. Nach sieben Jahren müssen sie gelöscht werden, und niemand soll daran denken müssen. Was entspricht dem Vortrag?", [
  ["Rechnungen vom letzten Jahr in Cool, zwei bis drei Jahre alte in Cold, vier bis sieben Jahre alte in Archive.", true],
  ["Eine Lifecycle-Regel als Wenn-dann-Anweisung, die die Rechnungen nach sieben Jahren automatisch löscht.", true],
  ["Die Lifecycle-Regel läuft einmal täglich; eine Änderung kann bis zu 24 Stunden brauchen, bis sie greift.", true],
  ["Rechnungen im Archive Tier sind wie in Hot sofort lesbar.", false, "Erst rehydrieren: bis 15 h, mit hoher Priorität meist < 1 h."],
  ["Alle Rechnungen bleiben am besten in Hot, weil dort das Speichern am billigsten ist.", false, "In Hot ist das Speichern am teuersten."]
], ""),
M("itfa4-4", "itv-blob", "Ein Entwickler bei MurBikes will sich nicht mehr selbst darum kümmern, welche Produktbilder in welchem Tier liegen. Manche Bilder werden monatelang nicht angesehen, dann plötzlich wieder oft. Der Account ist zonenredundant. Was gilt, wenn er Smart Tier einschaltet?", [
  ["Bilder ohne Zugriff wandern nach 30 Tagen von Hot nach Cool und nach weiteren 60 Tagen nach Cold.", true],
  ["Sobald ein Bild wieder gelesen wird, geht es sofort zurück nach Hot.", true],
  ["Es fallen keine Gebühren für Tier-Wechsel oder Abruf an, nur eine kleine Monitoring-Gebühr pro Objekt.", true],
  ["Sehr kleine Bilder unter 128 KiB bleiben einfach in Hot.", true],
  ["Nach 180 Tagen ohne Zugriff verschiebt Smart Tier die Bilder automatisch nach Archive.", false, "Smart Tier geht bis Cold."]
], "Smart Tier ist seit 14. April 2026 allgemein verfügbar und braucht einen zonenredundanten Account."),
M("itfa4-5", "itv-svc", "Die Filialen Graz und Leoben arbeiten heute mit einem Windows-Fileserver im Keller. Sie wollen die Daten zentral in Azure haben, die gewohnten Laufwerke behalten und an beiden Standorten dieselben Dateien sehen. Was passt?", [
  ["Azure Files als Dateifreigabe in der Cloud – Lift and Shift des Fileservers.", true],
  ["Azure File Sync mit einem Storage Sync Service und dem Sync Agent auf einem Windows Server pro Standort.", true],
  ["Die Server werden mit Subscription, Resource Group und Sync Service registriert.", true],
  ["Unter Windows muss zum direkten Einbinden Port 445 offen sein, sonst VPN oder File Sync.", true],
  ["Blob Storage mit flachem Namespace, weil man dort Ordner gratis verschieben kann.", false, "Verschieben heißt dort kopieren und löschen."]
], ""),
M("itfa4-6", "itv-svc", "Kunden laden in der MurBikes-App Fotos hoch. Daraus sollen Thumbnails entstehen, ohne dass die App beim Hochladen warten muss. Welche Architektur entspricht dem Beispiel aus dem Vortrag?", [
  ["Die App speichert das Foto im Blob-Container und legt dessen URL als Nachricht in eine Queue.", true],
  ["Ein Worker holt sich die URL, lädt das Foto, erzeugt das Thumbnail und speichert es in einem anderen Container.", true],
  ["Statt eines eigenen Workers kann eine Azure Function mit Queue-Trigger das Abfragen übernehmen.", true],
  ["Die Thumbnails können LRS sein, weil sie jederzeit neu erzeugt werden können.", true],
  ["Die Storage Queue pusht jede Nachricht aktiv an den Worker.", false, "Der Worker fragt die Queue ab."]
], ""),
M("itfa4-7", "itv-svc", "Für die Datenbank der Webshop-VM wird eine schnelle Disk gebraucht. Der Chef will sie zusätzlich „auf GRS stellen“, damit sie einen Regionsausfall übersteht. Was antwortest du?", [
  ["Managed Disks gibt es nur als LRS oder ZRS, nicht als GRS.", true],
  ["Für Disaster Recovery reicht es, die Disk auf Premium SSD v2 umzustellen.", false, "Site Recovery oder Backup."],
  ["Bei Premium SSD bleibt die Performance unabhängig von der Größe immer gleich.", false, "Sie wächst mit der Größe (unabhängig erst bei v2)."],
  ["Die Disk kann man einfach in einen GPv2-Account mit RA-GZRS verschieben.", false],
  ["Ein Backup ist überflüssig, weil die Disk ohnehin drei Kopien hat.", false]
], ""),
M("itfa4-8", "itv-sec", "Ein externer Lackierer soll eine Stunde lang ein einziges Foto herunterladen können. Gleichzeitig will die IT, dass die eigene Web-App nicht mehr mit den Access Keys arbeitet. Welche Vorgehensweisen sind richtig?", [
  ["Für die Web-App einen Service Principal bzw. eine Managed Identity mit RBAC verwenden.", true],
  ["Für den Lackierer eine User Delegation SAS mit Leserecht und einer Stunde Gültigkeit erstellen.", true],
  ["Die User Delegation SAS wird mit Entra-ID-Anmeldedaten signiert und gilt höchstens sieben Tage.", true],
  ["Dem Lackierer einen der beiden Access Keys schicken, weil das am einfachsten ist.", false, "Wer einen Key hat, kann alle Daten lesen."],
  ["Den Container auf anonymen Zugriff stellen, damit er an alles kommt.", false]
], ""),
M("itfa4-9", "itv-sec", "Anna ist Owner der Resource Group, in der der Storage Account liegt. Sie meldet sich mit ihrem Entra-ID-Konto an und will Blobs lesen, bekommt aber „not authorized“. Was ist richtig?", [
  ["Owner erlaubt die Verwaltung des Accounts, aber nicht automatisch das Lesen der Daten über Entra ID.", true],
  ["Sie braucht eine Datenrolle wie Storage Blob Data Reader oder Storage Blob Data Contributor.", true],
  ["Mit einem Account Key käme sie zwar an alle Daten, Keys sollte man aber nicht verwenden.", true],
  ["Owner hat zu wenig Rechte, um den Storage Account zu verwalten.", false],
  ["Der Fehler kommt, weil die Daten mit AES-256 verschlüsselt sind.", false, "Die Verschlüsselung ist transparent."]
], ""),
M("itfa4-10", "itv-sec", "Ein Mitarbeiter mit Zugriff auf den Webserver im VNet versucht, Kundendaten in seinen privaten Storage Account zu kopieren. Außerdem soll der MurBikes-Account aus dem Internet gar nicht mehr erreichbar sein. Was hilft?", [
  ["Eine Service Endpoint Policy erlaubt dem Subnetz nur Verbindungen zu den eigenen Storage Accounts.", true],
  ["Ein Private Endpoint gibt dem Storage Account eine private IP im VNet.", true],
  ["Public network access deaktivieren, dann geht aus dem Internet nichts mehr.", true],
  ["Die Firewall des MurBikes-Accounts verhindert auch das Schreiben in einen fremden Account.", false, "Sie schützt nur den eigenen Account."],
  ["Mit Private Endpoint ist der Account auch von on-prem über VPN erreichbar.", true]
], ""),
M("itfa4-11", "itv-prot", "Ransomware auf einem Büro-PC in Leoben verschlüsselt das eingebundene Azure File Share. Der Account ist GZRS. Die IT sagt: „Kein Problem, wir haben sechs Kopien.“ Was ist richtig?", [
  ["Die Aussage ist falsch: Replikation hilft gar nicht, die verschlüsselten Daten werden sofort mitrepliziert.", true],
  ["Retten können Snapshots von vorher oder ein Backup, etwa mit Azure Backup.", true],
  ["Nach der 3-2-1-Regel sollte eine Kopie an einem anderen Ort und auf einem anderen Medium liegen.", true],
  ["Ein Failover nach North Europe stellt die unverschlüsselten Dateien wieder her.", false, "Dort sind sie ebenfalls verschlüsselt."],
  ["Ein Resource Lock hätte die Verschlüsselung verhindert.", false, "Ein Lock schützt nur gegen das Löschen der Ressource."]
], "Ransomware → Backup."),
M("itfa4-12", "itv-prot", "MurBikes will 120 TB Videoarchiv aus dem Keller nach Azure bringen. Die Internetleitung hat 1 Gbit/s. Welche Überlegungen sind richtig?", [
  ["Schon 100 TB dauern über 1 Gbit/s bei voller Geschwindigkeit mehr als neun Tage.", true],
  ["Azure Data Box (Gerät von Microsoft) oder Import/Export (eigene Platten) sind sinnvoll.", true],
  ["Für kleinere Mengen kopiert AzCopy schnell über die Kommandozeile.", true],
  ["Lange nicht angesehene Archivvideos können danach per Lifecycle in kalte Tiers wandern.", true],
  ["Über 1 Gbit/s sind 120 TB in wenigen Stunden hochgeladen.", false]
], ""),
M("itfa4-13", "itv-sfund", "Ein Kollege sagt: „Block Blobs sind Block-Storage, deshalb kann ich mein Linux-Dateisystem direkt darauf anlegen.“ Was ist richtig?", [
  ["Block Blobs sind Object-Storage und werden über HTTPS und die REST-API angesprochen.", true],
  ["„Block“ bedeutet, dass Linux den Blob als /dev/sdc sieht.", false],
  ["Ein Dateisystem legt man auf einer Disk an – Page Blobs sind tatsächlich auf Block-Ebene.", true],
  ["Die Aussage stimmt: Block Blobs werden wie eine LUN formatiert.", false],
  ["Bei Block-Storage regelt das NAS, wer gleichzeitig schreibt.", false, "Block-Storage weiß nichts von Dateien."]
], ""),
M("itfa4-14", "itv-arch", "Ein kleiner Betrieb fragt, ob er für seinen Fileserver ein SAN mit Fibre Channel anschaffen soll. Was ist eine gute Antwort?", [
  ["Für eine kleine Firma ist ein SAN Overkill – Aufbau, Betrieb und Know-how sind teuer.", true],
  ["Für gemeinsame Ordner reicht ein NAS oder in der Cloud Azure Files.", true],
  ["Ein SAN liefert Blöcke (LUNs), die der Server selbst formatiert, keine Freigaben auf Datei-Ebene.", true],
  ["Ein NAS mit RAID schützt nicht vor Brand oder Blitz am Standort – ein Backup off-site bleibt nötig.", true],
  ["Ein SAN ist die einzige Möglichkeit, Dateien im Büro zu teilen.", false]
], ""),
/* ================= V2 · Vorlesung 8.10. (nur gesprochenes Skript) ================= */
M("itfb2-1", "vo2-price", "Ein Logistikunternehmen hat drei Arten von Last: eine Datenbank, die das ganze Jahr gleich stark läuft, einen Webshop mit Ansturm vor Weihnachten und eine nächtliche Auswertung, die bei einer Unterbrechung einfach neu startet. Welche Preismodelle passen laut Vortrag?", [
  ["Für die gleichmäßig laufende Datenbank passen Reserved Instances oder ein Savings Plan – oder sogar lokal hosten.", true],
  ["Für den periodischen Ansturm passen Autoscaling und Pay-as-you-go, außerhalb der Spitzen wird abgeschaltet.", true],
  ["Für die unterbrechbare nächtliche Auswertung passen Spot-VMs mit bis zu 90 % Rabatt.", true],
  ["Für den Webshop passen Spot-VMs, weil Kunden dort ständig zugreifen.", false, "Für Anwendungen mit ständigem Benutzerzugriff sind Spot-VMs nichts."],
  ["Für die Datenbank ist Pay-as-you-go immer am günstigsten, weil sie ständig läuft.", false]
], "Das Preismodell muss zum Workload passen."),
M("itfb2-2", "vo2-cost", "Fünf Studierende bauen am Freitag im FH-Tenant VMs auf, setzen einen Budget-Alert über 100 € und fahren übers Wochenende weg, ohne etwas zu löschen. Welche Folgen und Tipps nennt der Vortrag?", [
  ["Der Budget-Alert schickt höchstens eine E-Mail – die VMs laufen weiter und werden weiter verrechnet.", true],
  ["Laufende VMs und nicht angehängte Disks sind typische Kostenfallen.", true],
  ["Besser ist, den Aufbau zu skripten, damit man ihn löschen und am Montag wieder aufbauen kann.", true],
  ["Beim Erreichen der 100 € stoppt Azure automatisch alle VMs.", false, "Genau das kann man nicht einstellen."],
  ["Im FH-Tenant entstehen grundsätzlich keine Kosten.", false]
], "Jedes Jahr gehen so ohne Nutzen schnell 100 € oder mehr verloren."),
M("itfb2-3", "vo2-rules", "Ein Start-up betreibt seinen Dienst auf einer einzigen, immer größer gemachten VM. Als sie ausfällt, versucht ein Admin zwei Tage lang, sie zu reparieren. Was hätte das Start-up laut den Geboten der Cloud anders machen sollen?", [
  ["Horizontal skalieren: mehrere kleine Maschinen, die dasselbe tun, statt einer großen (scale out, not up).", true],
  ["Den Server nicht pflegen und reparieren, sondern einfach durch einen neuen ersetzen (cattle, not pets).", true],
  ["Auf eine kurze MTTR achten: Entscheidend ist, wie schnell der Dienst wieder läuft.", true],
  ["Davon ausgehen, dass jederzeit alles ausfallen kann.", true],
  ["Die VM noch größer machen, damit sie nicht mehr ausfällt.", false, "Eine große Maschine erhöht die Auswirkung und die MTTR."]
], ""),
M("itfb2-4", "vo2-fall", "Ein Entwicklerteam plant seine verteilte App mit diesen Annahmen: Das Netz fällt nie aus, Antworten kommen sofort, Datentransfer zwischen Clouds kostet nichts, und der eine Admin bleibt für immer. Was ist dazu richtig?", [
  ["Alle vier Annahmen gehören zu den Fallacies of Distributed Computing – sie sind falsch.", true],
  ["Datentransfer kostet Geld, etwa als Egress-Gebühren.", true],
  ["Es gibt mehrere Administratoren, und einer kann auch kündigen.", true],
  ["„Die Latenz ist null“ stimmt in der Cloud, weil die Netze so gut ausgebaut sind.", false],
  ["Die Fallacies gelten nur für das eigene Firmennetz, nicht für die Netze der Cloud-Anbieter.", false, "Sie gelten für Netzwerke allgemein."]
], ""),
M("itfb2-5", "vo2-law", "Eine österreichische Behörde will ein Bürgerportal mit sensiblen Daten bei einem US-Hyperscaler in dessen EU-Rechenzentrum hosten und argumentiert: „Die Daten liegen ja in Europa.“ Was antwortet man nach dem Vortrag?", [
  ["Das betrifft nur die Datenresidenz – souverän sind die Daten deshalb nicht.", true],
  ["Durch den CLOUD Act kann die US-Regierung die Daten vom Anbieter verlangen, auch aus dem EU-Rechenzentrum.", true],
  ["Microsoft Frankreich konnte unter Eid nicht garantieren, dass Daten nicht an ausländische Behörden gehen.", true],
  ["Europäische Anbieter wie IONOS, STACKIT oder OVHcloud wären eine Alternative, die man prüfen kann.", true],
  ["Eine EU Data Boundary macht den CLOUD Act für diesen Anbieter unwirksam.", false, "Der Anbieter unterliegt weiter US-Recht."]
], "Gedankenexperiment aus dem Vortrag: ID Austria bei Microsoft."),
M("itfb2-6", "vo2-risk", "Ein Unternehmen hat 500 TB Daten in Azure und will wegen eines günstigeren Angebots zu AWS wechseln. Dazu fällt am selben Tag ein großer AWS-Dienst aus. Welche Aussagen passen?", [
  ["Das Verschieben von 500 TB verursacht Egress-Kosten – ein Grund für Lock-in.", true],
  ["Proprietäre PaaS- und Serverless-Dienste erschweren den Wechsel zusätzlich.", true],
  ["Bei einem Ausfall eines großen Anbieters sind tausende Kunden gleichzeitig betroffen.", true],
  ["Der EU Data Act verlangt, dass Wechselentgelte bis 2027 abgeschafft werden.", true],
  ["Eine Exit-Strategie plant man am besten erst, wenn man wechseln will.", false, "Vom ersten Tag an."]
], ""),
/* ================= V3 · Vorlesung 13.10. (nur gesprochenes Skript) ================= */
M("itfb3-1", "vo3-az", "Ein Grazer Onlineshop läuft auf drei VMs in Austria East, alle in Zone 1, ohne Load Balancer. In Zone 1 fällt die Kühlung aus. Was ist dazu laut Vortrag richtig?", [
  ["Alle drei VMs sind betroffen – sie hätten auf verschiedene Zonen verteilt werden müssen.", true],
  ["Ein Load Balancer vor VMs in verschiedenen Zonen hätte die Anfragen an die laufenden VMs geschickt.", true],
  ["Die Daten zwischen den VMs muss das Team selbst replizieren – die Zonen sind nur in Strom, Kühlung und Netz unabhängig.", true],
  ["Azure hätte die VMs automatisch in andere Zonen verschoben, weil VMs zonenredundant sind.", false, "VMs sind zonal."],
  ["Drei VMs sind immer ausfallsicher, egal in welcher Zone.", false]
], "Typischer Fehler laut Vortrag."),
M("itfb3-2", "vo3-pair", "Ein Unternehmen betreibt seine Anwendung in West Europe. Die Geschäftsführung fragt: „Wenn ganz Amsterdam ausfällt – sind wir dann automatisch in North Europe?“ Was antwortet man?", [
  ["Nein – die Daten in der Partnerregion muss man selbst einrichten und dafür bezahlen.", true],
  ["Es ist eine Designentscheidung: Man wägt den unwahrscheinlichen Regionsausfall gegen die Kosten ab.", true],
  ["North Europe ist laut Folie die Partnerregion von West Europe.", true],
  ["Das Paar wurde von Microsoft festgelegt, nicht vom Unternehmen.", true],
  ["Ja, alle Dienste werden automatisch und kostenlos in die Partnerregion repliziert.", false]
], "Automatische Replikation gibt es nur für einige Services."),
M("itfb3-3", "vo3-region", "Ein Start-up aus Wien mit Kunden fast nur in Österreich will DSGVO-konform arbeiten und überlegt eine Region in Amerika, weil dort ein Kollege sitzt. Welche Aussagen passen zum Vortrag?", [
  ["Man wählt die Region nahe bei den Kunden – das ist netzwerktechnisch besser.", true],
  ["DSGVO-Konformität und Compliance-Vorgaben sprechen für eine Region in Europa.", true],
  ["Wo der Kollege sitzt, ist kein Kriterium aus dem Vortrag.", true],
  ["Beim Anlegen jeder Ressource muss man die Region angeben.", true],
  ["Rechenzentren in Europa und Amerika haben immer exakt dieselben Compliance-Vorgaben.", false, "Teilweise andere."]
], ""),
M("itfb3-4", "vo3-pue", "Ein Rechenzentrum hat 90.000 Server mit je 500 W, die das ganze Jahr voll laufen, und einen PUE von 1,5. Welche Aussagen stimmen?", [
  ["Die Server allein brauchen 90.000 × 500 W × 8.760 h = 394,2 GWh pro Jahr.", true],
  ["Mit PUE 1,5 braucht die ganze Anlage 591,3 GWh pro Jahr.", true],
  ["Das liegt in einer ähnlichen Größenordnung wie der Haushaltsstrom einer Stadt mit 300.000 Einwohnern (525 GWh).", true],
  ["Mit WUE 0,5 L/kWh ergeben die 394 GWh rund 197 Millionen Liter Wasser pro Jahr.", true],
  ["Ein PUE von 1,5 bedeutet, dass nur 1,5 % des Stroms in die IT gehen.", false]
], ""),
M("itfb3-5", "vo3-rg", "Eine Studentin legt in ihrer Übungs-Resource-Group eine VM in West Europe, eine Datenbank in North Europe und einen Storage Account an. Danach klickt sie versehentlich „Delete Resource Group“. Was ist richtig?", [
  ["Dass die Ressourcen in verschiedenen Regionen liegen, war erlaubt.", true],
  ["Durch das Löschen der Resource Group sind alle Ressourcen darin gelöscht.", true],
  ["Es gibt keinen Papierkorb – die Datenbank ist unwiederbringlich weg.", true],
  ["Die Ressourcen bleiben bestehen und landen ohne Resource Group in der Subscription.", false, "Ohne Resource Group keine Ressource."],
  ["Azure stellt gelöschte Resource Groups automatisch nach 30 Tagen wieder her.", false]
], "„Damit muss man leben.“"),
M("itfb3-6", "vo3-green", "Firma A kauft Zertifikate und zahlt einem Waldbesitzer, damit er nicht rodet, und nennt sich „carbon neutral“. Firma B entnimmt jedes Jahr so viel CO₂ aus der Atmosphäre, wie sie ausstößt. Was gilt laut Vortrag?", [
  ["Firma B ist Net Zero.", true],
  ["Firma A pflanzt damit keine neuen Bäume und entnimmt kein CO₂ – sie wirkt am Papier grün.", true],
  ["Würde Firma B mehr entnehmen, als sie ausstößt, wäre sie carbon negative.", true],
  ["Firma A ist automatisch Net Zero.", false],
  ["Net Zero heißt, dass Firma B gar kein CO₂ mehr ausstößt.", false, "Es gibt weiter Emissionen, sie werden durch Entnahme ausgeglichen."]
], ""),

/* ---- V1 · Vorlesung 28.09. (Fallfragen) ---- */
M("itfb1-1", "vo1-pa", "Eine Grazer Firma rechnet: Ein Server kostet in-house 1 € pro Stunde. Ihr Workload braucht in der Spitze 10 Server, im Durchschnitt 2. Die Cloud verlangt 3 € pro Server-Stunde. Was ist dazu laut V1 richtig?", [
  ["p/a ist 5.", true],
  ["Die Cloud darf hier bis zu fünfmal so teuer sein wie in-house.", true],
  ["Mit c/d = 3 ist die Cloud in diesem Fall günstiger.", true],
  ["Weil die Cloud pro Stunde teurer ist, lohnt sie sich nie.", false, "Die Cloud darf pro Einheit teurer sein, solange c/d < p/a."],
  ["Bei konstanter Last von 10 Servern wäre die Cloud noch günstiger.", false, "Dann wäre p/a = 1."]
], "c/d = 3 < p/a = 5."),
M("itfb1-2", "vo1-sla", "Ein Webshop braucht gleichzeitig App Service (99,95 %), eine SQL-Datenbank (99,99 %) und Storage (99,9 %). Was ist laut V1 richtig?", [
  ["Die drei Werte werden multipliziert, weil alle gebraucht werden.", true],
  ["Das Gesamt-SLA ist schlechter als 99,9 %.", true],
  ["Läge der ganze Shop zusätzlich redundant in einer zweiten Region, stiege die Verfügbarkeit.", true],
  ["Das Gesamt-SLA ist 99,99 %, weil man den besten Wert nimmt.", false],
  ["Das SLA ist eine Messung der tatsächlichen Ausfälle.", false, "Eine vertragliche Garantie."]
], "≈ 99,84 %, rund 14 Stunden pro Jahr."),
M("itfb1-3", "vo1-shared", "Ein Start-up betreibt seinen Shop auf einer Azure-VM mit eigenem SQL Server und speichert Kundendaten in Outlook und OneDrive. Was gilt laut V1?", [
  ["Die Sicherheitspatches für das Betriebssystem der VM muss das Start-up selbst einspielen.", true],
  ["Die VM mit eigenem SQL Server ist IaaS.", true],
  ["Für die Kundendaten in Outlook ist das Start-up verantwortlich.", true],
  ["Um das physische Netzwerk und die physischen Hosts kümmert sich Microsoft.", true],
  ["Weil Outlook SaaS ist, verwaltet Microsoft auch die Verantwortung für die Daten.", false, "Daten und Zugriff sind immer grün – Kunde."]
], ""),
M("itfb1-4", "vo1-virt", "Ein Webshop läuft auf einem Bare-Metal-Server, der für den Abend-Peak gekauft wurde. Nachts ist kaum Last. Das Team überlegt, Bestellbestätigungen und Bildverkleinerung als Azure Functions umzusetzen. Was ist laut V1 richtig?", [
  ["Der Server ist die meiste Zeit überdimensioniert – man zahlt für Leistung, die man nicht braucht.", true],
  ["Die Bestellbestätigung kann über einen HTTP-Trigger laufen.", true],
  ["Das Verkleinern hochgeladener Bilder kann ein Blob-Upload auslösen.", true],
  ["Ohne Aufrufe entstehen für die Functions in der Public Cloud keine Kosten.", true],
  ["Functions haben keine Grenzen – Cold Starts und Laufzeitlimits gibt es nicht.", false]
], "Scale to Zero."),
M("itfb1-5", "vo1-benefit", "Eine Firma betreibt ihre App auf einer einzigen großen VM. Sie fällt wegen eines Netzwerkproblems aus. Die Daten sind repliziert, aber jemand hat vor zwei Wochen versehentlich Dateien überschrieben. Was gilt laut V1?", [
  ["Die eine große VM war ein Single Point of Failure.", true],
  ["Mit horizontalem Skalieren (mehrere kleine Instanzen) hätten andere Instanzen den Ausfall kompensiert.", true],
  ["Replikation allein bringt die Dateien von vor zwei Wochen nicht automatisch zurück.", true],
  ["Dafür bräuchte die Firma ein Backup, für das sie sich bewusst entscheiden und bezahlen muss.", true],
  ["Vertikales Skalieren hätte den Ausfall verhindert.", false, "Die App bliebe auf derselben einen Maschine."]
], "Replikation ≠ Backup."),
M("itfb1-6", "vo1-gran", "Lisa isst jeden Arbeitstag mittags eine Pizza. Ihr Bruder lädt etwa zweimal im Monat die Familie in die Pizzeria ein (4 Pizzen, 7 im Monat). Was ist laut V1 richtig?", [
  ["Lisas Workload ist statisch mit p/a ≈ 1,4.", true],
  ["Für Lisa lohnt sich eher die eigene Ausstattung (on-premises).", true],
  ["Der Workload des Bruders ist unvorhersehbar mit p/a ≈ 17,1.", true],
  ["Für den Bruder darf der Anbieter bis zu 17-mal so viel verlangen.", true],
  ["Bei beiden lohnt sich ein eigener Pizzaofen gleich stark.", false]
], "Kostenvorteile entstehen aus dem Workload."),
/* ---- V5 · Vorlesung 27.11. Vormittag (Fallfragen) ---- */
M("itfb5-1", "vo5-state", "Ein Student fährt seine Übungs-VM jeden Abend mit „shutdown now“ im Betriebssystem herunter und wundert sich, dass die Rechnung trotzdem weiterläuft. Außerdem hat er Notizen auf Laufwerk D: (Temporary Storage) gespeichert. Welche Aussagen stimmen?", [
  ["Die VM bleibt nach dem Herunterfahren im OS auf dem Server alloziert, Compute wird weiter verrechnet.", true],
  ["Erst ein Stop im Portal (deallocated) beendet die Compute-Kosten.", true],
  ["Auch nach dem Deallocate kosten die Disks und eine Standard Public IP weiter.", true],
  ["Nach einem Deallocate und Neustart sind die Notizen auf D: wahrscheinlich weg, weil die VM meist auf einem anderen Server landet.", true],
  ["Laufwerk D: ist eine Managed Disk und deshalb sicher.", false, "Die Temp-Disk liegt im physischen Server."]
], ""),
M("itfb5-2", "vo5-size", "Ein Team soll für eine kleine Datenbank eine VM wählen. Im Angebot stehen Standard_E4as_v5 und Standard_D4s_v6. Welche Aussagen stimmen?", [
  ["Die E-Familie hat mit Faktor 8 viel RAM pro vCPU und passt zu Datenbanken.", true],
  ["Das „a“ bei E4as_v5 steht für einen AMD-Prozessor, D4s_v6 läuft auf Intel.", true],
  ["Beide haben 4 vCPUs.", true],
  ["D4s_v6 hat eine lokale Temp-Disk, weil ein „s“ im Namen steht.", false, "Die Temp-Disk zeigt das „d“."],
  ["Die Größe kann man später nie mehr ändern.", false, "Geht, braucht aber einen Neustart."]
], ""),
M("itfb5-3", "vo5-conn", "Ein Admin will drei Webserver verwalten, die nur private IPs haben. Bisher hat jede VM eine Public IP mit offenem Port 22. Welche Empfehlungen aus dem Vortrag passen?", [
  ["Azure Bastion: Zugriff im Browser nach Entra-Login, die VMs brauchen keine Public IP.", true],
  ["Ein gehärteter Jump Host in eigenem Subnetz, nur Port 22 von der Admin-IP, Weiterverbindung mit ssh -J.", true],
  ["Just-in-Time-Zugriff, der Port 22 nur auf Anfrage und zeitlich begrenzt öffnet.", true],
  ["Public IP mit offenem Port 22 auf jeder VM ist für den Produktivbetrieb der beste Weg.", false, "Nur für schnelle Tests."],
  ["Mit der Developer-SKU von Bastion können drei Admins gleichzeitig arbeiten.", false, "Nur eine Verbindung gleichzeitig."]
], ""),
M("itfb5-4", "vo5-vnet", "Eine Firma plant ein VNet 10.0.0.0/16 mit einem Subnetz 10.0.1.0/26 für Webserver. Eine neue VM ohne Public IP soll Updates aus dem Internet laden. Welche Aussagen stimmen?", [
  ["Im /26 bleiben nach den 5 reservierten Adressen 59 nutzbar.", true],
  ["10.0.1.1 ist das Default Gateway, 10.0.1.2 und 10.0.1.3 gehören zum Azure-DNS.", true],
  ["Ohne expliziten Outbound-Weg kommt die VM nicht ins Internet, bevorzugt ist ein NAT Gateway.", true],
  ["Über das NAT Gateway kann man die VM auch von außen erreichen.", false, "Nur ausgehend."],
  ["Das VNet kann sich über mehrere Regionen spannen.", false]
], ""),
M("itfb5-5", "vo5-nsg", "An einer VM hängt eine NSG mit „100 Allow RDP 3389“. Ein Kollege hängt zusätzlich eine NSG mit nur den Default-Regeln an die Netzwerkkarte. Danach kommt RDP aus dem Internet nicht mehr durch. Welche Aussagen erklären das?", [
  ["Hängen an Subnetz und NIC NSGs, müssen beide den Verkehr erlauben.", true],
  ["In der NIC-NSG greift für RDP aus dem Internet DenyAllInBound.", true],
  ["Empfohlen ist eine NSG pro Subnetz statt Subnetz- und NIC-NSG zu kombinieren.", true],
  ["Mit Effective security rules an der NIC sieht man das kombinierte Ergebnis.", true],
  ["Die NIC-NSG wird ignoriert, sobald eine Subnetz-NSG existiert.", false]
], ""),
M("itfb5-6", "vo5-dns", "Drei VNets: Spoke A und Spoke C sind jeweils mit dem Hub B gepeert. Eine VM in A soll eine VM in C erreichen. Welche Aussagen stimmen?", [
  ["Ohne weitere Maßnahmen klappt es nicht, weil Peering nicht transitiv ist.", true],
  ["Man kann A und C direkt peeren.", true],
  ["Oder der Verkehr läuft über eine NVA im Hub, die IP Forwarding braucht, mit UDRs in den Spokes.", true],
  ["Dass A und C sich nicht sehen, kann sogar gewollt sein, damit alles über die zentrale Firewall läuft.", true],
  ["Peering geht nur innerhalb einer Region und einer Subscription.", false]
], ""),
/* ---- V6 · Vorlesung 27.11. Nachmittag (Fallfragen) ---- */
M("itfb6-1", "vo6-route", "Eine VM im Subnetz 10.10.1.0/24 sendet an 10.10.2.5. In der Route Table gibt es die System Routes 10.10.0.0/16 (Virtual network), 0.0.0.0/0 (Internet), 10.0.0.0/8 (None) und die UDR 10.10.2.0/24 → Virtual appliance. Welche Aussagen stimmen?", [
  ["Der Traffic geht über die Virtual Appliance, weil /24 das längste passende Präfix ist.", true],
  ["Auch 10.10.0.0/16, 10.0.0.0/8 und 0.0.0.0/0 passen, verlieren aber.", true],
  ["Ein Ziel 10.10.5.4 ginge dagegen direkt über Virtual network.", true],
  ["Der Traffic wird verworfen, weil 10.0.0.0/8 None ist.", false],
  ["Die Reihenfolge in der Route Table entscheidet.", false]
], ""),
M("itfb6-2", "vo6-route", "Ein Backend-Subnetz soll nicht direkt ins Internet. Der Admin legt eine Route Table mit 0.0.0.0/0 → Virtual appliance an. Welche Aussagen stimmen?", [
  ["Die Route Table muss dem Backend-Subnetz zugeordnet werden.", true],
  ["Die System Route 0.0.0.0/0 → Internet wird für dieses Subnetz Invalid.", true],
  ["Aller Internetverkehr des Backends läuft danach durch die Firewall.", true],
  ["Die Route Table gilt automatisch für das ganze VNet.", false, "Zuordnung pro Subnetz."],
  ["Bei gleichem Präfix gewinnt die System Route.", false]
], ""),
M("itfb6-3", "vo6-req", "Ein Webshop mit Bezahlsystem und ein interner Fileserver sollen abgesichert werden. Die Geschäftsführung fragt, wer die Ziele festlegt und welche realistisch sind. Welche Aussagen passen zum Vortrag?", [
  ["RPO und RTO legt das Business fest, nicht die IT.", true],
  ["Für das Bezahlsystem ist ein RPO im Minutenbereich sinnvoll, für den Fileserver reicht eher ein Arbeitstag.", true],
  ["Für ein RPO von Minuten reicht Azure VM Backup nicht, dafür braucht es Replikation oder Log-Backups.", true],
  ["Je kleiner RPO und RTO, desto teurer – es ist eine Kosten-Nutzen-Abwägung.", true],
  ["Ein RPO von 5 Minuten schafft die Standard Policy von Azure VM Backup.", false, "Bestes RPO dort: 24 h."]
], ""),
M("itfb6-4", "vo6-repl", "Eine Firma macht jeden Sonntag ein Full Backup und an den anderen Tagen inkrementelle Backups. Am Freitag soll der Stand von Donnerstag wiederhergestellt werden, das Backup vom Mittwoch ist aber beschädigt. Welche Aussagen stimmen?", [
  ["Für den Restore braucht man Full + alle Inkremente bis Donnerstag.", true],
  ["Weil das Mittwochs-Glied fehlt, ist der Restore auf Donnerstag nicht mehr möglich.", true],
  ["Mit differenziellen Backups bräuchte man nur Full + das Donnerstags-Backup.", true],
  ["Darum gilt: Backups regelmäßig testweise wiederherstellen (0 Fehler beim Restore-Test).", true],
  ["Ein inkrementelles Backup enthält immer alle Änderungen seit dem letzten Full.", false, "Das ist differenziell."]
], ""),
M("itfb6-5", "vo6-prot", "Ein Angreifer hat Admin-Rechte auf eine Subscription erlangt und will vor der Verschlüsselung die Backups im Recovery Services Vault löschen. Welche Maßnahmen helfen?", [
  ["Enhanced Soft Delete: Gelöschte Backups bleiben 14 bis 180 Tage wiederherstellbar.", true],
  ["Ein Immutable Vault verhindert das Löschen und Verkürzen der Retention.", true],
  ["Multi-User Authorization: kritische Aktionen brauchen eine zweite Person über einen Resource Guard in einer anderen Subscription.", true],
  ["Eine unveränderbare oder Offline-Kopie nach 3-2-1-1-0.", true],
  ["Die Replik im zweiten Rechenzentrum, weil sie nie mitverändert wird.", false]
], ""),
/* ---------- V7 · Infrastructure as Code (Vorlesung 27.11., Abschnitt 4) ---------- */
M("itfb7-1", "vo7-decl", "Ein Admin hat ein Bash-Skript, das mit der Azure CLI eine Resource Group, ein VNet und drei VMs anlegt. Nach der zweiten VM bricht die Verbindung ab. Er startet das Skript neu. Welche Aussagen passen zum Vortrag?", [
  ["Das Skript ist imperativ: Es läuft stur von oben nach unten und kennt den Ausgangszustand nicht.", true],
  ["Weil die create-Befehle der CLI PUT verwenden, laufen die bereits erledigten Schritte in der Regel ohne Fehler noch einmal durch.", true],
  ["Mit Bicep oder Terraform würde das Werkzeug vorher den State prüfen und nur die fehlende VM anlegen.", true],
  ["Wäre das Skript in Az PowerShell mit New-Az… geschrieben, bräche es beim ersten bereits vorhandenen Objekt typischerweise mit einem Fehler ab.", true],
  ["Die Azure CLI merkt sich automatisch, bis wohin das Skript gekommen ist, und setzt dort fort.", false]
], ""),
M("itfb7-2", "vo7-idem", "In einem Team ist das Webshop-VNet in Terraform beschrieben. Eine Kollegin öffnet am Freitag „nur schnell“ im Portal einen Port in der NSG. Am Montag läuft die Pipeline mit terraform plan und apply. Welche Aussagen stimmen?", [
  ["Die Portal-Änderung ist Drift.", true],
  ["Der Plan zeigt die Abweichung zwischen Code und tatsächlichem Zustand.", true],
  ["Das Apply setzt die NSG auf den Stand im Code zurück, der Port ist danach wieder zu.", true],
  ["Richtig wäre gewesen, den Port im Code zu ändern und per Pull Request freigeben zu lassen.", true],
  ["Terraform schreibt die Portal-Änderung automatisch in die .tf-Datei zurück.", false]
], ""),
M("itfb7-3", "vo7-modes", "In der Resource Group rg-shop liegen ein Storage Account, eine VM und eine händisch angelegte Test-Datenbank. Das Bicep-Template enthält nur Storage Account und VM. Es wird mit az deployment group create im Default-Modus deployt. Welche Aussagen stimmen?", [
  ["Der Default-Modus ist Incremental: Die Test-Datenbank bleibt bestehen.", true],
  ["Im Modus Complete würde die Test-Datenbank gelöscht.", true],
  ["Microsoft empfiehlt Complete nicht mehr; ein Deployment Stack merkt sich stattdessen, welche Ressourcen ihm gehören.", true],
  ["Im Default-Modus wird alles gelöscht, was nicht im Template steht.", false],
  ["Die händisch angelegte Datenbank wird automatisch ins Template übernommen.", false]
], ""),
M("itfb7-4", "vo7-tf", "Ein Start-up will heute in Azure starten, schließt aber nicht aus, später auch AWS zu nutzen. Es fragt, ob es Bicep oder Terraform/OpenTofu nehmen soll. Welche Aussagen passen zum Vortrag?", [
  ["Mit Terraform oder OpenTofu fällt ein späterer Plattformwechsel leichter.", true],
  ["Die Terraform-Dateien für Azure lassen sich trotzdem nicht 1:1 auf AWS übernehmen, weil sich die APIs unterscheiden.", true],
  ["Bicep ist die bessere Wahl, weil es auch AWS unterstützt.", false],
  ["Terraform braucht für jede Plattform eine eigene Sprache.", false, "Die Sprache HCL ist überall gleich."],
  ["OpenTofu kann keine Azure-Ressourcen anlegen.", false]
], ""),
/* ---------- V8 · App Services (Foliensatz GL 7) ---------- */
M("itfb8-1", "vo8-scale", "Ein Online-Shop läuft auf einem Basic-Plan (B1). Zu Weihnachten soll er automatisch mitwachsen, und neue Versionen sollen ohne Downtime über einen Staging-Slot live gehen. Welche Aussagen stimmen?", [
  ["Basic bietet weder Autoscale noch Deployment Slots.", true],
  ["Ein Wechsel auf Standard (Scale up) bringt Autoscale und bis zu 5 Slots.", true],
  ["Autoscale-Regeln können nach CPU, Speicher oder HTTP-Requests und nach Zeitplan skalieren.", true],
  ["Man darf nicht vergessen, nach dem Ansturm wieder zu skalieren (Scale in).", true],
  ["Mit Basic kann man einfach die Instanzzahl per Autoscale auf 20 erhöhen.", false]
], ""),
M("itfb8-2", "vo8-kv", "Eine Node.js-App liest ihr Datenbank-Passwort bisher aus einer App Setting im Klartext. Es soll künftig im Key Vault liegen. Welche Schritte passen zur Folie?", [
  ["Die system-assigned Managed Identity der App einschalten (az webapp identity assign).", true],
  ["Der Identität die Rolle Key Vault Secrets User auf den Vault der eigenen Umgebung geben.", true],
  ["Die App Setting auf @Microsoft.KeyVault(SecretUri=…) umstellen – der Code liest weiter process.env.DB_PASSWORD.", true],
  ["Der App die Rolle Key Vault Administrator geben, damit sicher alles funktioniert.", false],
  ["Das Passwort zusätzlich in die server.js schreiben, falls der Vault ausfällt.", false]
], ""),
M("itfb8-3", "vo8-slot", "Production und Staging haben je eine eigene Datenbank. Nach dem Swap stellt das Team fest, dass Production jetzt auf die Staging-Datenbank schreibt. Welche Aussagen stimmen?", [
  ["Die Connection String war nicht als Deployment Slot Setting (sticky) markiert und ist mitgewandert.", true],
  ["Custom Domains und Managed Identities wären ebenfalls mitgewandert.", false, "Die bleiben beim Slot."],
  ["Das passiert nur bei Auto Swap.", false],
  ["Swaps lassen sich grundsätzlich nicht rückgängig machen.", false, "Man kann zurückswappen."],
  ["Die Datenbank wurde beim Swap kopiert.", false]
], ""),
M("itfb8-4", "vo8-ai", "Seit einer Stunde melden Kundinnen Fehler im Checkout. Die App hat Application Insights per Autoinstrumentierung und eine Diagnostic Setting zu Log Analytics. Welche Schritte helfen?", [
  ["Unter Failures die fehlgeschlagenen Requests und Exceptions gruppiert ansehen.", true],
  ["Per Transaction search eine fehlerhafte Anfrage über die operation_Id End-to-End verfolgen.", true],
  ["In KQL requests | where success == false | summarize count() by name, resultCode abfragen.", true],
  ["Künftig einen Alert auf Http5xx > 10 in 5 Minuten mit Action Group und Owner anlegen.", true],
  ["Im Log Stream nachsehen, was in Log Analytics gespeichert ist.", false, "Der Log Stream ist lokal, nichts geht nach Log Analytics."]
], ""),
M("itfb8-5", "vo8-net", "Ein Frontend (öffentliche Web-App) soll eine Backend-API aufrufen, die aus dem Internet nicht erreichbar sein darf. Welche Konfiguration passt zum Szenario der Folie?", [
  ["Das Backend bekommt einen Private Endpoint und „Public network access: disabled“.", true],
  ["Das Frontend bekommt VNet Integration in ein eigenes, leeres, an Microsoft.Web/serverFarms delegiertes Subnetz.", true],
  ["Eine private DNS-Zone privatelink.azurewebsites.net wird mit dem VNet verknüpft.", true],
  ["Das Frontend braucht für den Aufruf einen Private Endpoint, weil das Outbound ist.", false, "Outbound = VNet Integration."],
  ["VNet Integration am Backend macht es aus dem VNet erreichbar.", false]
], "")
];
(X.itinf = X.itinf || []).push({ id: "itinf-mc-faelle", questions });
})();
