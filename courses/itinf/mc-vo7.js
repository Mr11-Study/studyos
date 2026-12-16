/* ITINF-GL · Quick-Test-Fragen V7 (Vorlesung 27.11.2026, Abschnitt 4: Infrastructure as Code)
   Mehrfachauswahl, 5 Antworten, 1 bis 5 richtig. Nur Inhalte aus dem gesprochenen Skript.
   Helfer M kommt aus mc-v1.js (window.ITINF_M). */
(function () {
const M = window.ITINF_M, X = window.STUDYOS_EXT = window.STUDYOS_EXT || {}; if (!M) return;
const questions = [
/* ---- Warum IaC ---- */
M("itn7-1", "vo7-why", "Jemand löscht versehentlich eine Resource Group. Die Infrastruktur ist als Code im Git. Welche Aussagen stimmen?", [
  ["Die Infrastruktur lässt sich aus dem Code neu aufbauen.", true],
  ["Daten einer Datenbank darin kommen nur aus einem Backup zurück.", true],
  ["IaC stellt auch die Daten der Datenbank wieder her.", false],
  ["Ohne Backup sind die Daten verloren – „kein Backup, kein Mitleid“.", true],
  ["Delete resource group löscht nur die Resource Group selbst, nicht die Ressourcen darin.", false]
], ""),
M("itn7-2", "vo7-why", "Welche Aussagen passen zu „Pets“ im Vergleich Pets vs. Cattle?", [
  ["Ein einzelner, entscheidender Server", true],
  ["Man kümmert sich um ihn, patcht ihn und ist von ihm abhängig.", true],
  ["Fällt er aus, wird er ohne Aufwand durch einen gleichen ersetzt.", false],
  ["Er hat keinen Namen, nur eine fortlaufende Nummer.", false],
  ["Er wird aus einer Definitionsdatei regelmäßig neu gebaut.", false]
], ""),
M("itn7-3", "vo7-why", "Welche Folgen hat ein Snowflake-Server laut Vortrag?", [
  ["Er ist kaum reproduzierbar – ein Image kopiert auch alte Fehler mit.", true],
  ["Aus Angst vor Änderungen wird nicht mehr gepatcht.", true],
  ["Er ist oft undokumentiert.", true],
  ["Audits sind schwierig, Disaster Recovery dauert lange.", true],
  ["Ist die betreuende Person nicht mehr im Haus, gibt es nichts, worauf man aufsetzen kann.", true]
], ""),
M("itn7-4", "vo7-why", "Was gilt für den Begriff Snowflake-Server?", [
  ["Er stammt von Martin Fowler.", true],
  ["Jeder dieser Server ist einzigartig wie eine Schneeflocke.", true],
  ["Er wurde über Jahre per RDP/SSH von Hand verändert.", true],
  ["Er wird nach jedem Deployment nie mehr verändert.", false, "Das ist der Immutable Server."],
  ["Er ist das Gegenteil eines „Pets“.", false, "Er ist das Pet."]
], ""),
/* ---- Phoenix, Immutable, IaC ---- */
M("itn7-5", "vo7-what", "Welche Aussagen zu Phoenix- und Immutable Servern stimmen?", [
  ["Ein Phoenix-Server wird regelmäßig niedergebrannt und neu aufgebaut.", true],
  ["Ein Immutable Server wird nach dem Deployment nicht mehr verändert.", true],
  ["Ein Immutable Server wird per SSH regelmäßig gepatcht.", false],
  ["Beim Phoenix-Server sammelt sich Drift über Jahre an.", false],
  ["Zustandsbehaftete Daten liegen am besten direkt auf dem austauschbaren Server.", false]
], ""),
M("itn7-6", "vo7-what", "Welche Voraussetzungen nennt der Vortrag für Phoenix-/Immutable Server?", [
  ["Vollautomatische Bereitstellung", true],
  ["Schnelle Servererstellung (Virtualisierung/Cloud)", true],
  ["Ein Plan für zustandsbehaftete Daten", true],
  ["Ein Administrator, der jeden Server persönlich kennt", false],
  ["Möglichst große physische Server", false]
], ""),
M("itn7-7", "vo7-what", "Was gilt, weil IaC-Definitionen Textdateien sind?", [
  ["Sie lassen sich in Git versionieren und sind damit auditierbar.", true],
  ["Änderungen können per Pull/Merge Request von einer zweiten Person freigegeben werden.", true],
  ["Sie lassen sich vor dem Deployment linten und validieren.", true],
  ["Secrets gehören direkt in die Definitionsdatei im Repository.", false, "Secrets aus einem Key Vault."],
  ["Das Ergebnis ist bei jedem Lauf zufällig anders.", false]
], ""),
M("itn7-8", "vo7-what", "Was kann man laut Vortrag mit IaC provisionieren?", [
  ["Netzwerke und VMs", true],
  ["Storage und Datenbanken", true],
  ["Ressourcen auf Proxmox, Hyper-V oder VMware", true],
  ["Ressourcen in Azure, AWS oder Google Cloud", true],
  ["Nur Ressourcen in Azure", false]
], ""),
M("itn7-9", "vo7-what", "Welche Aussagen zu Infrastructure as Code und Configuration as Code stimmen?", [
  ["IaC stellt Ressourcen bereit, etwa Netzwerk, VMs, Storage.", true],
  ["Configuration as Code konfiguriert, was in den Ressourcen läuft.", true],
  ["cloud-init und Ansible sind Beispiele für Configuration as Code.", true],
  ["Configuration as Code ist nicht versionierbar.", false],
  ["Ansible ist ein Terraform-Provider für Azure.", false]
], ""),
M("itn7-10", "vo7-what", "Eine Firma hat eine Bicep-Definition und drei Parameterdateien für Dev, Test und Prod. Was stimmt?", [
  ["Die Ressourcen bleiben gleich, nur die Parameter ändern sich.", true],
  ["Dev muss dieselbe SKU wie Prod nutzen.", false],
  ["Prod kann mehr Leistung haben und zonenredundant sein.", true],
  ["Für Lasttests muss man direkt die Produktion verwenden.", false],
  ["Für jede Umgebung muss eine komplett eigene Definitionsdatei geschrieben werden.", false]
], ""),
M("itn7-11", "vo7-what", "Welche Dateiendungen bzw. Dateien nennt der Vortrag als Parameterdateien?", [
  [".bicepparam", true],
  ["parameters.json", true],
  ["*.tfvars", true],
  ["package.json", false],
  ["Dockerfile", false]
], ""),
M("itn7-12", "vo7-what", "Warum sollte man IaC-Dateien lesen können, obwohl sie oft von KI generiert werden?", [
  ["Um sie beurteilen und gezielt anpassen zu können", true],
  ["Weil im Review per Pull Request eine Person freigeben muss", true],
  ["Weil KI-generierter Code nicht in Git darf", false],
  ["Weil Azure KI-Code automatisch ablehnt", false],
  ["Weil man sie sonst nicht deployen kann", false]
], ""),
/* ---- Imperativ vs. deklarativ ---- */
M("itn7-13", "vo7-decl", "Welche Werkzeuge sind laut Vortrag imperativ?", [
  ["Ein Azure-CLI-Skript", true],
  ["Ein Az-PowerShell-Skript mit New-AzVM", true],
  ["Klicken im Portal", true],
  ["Eine Bash-Schleife über 10 VMs", true],
  ["Bicep", false]
], ""),
M("itn7-14", "vo7-decl", "Welche Werkzeuge sind laut Vortrag deklarativ?", [
  ["ARM-Template (JSON)", true],
  ["Bicep", true],
  ["Terraform / OpenTofu", true],
  ["Kubernetes-YAML-Manifest", true],
  ["GitHub-Actions-Pipeline in YAML", false, "YAML, aber eine Abfolge von Schritten."]
], ""),
M("itn7-15", "vo7-decl", "Welche Aussagen zur Wegbeschreibungs-Analogie stimmen?", [
  ["Imperativ ist das „Was“: nur das Ziel angeben.", false],
  ["Deklarativ ist das „Was“: „Ich will zum Krankenhaus.“", true],
  ["Dieselbe imperative Anweisung führt von jedem Startpunkt zum Krankenhaus.", false],
  ["Das deklarative Werkzeug kennt wie ein Navi den aktuellen Standort (State).", true],
  ["Das imperative Skript prüft vorher, wo man gerade steht.", false]
], ""),
M("itn7-16", "vo7-decl", "Ein imperatives Skript bricht nach der Hälfte ab. Was stimmt?", [
  ["Es weiß nicht, wie weit es gekommen ist.", true],
  ["Neu gestartet versucht es alles von vorne anzulegen.", true],
  ["Man kann es mit if-Abfragen oder einer eigenen State-Datei absichern.", true],
  ["Diese Absicherung muss man selbst bauen.", true],
  ["Es setzt automatisch an der Abbruchstelle fort.", false]
], ""),
M("itn7-17", "vo7-decl", "Welche Aussage zu YAML stimmt?", [
  ["Ein YAML-File ist nicht automatisch deklarativ.", true],
  ["Jede YAML-Datei ist deklarativ.", false],
  ["CI/CD-Pipelines in YAML sind deklarative Infrastruktur.", false],
  ["Kubernetes-Manifeste sind imperativ, weil sie YAML sind.", false],
  ["YAML kann nur von Azure gelesen werden.", false]
], ""),
/* ---- Idempotenz ---- */
M("itn7-18", "vo7-idem", "Welche HTTP-Methoden sind idempotent?", [
  ["GET", true],
  ["PUT", true],
  ["DELETE", true],
  ["POST", false, "Legt bei jedem Aufruf einen neuen Datensatz an."],
  ["Keine davon", false]
], ""),
M("itn7-19", "vo7-idem", "Ein CLI-Skript mit az group create und az storage account create läuft ein zweites Mal. Was stimmt?", [
  ["Es läuft ohne Fehler durch.", true],
  ["Die create-Befehle verwenden im Hintergrund PUT.", true],
  ["Die CLI ist idempotent, bleibt aber imperativ.", true],
  ["Es legt einen zweiten Storage Account an.", false],
  ["Die CLI ist dadurch deklarativ.", false]
], ""),
M("itn7-20", "vo7-idem", "Was gilt für die Az-PowerShell-Cmdlets (New-Az…)?", [
  ["Sie brechen typischerweise mit einem Fehler ab, wenn die Ressource schon existiert.", true],
  ["Sie sprechen ebenfalls mit der ARM-REST-API.", true],
  ["Sie prüfen vorher selbst, ob die Ressource existiert.", true],
  ["Sie sind deklarativ.", false],
  ["Sie legen eine vorhandene Ressource still ein zweites Mal an.", false]
], ""),
M("itn7-21", "vo7-idem", "Welche Werkzeuge sind idempotent UND deklarativ?", [
  ["ARM", true],
  ["Bicep", true],
  ["Terraform", true],
  ["OpenTofu", true],
  ["Azure CLI", false, "Idempotent, aber imperativ."]
], ""),
M("itn7-22", "vo7-idem", "Was zeigt ein What-if bzw. ein Terraform-Plan?", [
  ["Was gleich bleibt", true],
  ["Was sich ändern würde", true],
  ["Was gelöscht würde", true],
  ["Wer die Änderung genehmigt hat", false],
  ["Die genauen Kosten pro Sekunde", false]
], ""),
M("itn7-23", "vo7-idem", "Wo liegt der State?", [
  ["Bei ARM/Bicep ist es Azure selbst.", true],
  ["Bei Terraform in einer eigenen State-Datei.", true],
  ["Bei Terraform ist es Azure selbst.", false],
  ["Bei Bicep in einer .tfstate-Datei.", false],
  ["Imperative Skripte haben automatisch einen State.", false]
], ""),
M("itn7-24", "vo7-idem", "Ein Kollege vergrößert eine VM „nur schnell“ im Portal, der Code bleibt unverändert. Was stimmt?", [
  ["Das ist Drift.", true],
  ["Der nächste Plan ignoriert die Abweichung.", false],
  ["Das nächste Apply setzt die VM auf den Code zurück.", true],
  ["Daraus folgt: kleine Änderungen am besten im Portal machen.", false],
  ["Terraform übernimmt die Änderung automatisch in den Code.", false]
], ""),
/* ---- ARM, Bicep ---- */
M("itn7-25", "vo7-arm", "Was gilt für den Azure Resource Manager?", [
  ["Jede Interaktion mit Azure läuft über ihn – Portal, CLI, PowerShell, REST, SDK.", true],
  ["Er authentifiziert über Microsoft Entra ID.", true],
  ["Er autorisiert über RBAC.", true],
  ["Er gibt die Anfrage an den jeweiligen Resource Provider weiter.", true],
  ["Terraform umgeht ihn und spricht direkt mit den Servern.", false, "Auch Terraform landet als ARM-API-Aufruf."]
], ""),
M("itn7-26", "vo7-arm", "Welche Abschnitte eines ARM-Templates sind Pflicht?", [
  ["$schema", true],
  ["contentVersion", true],
  ["resources", true],
  ["parameters", false],
  ["outputs", false]
], ""),
M("itn7-27", "vo7-arm", "Welcher Abschnitt eines ARM-Templates enthält Werte, die erst nach dem Deployment bekannt sind?", [
  ["outputs", true],
  ["parameters", false],
  ["variables", false],
  ["functions", false],
  ["$schema", false]
], "Z. B. eine IP-Adresse oder URL für spätere Automatisierung."),
M("itn7-28", "vo7-arm", "Wie kommt man an ein ARM-Template, ohne es von Hand zu schreiben?", [
  ["Export template im Portal", true],
  ["Download a template for automation am Ende eines Portal-Formulars", true],
  ["Azure Quickstart Templates auf GitHub", true],
  ["terraform destroy", false],
  ["az vm stop", false]
], ""),
M("itn7-29", "vo7-arm", "Welche Aussagen zu Bicep stimmen?", [
  ["Es baut auf ARM auf.", true],
  ["Es funktioniert nur für Azure.", true],
  ["Es wird vor dem Deployment in ARM-JSON umgewandelt.", true],
  ["Neue Azure-Features sind ab dem ersten Tag verfügbar.", true],
  ["Die Syntax ist ähnlich wie bei Terraform.", true]
], "Alle fünf stimmen."),
M("itn7-30", "vo7-arm", "Was bewirken @minLength(3) und @maxLength(24) vor einem Bicep-Parameter?", [
  ["Es sind Decorators.", true],
  ["Der Parameter wird schon vor dem Deployment auf 3 bis 24 Zeichen geprüft.", true],
  ["Ein zu langer Wert wird nicht angenommen.", true],
  ["Der Wert wird automatisch auf 24 Zeichen gekürzt.", false],
  ["Es begrenzt die Anzahl der Ressourcen auf 24.", false]
], ""),
M("itn7-31", "vo7-arm", "Welche Empfehlung gibt der Vortrag zur Werkzeugwahl?", [
  ["Wer nur in Azure arbeitet, kann gut Bicep verwenden.", true],
  ["Wer breiter denkt, ist mit Terraform oder OpenTofu besser aufgestellt – auch für Azure.", true],
  ["Mit Terraform/OpenTofu fällt ein späterer Plattformwechsel leichter.", true],
  ["ARM-JSON sollte man von Hand schreiben, weil es am besten lesbar ist.", false],
  ["Für Multi-Cloud ist Bicep die beste Wahl.", false]
], ""),
/* ---- Deployment-Modi ---- */
M("itn7-32", "vo7-modes", "In der Resource Group liegen A, B, C. Das Template enthält A und B. Welche Aussagen stimmen?", [
  ["Im Modus Incremental bleibt C unangetastet.", true],
  ["Im Modus Complete wird C gelöscht.", true],
  ["Incremental ist der Default.", true],
  ["Microsoft empfiehlt Complete nicht mehr und baut ihn schrittweise ab.", true],
  ["Im Modus Incremental wird C gelöscht.", false]
], ""),
M("itn7-33", "vo7-modes", "Welche Aussagen zu Deployment Stacks stimmen?", [
  ["Ein Stack merkt sich, welche Ressourcen ihm gehören.", true],
  ["Mit --action-on-unmanage detachAll werden nicht mehr enthaltene Ressourcen nur abgehängt.", true],
  ["Mit detachAll werden sie gelöscht.", false, "detachAll hängt nur ab."],
  ["--deny-settings-mode lädt die Provider herunter.", false],
  ["Ein Stack löscht beliebige Ressourcen in der Resource Group, die nie zu ihm gehörten.", false]
], ""),
M("itn7-34", "vo7-modes", "Welcher Befehl zeigt vor einem normalen Deployment ein What-if und wartet auf Bestätigung?", [
  ["az deployment group create … --confirm-with-what-if", true],
  ["az stack group create … --action-on-unmanage detachAll", false],
  ["terraform destroy", false],
  ["az group delete", false],
  ["az vm deallocate", false]
], ""),
/* ---- Terraform, OpenTofu ---- */
M("itn7-35", "vo7-tf", "Welche Aussagen zu Terraform stimmen?", [
  ["Es stammt von HashiCorp, seit Februar 2025 Teil von IBM.", true],
  ["Über Provider unterstützt es praktisch alle Plattformen.", true],
  ["Die Sprache heißt HCL.", true],
  ["Eine Datei für Azure läuft unverändert auf AWS.", false, "Die APIs unterscheiden sich."],
  ["Es funktioniert nur für Azure.", false]
], ""),
M("itn7-36", "vo7-tf", "Was gilt für OpenTofu?", [
  ["Es ist eine komplette Neuentwicklung mit eigener Sprache.", false],
  ["Es entstand, nachdem HashiCorp im August 2023 auf die Business Source License 1.1 umstellte.", true],
  ["Es gehört seit Februar 2025 zu IBM.", false, "Das ist HashiCorp mit Terraform."],
  ["Es nutzt andere Provider als Terraform.", false],
  ["Es wird von Microsoft entwickelt.", false]
], ""),
M("itn7-37", "vo7-tf", "Warum entwickeln sich Terraform und OpenTofu auseinander?", [
  ["Die eine Seite ist eine Firma mit eigenen Features, die andere ein Open-Source-Projekt.", true],
  ["OpenTofu bietet z. B. eine clientseitige Verschlüsselung der State-Datei.", true],
  ["Weil OpenTofu eine andere Sprache als HCL verwendet.", false],
  ["Weil Terraform keine Provider mehr unterstützt.", false],
  ["Weil OpenTofu nur Kubernetes kann.", false]
], ""),
M("itn7-38", "vo7-tf", "Welche Aussagen zum Terraform-Workflow stimmen?", [
  ["init lädt die Provider herunter.", true],
  ["plan zeigt die Änderungen an.", true],
  ["apply führt die Änderungen aus und schreibt den State.", true],
  ["destroy entfernt alles, was im State steht.", true],
  ["Der Plan sollte vor dem Apply gelesen und hinterfragt werden.", true]
], ""),
M("itn7-39", "vo7-tf", "Ein Plan endet mit „2 to add, 1 to change, 1 to destroy“. Welche Symbole tauchen darin auf?", [
  ["+ für hinzufügen", true],
  ["~ für ändern", true],
  ["- für löschen", true],
  ["* für geheim", false],
  ["= für unverändert anlegen", false]
], ""),
M("itn7-40", "vo7-tf", "Welche Blöcke einer Terraform-Konfiguration sind richtig beschrieben?", [
  ["provider: welcher Provider in welcher Version", true],
  ["data: liest bereits Existierendes, das nicht verwaltet wird", true],
  ["variable: Eingaben, Werte pro Umgebung in .tfvars", true],
  ["output: Werte, die erst nach dem Apply bekannt sind", true],
  ["resource: liest nur, legt nie etwas an", false]
], ""),
M("itn7-41", "vo7-tf", "Was gilt für Provider in Terraform?", [
  ["Für Azure braucht man den Provider azurerm.", true],
  ["Ein Provider ist ein Plugin, das terraform init aus der Registry lädt.", true],
  ["Man sollte die Version pinnen, z. B. ~> 4.0.", true],
  ["Ein Provider ersetzt den Azure Resource Manager.", false],
  ["Für Google Cloud nimmt man ebenfalls azurerm.", false]
], "")
];
(X.itinf = X.itinf || []).push({ id: "itinf-mc-vo7", questions });
})();
