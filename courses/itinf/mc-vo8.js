/* ITINF-GL · Quick-Test-Fragen V8 (Foliensatz GL 7 „App Services“, noch ohne Vortragsskript)
   Mehrfachauswahl, 5 Antworten, 1 bis 5 richtig. Inhalte aus den Folien (Kevin wollte Stoff UND Fragen dazu).
   Helfer M kommt aus mc-v1.js (window.ITINF_M). */
(function () {
const M = window.ITINF_M, X = window.STUDYOS_EXT = window.STUDYOS_EXT || {}; if (!M) return;
const questions = [
/* ---- App Service & Plan ---- */
M("itn8-1", "vo8-plan", "Welche Aussagen zum App Service Plan stimmen?", [
  ["Er ist ein Satz Compute-Ressourcen, auf dem App-Service-Apps laufen.", true],
  ["Seine Größe bestimmt nur den Preis, nicht die Features.", false],
  ["Er ist die Abrechnungseinheit.", true],
  ["Pro Plan darf genau eine App laufen.", false],
  ["Jede zusätzliche App im Plan erhöht den Preis.", false]
], ""),
M("itn8-2", "vo8-plan", "Fünf Web-Apps laufen in einem gemeinsamen App Service Plan. Was stimmt?", [
  ["Sie teilen sich die Hardware-Ressourcen.", true],
  ["Das ist kostengünstiger als fünf eigene Pläne.", true],
  ["Ein überlasteter Plan kann zu Downtime aller Apps führen.", true],
  ["Jede App hat garantiert eigene, getrennte Hardware.", false],
  ["Der Preis ist fünfmal so hoch wie bei einer App.", false]
], ""),
M("itn8-3", "vo8-plan", "Was unterscheidet PaaS (App Service) von IaaS (VM)?", [
  ["Bei App Service verwaltet Azure die darunterliegenden VMs.", true],
  ["App Service bietet automatisches Skalieren.", true],
  ["App Service unterstützt Continuous Deployment.", true],
  ["Bei IaaS muss man das Management der VMs selbst erledigen.", true],
  ["App Service ist Platform as a Service.", true]
], ""),
M("itn8-4", "vo8-plan", "Was gilt beim Anlegen einer App Service App?", [
  ["Der Name muss eindeutig sein.", true],
  ["Die App ist unter <name>.azurewebsites.net erreichbar.", true],
  ["Man kann nur Code veröffentlichen, keine Container.", false],
  ["App Service läuft ausschließlich unter Windows.", false],
  ["Die Region muss immer West Europe sein.", false, "Die Region möglichst nah an den Nutzern."]
], ""),
/* ---- Tiers & Scaling ---- */
M("itn8-5", "vo8-scale", "Welche Features gibt es schon im Tier Basic?", [
  ["Dedizierte Compute-Ressourcen", true],
  ["Custom Domain mit TLS", true],
  ["Always On", true],
  ["VNet Integration und Private Endpoints", true],
  ["Autoscale", false, "Erst ab Standard."]
], ""),
M("itn8-6", "vo8-scale", "Welche Aussagen zum Tier Standard stimmen?", [
  ["Er ist nur zum Lernen gedacht und hat shared Compute.", false],
  ["Er erlaubt bis zu 30 Instanzen.", false, "Bis zu 10."],
  ["Er bietet Autoscale.", true],
  ["Er bietet bis zu 5 Deployment Slots.", true],
  ["Er bietet bis zu 20 Deployment Slots.", false]
], ""),
M("itn8-7", "vo8-scale", "Welche Aussagen zu Free und Shared stimmen?", [
  ["Beide nutzen shared Compute.", true],
  ["Shared gibt es nur für Windows.", true],
  ["Shared erlaubt eine Custom Domain, aber ohne TLS.", true],
  ["Beide bieten Deployment Slots.", false],
  ["Free erlaubt bis zu 10 Instanzen.", false]
], ""),
M("itn8-8", "vo8-scale", "Welcher Tier läuft als App Service Environment v3 in Ihrem eigenen VNet?", [
  ["Isolated v2", true],
  ["Premium v3/v4", false],
  ["Standard", false],
  ["Basic", false],
  ["Shared", false]
], ""),
M("itn8-9", "vo8-scale", "Welche Aussagen zu Scale up und Scale out stimmen?", [
  ["Scale up bedeutet, den App Service Plan zu ändern.", true],
  ["Scale up bringt mehr Hardware und mehr Features.", true],
  ["Scale out erhöht die Anzahl der VM-Instanzen.", true],
  ["Scale out geht manuell oder per Autoscale.", true],
  ["Scale up fügt weitere Instanzen hinzu.", false]
], ""),
M("itn8-10", "vo8-scale", "Was kann eine Autoscale-Regel als Aktion auslösen?", [
  ["VMs hinzufügen oder entfernen", true],
  ["E-Mail-Benachrichtigungen", true],
  ["Webhooks für externe Automatisierung (Runbook, Function, Logic App, PagerDuty)", true],
  ["Einen Slot-Swap in Production", false],
  ["Das Löschen des Key Vaults", false]
], ""),
M("itn8-11", "vo8-scale", "Wonach kann man Autoscale konfigurieren?", [
  ["Nach CPU-Prozent", true],
  ["Nach Speicher-Prozent", true],
  ["Nach HTTP-Requests", true],
  ["Nach einem Zeitplan (Wochentage, Wochenenden, Uhrzeiten, Feiertage)", true],
  ["Mehrere Regeln lassen sich kombinieren, auch Metriken mit Zeitplänen.", true]
], ""),
M("itn8-12", "vo8-scale", "Woran soll man bei Autoscale laut Folie unbedingt denken?", [
  ["An Scale in", true],
  ["An einen Deployment Stack", false],
  ["An die Custom Domain", false],
  ["An die Node.js-Version", false],
  ["An den Instrumentation Key", false]
], ""),
/* ---- Node.js ---- */
M("itn8-13", "vo8-node", "Was gilt für eine Node.js-App auf App Service?", [
  ["Sie muss auf process.env.PORT hören.", true],
  ["Application Insights führt beim Deployment npm install aus.", false, "Das macht Oryx."],
  ["Ohne Startup Command wird mit npm start gestartet.", true],
  ["App Settings muss man selbst aus einer Datei settings.json einlesen.", false, "Sie kommen als process.env an."],
  ["Der Port muss fest auf 3000 eingestellt sein.", false]
], ""),
M("itn8-14", "vo8-node", "Was macht az webapp up -g rg-webapps -n my-node-app --runtime \"NODE:24-lts\" --sku B1?", [
  ["Es deployt das aktuelle Verzeichnis als Web-App.", true],
  ["Es nutzt die Node.js-24-LTS-Runtime.", true],
  ["Es verwendet einen Basic-Plan (B1).", true],
  ["Es legt einen Key Vault an.", false],
  ["Es aktiviert Autoscale.", false, "Basic hat kein Autoscale."]
], ""),
/* ---- Konfiguration ---- */
M("itn8-15", "vo8-conf", "Welche Aussagen zu App Settings stimmen?", [
  ["Sie sind Key/Value-Paare, die als Umgebungsvariablen in die App kommen.", true],
  ["Sie werden verschlüsselt gespeichert.", true],
  ["Eine Änderung startet die App neu.", true],
  ["Sie überschreiben lokale Defaults wie .env pro Umgebung.", true],
  ["Sie können als Deployment Slot Setting (sticky) markiert werden.", true]
], "Alle fünf stimmen."),
M("itn8-16", "vo8-conf", "Welche Empfehlungen gibt die Folie zu den General Settings?", [
  ["Always On für Produktion einschalten", true],
  ["HTTPS only einschalten", true],
  ["Minimum TLS 1.2 oder höher", true],
  ["Session affinity (ARR) für zustandslose Apps ausschalten", true],
  ["Basic auth (FTP/SCM) einschalten, damit GitHub deployen kann", false, "Ausschalten – Entra ID / GitHub OIDC."]
], ""),
M("itn8-17", "vo8-conf", "Was unterscheidet Connection Strings von App Settings?", [
  ["Connection Strings sind typisiert (SQL Server, MySQL, Custom …).", true],
  ["Connection Strings werden nie an die App übergeben.", false],
  ["Connection Strings gibt es nur unter Windows.", false],
  ["Connection Strings sind unverschlüsselt.", false],
  ["Connection Strings müssen im Code stehen.", false]
], ""),
/* ---- Managed Identity & Key Vault ---- */
M("itn8-18", "vo8-kv", "Welche Aussagen zu Managed Identities stimmen?", [
  ["Sie sind Identitäten in Microsoft Entra ID ohne Passwort zum Speichern oder Rotieren.", true],
  ["Die App holt Tokens von einem lokalen Endpoint (IDENTITY_ENDPOINT).", true],
  ["Berechtigungen kommen über Azure-RBAC-Rollenzuweisungen.", true],
  ["Man muss das Passwort alle 90 Tage manuell erneuern.", false],
  ["Sie funktionieren nur mit einem Zertifikat im Code.", false]
], ""),
M("itn8-19", "vo8-kv", "Welche Aussagen gelten für eine system-assigned Managed Identity?", [
  ["Sie gehört zu genau einer App (oder einem Slot).", true],
  ["Sie wird zusammen mit der App gelöscht.", true],
  ["Sie wird nicht in Deployment Slots geklont.", true],
  ["Sie kann mehreren Apps zugewiesen werden.", false, "Das kann die user-assigned."],
  ["Sie überlebt das Löschen der App.", false]
], ""),
M("itn8-20", "vo8-kv", "Was kann der Azure Key Vault speichern?", [
  ["Secrets wie Passwörter, Connection Strings und API-Keys bis 25 KB", true],
  ["RSA/EC-Keys, deren privater Schlüssel den Vault nie verlässt", true],
  ["TLS-Zertifikate mit automatischer Erneuerung", true],
  ["Ganze VM-Disks als Backup", false],
  ["Die Logs der App", false]
], ""),
M("itn8-21", "vo8-kv", "Welche Aussagen zum Key Vault stimmen?", [
  ["Die URI lautet https://<name>.vault.azure.net.", true],
  ["Der Name ist global eindeutig und 3 bis 24 Zeichen lang.", true],
  ["Jede Änderung überschreibt das Secret, alte Versionen sind weg.", false],
  ["Soft Delete hält Gelöschtes 14 bis 180 Tage.", false, "Das ist der Recovery Services Vault; Key Vault: 7–90 Tage."],
  ["Abgerechnet wird pauschal pro Monat und Nutzer.", false, "Pro Operation."]
], ""),
M("itn8-22", "vo8-kv", "Welche Aussagen zu Control Plane und Data Plane des Key Vaults stimmen?", [
  ["Die Control Plane läuft über den Azure Resource Manager.", true],
  ["Über die Control Plane legt man den Vault an und konfiguriert Netzwerk und Firewall.", true],
  ["Über die Data Plane liest und schreibt man Secrets, Keys und Zertifikate.", true],
  ["Mit RBAC kann Owner/Contributor des Vaults automatisch Secrets lesen.", false],
  ["Die Data Plane erreicht man über management.azure.com.", false, "Über <name>.vault.azure.net."]
], ""),
M("itn8-23", "vo8-kv", "Welche Key-Vault-Rolle bekommt die Managed Identity der Web-App nach Least Privilege?", [
  ["Key Vault Secrets User", true],
  ["Key Vault Administrator", false],
  ["Key Vault Secrets Officer", false],
  ["Owner", false],
  ["Key Vault Reader", false, "Liest nur Metadaten, keine Werte."]
], ""),
M("itn8-24", "vo8-kv", "Welche Aussagen zu Key-Vault-Berechtigungen stimmen?", [
  ["Azure RBAC ist das empfohlene Modell, Access Policies sind legacy.", true],
  ["Der Scope kann nur die ganze Subscription sein.", false],
  ["Rollen zuweisen darf jeder Key Vault Secrets User.", false],
  ["Neue Rollenzuweisungen wirken garantiert in der ersten Sekunde.", false, "Sie brauchen ein paar Minuten."],
  ["Key Vault Reader darf Secret-Werte lesen.", false]
], ""),
M("itn8-25", "vo8-kv", "DB_PASSWORD = @Microsoft.KeyVault(SecretUri=https://kv-demo.vault.azure.net/secrets/db-password/). Was stimmt?", [
  ["Im Code, Repository und in der Pipeline steht kein Secret.", true],
  ["Die App liest weiter process.env.DB_PASSWORD – keine Codeänderung nötig.", true],
  ["Die App holt per Managed Identity einen Token von Entra ID und liest damit das Secret.", true],
  ["Ohne Versionsangabe wird die neueste Version verwendet.", true],
  ["Das Secret wird dabei im Klartext in die App Setting geschrieben.", false]
], ""),
M("itn8-26", "vo8-kv", "Wann liest App Service eine Key-Vault-Referenz ohne Version neu?", [
  ["Innerhalb von 24 Stunden", true],
  ["Bei jeder Konfigurationsänderung", true],
  ["Bei jedem Neustart", true],
  ["Bei jedem einzelnen HTTP-Request", false],
  ["Nie", false]
], ""),
M("itn8-27", "vo8-kv", "Was gilt für das Lesen von Secrets mit dem Azure SDK statt einer Referenz?", [
  ["Man installiert @azure/identity und @azure/keyvault-secrets.", true],
  ["DefaultAzureCredential nutzt in Azure die Managed Identity und lokal az login.", true],
  ["Man kann damit zur Laufzeit lesen, Secrets schreiben und Keys/Zertifikate nutzen.", true],
  ["Die Folie empfiehlt, immer mit dem SDK zu starten.", false, "Mit Referenzen starten."],
  ["Man braucht dafür das Key-Vault-Passwort im Code.", false]
], ""),
/* ---- Slots ---- */
M("itn8-28", "vo8-slot", "Welche Vorteile von Deployment Slots nennt die Folie?", [
  ["Änderungen prüfen, bevor sie in Produktion gehen", true],
  ["Doppelte Rechenleistung in Production", false],
  ["Automatische Backups der Datenbank", false],
  ["Auto Swap, wenn keine Pre-Swap-Validierung nötig ist", true],
  ["Slots sind kostenlos im Free-Tier", false]
], ""),
M("itn8-29", "vo8-slot", "Was wandert beim Swap mit dem Inhalt mit?", [
  ["Node.js-Version, 32/64-Bit, WebSockets", true],
  ["Nicht-sticky App Settings und Connection Strings", true],
  ["Handler- und Path-Mappings", true],
  ["Custom Domain Names", false],
  ["Managed Identities", false]
], ""),
M("itn8-30", "vo8-slot", "Was bleibt beim Swap beim Slot?", [
  ["Custom Domains, nicht-öffentliche Zertifikate, TLS-Einstellungen", true],
  ["HTTPS only, IP-Restriktionen, CORS", true],
  ["Scale Settings und Always On", true],
  ["Managed Identities und VNet Integration", true],
  ["Settings, die auf _EXTENSION_VERSION enden", true]
], ""),
M("itn8-31", "vo8-slot", "Staging nutzt eine eigene Datenbank und einen eigenen Key Vault. Was ist zu tun, damit Production nach dem Swap nicht die Staging-DB verwendet?", [
  ["DB-Verbindung und Key-Vault-Referenz als „Deployment slot setting“ markieren", true],
  ["Den Swap per Auto Swap machen", false],
  ["Always On im Staging-Slot ausschalten", false],
  ["Die Custom Domain löschen", false],
  ["Nichts – Settings wandern nie mit", false]
], ""),
M("itn8-32", "vo8-slot", "Was gilt für die Anzahl der Deployment Slots?", [
  ["Free, Shared und Basic: keine", true],
  ["Standard: bis zu 5", true],
  ["Premium: bis zu 20", true],
  ["Isolated: bis zu 20", true],
  ["Basic: bis zu 3", false]
], ""),
M("itn8-33", "vo8-slot", "Traffic wird 75 % auf Production und 25 % auf einen Slot „New Feature“ verteilt. Was stimmt?", [
  ["Normalerweise geht der Traffic nur in den Production-Slot.", true],
  ["Die Gewichtung kann man manuell ändern.", true],
  ["So bekommt man Feedback zu einem Update, das noch nicht ganz fertig ist.", true],
  ["Das ist nur im Free-Tier möglich.", false],
  ["Dabei wird automatisch geswappt.", false]
], ""),
/* ---- Security ---- */
M("itn8-34", "vo8-sec", "Welche Maßnahmen nennt die Folie, um eine App Service App abzusichern?", [
  ["Authentifizierung einschalten (Default ist anonym)", true],
  ["Login über einen Drittanbieter-Identity-Provider", true],
  ["Ein TLS/SSL-Zertifikat für HTTPS", true],
  ["Eine priorisierte Allow/Deny-Liste für den Netzwerkzugriff", true],
  ["Secrets im Azure Key Vault", true]
], "Alle fünf stimmen."),
M("itn8-35", "vo8-sec", "Welche Aussagen zu Same-Origin Policy und CORS stimmen?", [
  ["Die Same-Origin Policy ist eine Browser-Sicherheit.", true],
  ["Sie verhindert, dass eine bösartige Seite auf Daten einer anderen Seite zugreift.", true],
  ["CORS ist ein W3C-Standard.", true],
  ["Mit CORS lockert der Server die Same-Origin Policy für bestimmte Origins.", true],
  ["CORS schaltet die Same-Origin Policy für alle Seiten weltweit ab.", false]
], ""),
M("itn8-36", "vo8-sec", "Welche Schritte gehören zu einer Custom Domain?", [
  ["Die Standard-URL der Web-App umleiten", true],
  ["Die Custom Domain in Azure validieren", true],
  ["Beim DNS-Anbieter einen CNAME- oder A-Record anlegen", true],
  ["Sicherstellen, dass der App Service Plan Custom Domains unterstützt", true],
  ["Einen Deployment Stack mit denyDelete anlegen", false]
], ""),
/* ---- Observability ---- */
M("itn8-37", "vo8-obs", "Welche Zuordnungen von Telemetrie stimmen?", [
  ["Metrics: Zahlen über die Zeit → Dashboards, Alerts, Autoscale", true],
  ["Logs: Ereignisse mit Kontext → Fehlersuche, Audit", true],
  ["Traces: Weg einer Anfrage über Komponenten → langsamen Hop finden", true],
  ["Metrics sind teuer und langsam.", false, "Billig, schnell, aggregiert."],
  ["Traces sind Zahlen über die Zeit.", false]
], ""),
M("itn8-38", "vo8-obs", "Welche Aussagen zu Azure Monitor stimmen?", [
  ["Plattform-Metriken werden automatisch gesammelt und 93 Tage aufbewahrt.", true],
  ["Logs landen ohne weitere Einrichtung automatisch in Log Analytics.", false, "Logs brauchen einen Workspace (Diagnostic Settings, Application Insights)."],
  ["Kosten entstehen durch aufgenommene GB plus Retention.", true],
  ["Das Activity Log enthält die stdout-Ausgabe der App.", false, "Es zeigt, wer was geändert hat."],
  ["Logs werden ohne Workspace automatisch 10 Jahre gespeichert.", false]
], ""),
M("itn8-39", "vo8-obs", "Welche Logging-Regeln für Node.js nennt die Folie?", [
  ["Auf stdout / stderr schreiben, keine Logdateien auf der lokalen Disk", true],
  ["Ein Ereignis pro Zeile, strukturiert als JSON", true],
  ["Kontext mitgeben: Zeit, Instanz, Request- oder Operation-ID", true],
  ["Nie Secrets, Tokens oder personenbezogene Daten loggen", true],
  ["Das Log-Level fest im Code verdrahten", false, "Per App Setting wählen."]
], ""),
M("itn8-40", "vo8-obs", "Wohin können Diagnostic Settings Logs und Metriken schicken?", [
  ["In einen Log Analytics Workspace (Abfrage mit KQL)", true],
  ["In einen Storage Account (Archiv)", true],
  ["In einen Event Hub (Stream an SIEM / andere Tools)", true],
  ["In einen Deployment Slot", false],
  ["In den Key Vault", false]
], ""),
M("itn8-41", "vo8-obs", "Welche Aussagen zu KQL stimmen?", [
  ["KQL ist nur lesend.", true],
  ["Eine Abfrage ist eine Pipeline: Tabelle | Filter | Aggregation | Darstellung.", true],
  ["where filtert Zeilen, project wählt Spalten.", true],
  ["summarize aggregiert, z. B. count() … by.", true],
  ["Mit KQL kann man Datensätze löschen.", false]
], ""),
M("itn8-42", "vo8-obs", "Welche Werkzeuge helfen bei der schnellen Diagnose einer App?", [
  ["Metrics-Blade", true],
  ["Log Stream bzw. az webapp log tail", true],
  ["Diagnose and solve problems", true],
  ["Advanced Tools (Kudu) / SSH", true],
  ["App Service Logs (Application Logging ins Dateisystem)", true]
], ""),
/* ---- Health, App Insights, Alerts ---- */
M("itn8-43", "vo8-ai", "Welche Aussagen zum Health Check stimmen?", [
  ["Ein Pfad wie /health wird jede Minute auf jeder Instanz aufgerufen.", true],
  ["Kommt nach 10 Requests kein 200–299, wird die Instanz aus dem Load Balancer genommen.", true],
  ["Ist sie nach einer Stunde noch unhealthy, wird sie ersetzt.", true],
  ["Echten Nutzen bringt er erst ab 2 Instanzen.", true],
  ["Der Endpoint sollte möglichst lange und gründlich alles prüfen.", false, "Kritisches prüfen, aber schnell bleiben."]
], ""),
M("itn8-44", "vo8-ai", "Welche Aussagen zum Setup von Application Insights stimmen?", [
  ["Die Daten liegen auf der lokalen Disk der App.", false, "Workspace-basiert: Log Analytics."],
  ["Apps senden mit dem Connection String (APPLICATIONINSIGHTS_CONNECTION_STRING).", true],
  ["Ingestion nur mit Instrumentation Key wird seit 31. März 2025 nicht mehr unterstützt.", true],
  ["Empfohlen ist eine Ressource für alle Apps und Umgebungen gemeinsam.", false],
  ["Sampling und Daily Cap erhöhen die Kosten.", false, "Sie halten die Kosten unter Kontrolle."]
], ""),
M("itn8-45", "vo8-ai", "Welche Telemetrie-Typen sind richtig beschrieben?", [
  ["requests: eingehende HTTP-Aufrufe", true],
  ["dependencies: ausgehende Aufrufe (HTTP, DB …)", true],
  ["exceptions: Fehler mit Stack Trace", true],
  ["traces: Log-Meldungen", true],
  ["pageViews: Server-Logs der Plattform", false, "Browser (JavaScript-SDK)."]
], ""),
M("itn8-46", "vo8-ai", "Autoinstrumentierung oder OpenTelemetry-Code in Node.js – was stimmt?", [
  ["Autoinstrumentierung schaltet man im Portal unter Monitoring → Application Insights ein.", true],
  ["Sie fügt APPLICATIONINSIGHTS_CONNECTION_STRING und ApplicationInsightsAgent_EXTENSION_VERSION hinzu.", true],
  ["Code-basiert nutzt man das Paket @azure/keyvault-secrets.", false],
  ["Sind beide aktiv, senden beide doppelt.", false, "Nur die code-basierte wird verwendet."],
  ["Die Autoinstrumentierung unterstützte laut Folie schon Node.js 24.", false, "Node 22 ja, 24 noch nicht."]
], ""),
M("itn8-47", "vo8-ai", "Welche Daten landen über Application Insights (Agent in der App) im Workspace?", [
  ["AppRequests", true],
  ["AppDependencies", true],
  ["AppExceptions", true],
  ["AppServiceConsoleLogs", false, "Kommt über die Diagnostic Setting."],
  ["AppServiceHTTPLogs", false, "Kommt über die Diagnostic Setting."]
], ""),
M("itn8-48", "vo8-ai", "Was gilt für den Log Stream (Monitoring → App Service logs → File System)?", [
  ["Er ist ein dritter, lokaler Weg.", true],
  ["Nichts davon geht nach Log Analytics.", true],
  ["Er schreibt in die Tabelle AppRequests.", false],
  ["Er braucht Application Insights.", false],
  ["Er ersetzt Diagnostic Settings.", false]
], ""),
M("itn8-49", "vo8-ai", "Welche Aussagen zu Alerts stimmen?", [
  ["Signal → Alert-Regel → Action Group", true],
  ["Signale können Metriken, KQL-Abfragen oder Application Insights sein.", true],
  ["Man soll auf Symptome alarmieren, die Nutzer merken.", true],
  ["Jeder Alert braucht einen Owner und eine Reaktion.", true],
  ["Man soll auf jede verfügbare Metrik alarmieren.", false]
], ""),
/* ---- Networking ---- */
M("itn8-50", "vo8-net", "Welche Aussagen zu Access Restrictions stimmen?", [
  ["Sie sind priorisierte Allow/Deny-Regeln.", true],
  ["Sie treffen nur auf einzelne IP-Adressen, nicht auf Service Tags.", false],
  ["Für die SCM-Seite (Kudu) gelten immer automatisch dieselben Regeln.", false, "Es gibt eigene Regeln."],
  ["Die App bleibt auf einer öffentlichen IP, der Traffic wird gefiltert.", true],
  ["Die App bekommt dadurch eine private IP im VNet.", false]
], ""),
M("itn8-51", "vo8-net", "Welche Aussagen zum Private Endpoint einer Web-App stimmen?", [
  ["Die App bekommt eine private IP-Adresse im VNet.", true],
  ["Man kombiniert ihn mit „Public network access: disabled“.", true],
  ["Er braucht die private DNS-Zone privatelink.azurewebsites.net.", true],
  ["Er ist ab Basic verfügbar.", true],
  ["Er regelt den ausgehenden Traffic der App.", false, "Er ist Inbound."]
], ""),
M("itn8-52", "vo8-net", "Welche Aussagen zur VNet Integration stimmen?", [
  ["Sie lässt die App Ressourcen im VNet aufrufen, auch On-Premises über VPN/ExpressRoute.", true],
  ["Sie ist nur Outbound.", true],
  ["Das VNet muss in derselben Region sein.", true],
  ["Sie braucht ein eigenes, leeres Subnetz, mindestens /28, empfohlen /26.", true],
  ["Das Subnetz wird an Microsoft.Web/serverFarms delegiert.", true]
], ""),
M("itn8-53", "vo8-net", "„Route all“ ist bei der VNet Integration eingeschaltet. Was folgt daraus?", [
  ["Der gesamte ausgehende Traffic läuft durch das VNet.", true],
  ["NSGs und Route Tables gelten für diesen Traffic.", true],
  ["Über ein NAT Gateway bekommt die App eine feste Outbound-IP.", true],
  ["Der eingehende Traffic läuft ebenfalls über das Integrations-Subnetz.", false],
  ["Die App ist nicht mehr aus dem Internet erreichbar.", false]
], ""),
M("itn8-54", "vo8-net", "Im Szenario ruft ein öffentliches Frontend ein Backend mit Private Endpoint (Public Access off) auf. Was stimmt?", [
  ["Das Frontend nutzt VNet Integration im Subnetz 10.0.1.0/26, delegiert an Microsoft.Web.", true],
  ["Das Backend hat einen Private Endpoint 10.0.2.4 im Subnetz 10.0.2.0/27.", true],
  ["Ein direkter Aufruf des Backends aus dem Internet endet mit 403 Forbidden.", true],
  ["Die private DNS-Zone privatelink.azurewebsites.net ist mit dem VNet verknüpft.", true],
  ["Das Frontend ruft das Backend über dessen öffentliche IP auf.", false]
], "")
];
(X.itinf = X.itinf || []).push({ id: "itinf-mc-vo8", questions });
})();
