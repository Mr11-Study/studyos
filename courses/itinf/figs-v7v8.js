/* IT-Infrastruktur V7 + V8 · Grafiken & Simulatoren (Engine: js/figs.js)
   V7: Wegbeschreibung imperativ/deklarativ, Skript-Abbruch neu starten, Deployment-Modi, Terraform-Plan.
   V8: Tier-Finder, Autoscale-Simulator, Key-Vault-Referenz, Slot-Swap, Health Check, Inbound/Outbound-Szenario.
   Die Grafiken hängen direkt in den Lektionen (Blöcke { t: "fig", id } in v7-vorlesung.js / v8-app-services.js). */
(function () {
const F = window.STUDYOS_FIG, X = window.FX;
if (!F || !X) return;
const { svg, g, t, tl, r, box, c, l, p, dot, server, user, db, lock, key } = X;
const esc = X.esc;
const q = (root, s) => root.querySelector(s);
const val = (root, name) => (root.querySelector(`input[name=${name}]:checked`) || {}).value;
const on = (root, k) => { const x = root.querySelector(`[data-i=${k}]`); return !!(x && x.checked); };
const num = (root, k) => +(q(root, `[data-i=${k}]`) || {}).value || 0;
const setTxt = (root, k, s) => { const x = q(root, `[data-o=${k}]`); if (x) x.textContent = s; };
const stage = (root, w, h, body) => { q(root, ".fig-stage").innerHTML = svg(w, h, body); };
const out = (root, html) => { q(root, "[data-o=res]").innerHTML = html; };
const seg = (name, items, def) => `<div class="seg">${items.map(([v, lab]) => `<label><input type="radio" name="${name}" value="${esc(v)}"${v === def ? " checked" : ""}> ${lab}</label>`).join("")}</div>`;
const chk = items => `<div class="seg">${items.map(([k, lab, def]) => `<label><input type="checkbox" data-i="${k}"${def ? " checked" : ""}> ${lab}</label>`).join("")}</div>`;

/* ============================================================ V7 */

/* 1 · Wegbeschreibung: imperativ vs. deklarativ (Raster-Stadtplan) */
const CELL = 34, GX = 40, GY = 30;
const pt = (cx, cy) => [GX + cx * CELL, GY + cy * CELL];
const route = pts => "M" + pts.map(([x, y]) => pt(x, y).join(" ")).join(" L");
const grid = () => { let s = ""; for (let i = 0; i <= 6; i++) { s += l(GX + i * CELL, GY, GX + i * CELL, GY + 5 * CELL, { cls: "thin" }); } for (let j = 0; j <= 5; j++) { s += l(GX, GY + j * CELL, GX + 6 * CELL, GY + j * CELL, { cls: "thin" }); } return s; };
const place = (cx, cy, label, cls) => { const [x, y] = pt(cx, cy); const w = Math.max(44, label.length * 6.4 + 14); return r(x - w / 2, y - 11, w, 22, { rx: 6, cls }) + t(x, y + 4, label, { fs: 9.5, fw: 700 }); };
F["itf7-nav"] = { title: "Imperativ vs. deklarativ: der Weg zum Krankenhaus",
  svg: () => svg(480, 240,
    grid() + place(0, 5, "FH", "fx-info") + place(4, 0, "Krankenhaus", "fx-ok") +
    g({ on: "1,2" }, p(route([[0, 5], [0, 3], [2, 3], [2, 1], [4, 1], [4, 0]]), { cls: "acc", arrow: true, acc: true }) + dot(route([[0, 5], [0, 3], [2, 3], [2, 1], [4, 1], [4, 0]]), { dur: 3 })) +
    g({ on: 2 }, place(3, 5, "Start B", "fx-warn") + p(route([[3, 5], [3, 3], [5, 3], [5, 1], [6, 1], [6, 2]]), { cls: "bad", arrow: true }) + t(GX + 6 * CELL + 6, GY + 2 * CELL + 4, "✗ falsch", { a: "start", fs: 10, fw: 700, cls: "t-bad" })) +
    g({ on: 3 }, place(3, 5, "Start B", "fx-warn") + p(route([[3, 5], [3, 2], [4, 2], [4, 0]]), { cls: "ok", arrow: true }) + p(route([[0, 5], [0, 2], [4, 2], [4, 0]]), { cls: "ok dash", arrow: true }) + t(GX + 6 * CELL + 6, GY + 2 * CELL + 4, "✓ beide", { a: "start", fs: 10, fw: 700, cls: "t-ok" })) +
    g({ on: 4 }, place(4, 0, "schon da ✓", "fx-ok") + t(GX + 6 * CELL + 6, GY + 4, "Navi: nichts zu tun", { a: "start", fs: 10, fw: 700, cls: "t-ok" })) +
    r(300, 150, 170, 80, { rx: 10, cls: "fx-card" }) +
    g({ on: "0,1,2" }, tl(385, 190, "Imperativ = das Wie|links, rechts, rechts, rechts|kennt den Start nicht", { fs: 10 })) +
    g({ on: "3,4" }, tl(385, 190, "Deklarativ = das Was|„zum Krankenhaus“|Navi kennt den State", { fs: 10 }))),
  steps: [
    "Eine Person steht bei der <b>FH</b> und will zum <b>Krankenhaus</b>.",
    "<b>Imperativ</b>: „Erste Kreuzung links, dann die erste rechts, dann die zweite rechts, dann die erste rechts.“ Von der FH aus klappt das.",
    "Dieselbe Anweisung bekommt jemand, der <b>woanders steht</b> (Start B). Er landet ganz woanders – das Skript kennt den <b>Ausgangszustand nicht</b> und läuft stur durch.",
    "<b>Deklarativ</b>: „Ich will zum Krankenhaus.“ Wie das Navi am Handy kennt das Werkzeug den aktuellen Standort (<b>State</b>) und berechnet für jeden Start den richtigen Weg.",
    "Steht man schon am Ziel, macht das deklarative Werkzeug <b>nichts</b>: „Bin ich schon in München, muss ich nicht mehr hinfahren.“ Das ist <b>Idempotenz</b>."
  ] };

/* 2 · Skript bricht ab und wird neu gestartet */
const STEPS7 = ["Resource Group rg-shop", "VNet vnet-shop", "VM vm-web-1", "VM vm-web-2", "VM vm-web-3"];
F["itf7-rerun"] = { title: "Simulator: Das Skript bricht ab – was passiert beim zweiten Lauf?",
  svg: () => svg(480, 210, ""),
  ui: () => `<label><span>Abbruch nach Schritt: <b data-o="k"></b></span><input type="range" min="0" max="5" value="3" data-i="k"></label>
    ${seg("rr-w", [["cli", "Azure-CLI-Skript"], ["ps", "Az PowerShell (New-Az…)"], ["decl", "Bicep / Terraform"]], "cli")}
    <div class="fig-out" data-o="res"></div>`,
  cap: "Erster Lauf: alles bis zum Abbruch wurde angelegt. Danach startet man denselben Code noch einmal.",
  update: root => {
    const k = num(root, "k"), w = val(root, "rr-w") || "cli";
    setTxt(root, "k", k === 5 ? "kein Abbruch" : String(k));
    let body = t(119, 18, "1. Lauf", { fs: 11, fw: 700 }) + t(361, 18, "2. Lauf", { fs: 11, fw: 700 });
    let err = false, made = 0;
    STEPS7.forEach((s, i) => {
      const y = 30 + i * 34, done = i < k;
      body += box(14, y, 210, 26, i === k && k < 5 ? "✗ Abbruch bei " + s.split(" ").pop() : s, { fs: 10, cls: done ? "fx-ok" : i === k && k < 5 ? "fx-bad" : "fx-mute" });
      let cls, lab;
      if (err) { cls = "fx-mute"; lab = "nicht mehr ausgeführt"; }
      else if (w === "decl") { cls = done ? "fx-info" : "fx-ok"; lab = done ? "= schon da, nichts zu tun" : "+ wird angelegt"; if (!done) made++; }
      else if (w === "cli") { cls = done ? "fx-info" : "fx-ok"; lab = done ? "create (PUT) läuft durch" : "wird angelegt"; if (!done) made++; }
      else { if (done) { cls = "fx-bad"; lab = "Fehler: existiert schon"; err = true; } else { cls = "fx-ok"; lab = "wird angelegt"; made++; } }
      body += box(256, y, 210, 26, lab, { fs: 9.5, cls });
    });
    stage(root, 480, 210, body);
    const msg = {
      cli: `Die Azure CLI ist <b>idempotent, aber imperativ</b>: Die <code>create</code>-Befehle nutzen im Hintergrund <b>PUT</b>, deshalb laufen die schon erledigten Schritte ohne Fehler noch einmal durch. Die Reihenfolge bleibt aber fest, und für Löschen oder Ändern muss man selbst Logik schreiben.`,
      ps: k === 0 ? `Nichts wurde vorher angelegt – also läuft auch PowerShell durch.` : `Die Az-Cmdlets (<code>New-Az…</code>) prüfen vorher, ob es die Ressource gibt, und <b>brechen mit einem Fehler ab</b>. Abfangen müsste man das selbst, mit <code>if</code>-Abfragen oder einer eigenen State-Datei.`,
      decl: `Bicep und Terraform sind <b>idempotent und deklarativ</b>: Sie vergleichen den Desired State mit dem State und legen nur an, was fehlt – hier <b>${made}</b> Ressource${made === 1 ? "" : "n"}. „Bin ich schon in München, muss ich nicht mehr hinfahren.“`
    }[w];
    out(root, msg);
  } };

/* 3 · Deployment-Modi */
F["itf7-modes"] = { title: "Simulator: Incremental, Complete oder Deployment Stack?",
  svg: () => svg(480, 190, ""),
  ui: () => `${seg("dm-m", [["inc", "Incremental (Default)"], ["com", "Complete"], ["stk", "Deployment Stack"]], "inc")}
    ${seg("dm-a", [["detachAll", "--action-on-unmanage detachAll"], ["deleteResources", "deleteResources"]], "detachAll")}
    ${chk([["cstk", "C wurde früher über den Stack angelegt", true], ["deny", "--deny-settings-mode denyDelete", false]])}
    <div class="fig-out" data-o="res"></div>`,
  cap: "In der Resource Group liegen A, B und C. Im Template stehen nur noch A und B. Die Stack-Optionen gelten nur beim Deployment Stack.",
  update: root => {
    const m = val(root, "dm-m") || "inc", a = val(root, "dm-a") || "detachAll", cs = on(root, "cstk"), deny = on(root, "deny");
    let fateC, why;
    if (m === "inc") { fateC = "bleibt"; why = "<b>Incremental</b> fasst nur an, was im Template steht. C bleibt unangetastet."; }
    else if (m === "com") { fateC = "gelöscht"; why = "<b>Complete</b> löscht alles in der Resource Group, was nicht im Template steht. Sauber, aber riskant – Microsoft empfiehlt den Modus nicht mehr und baut ihn ab."; }
    else if (!cs) { fateC = "bleibt"; why = "Der Stack merkt sich, welche Ressourcen <b>ihm</b> gehören. C war nie im Stack, also fasst er C nicht an – egal welche Option."; }
    else if (a === "detachAll") { fateC = "abgehängt"; why = "C gehörte zum Stack, steht aber nicht mehr im Template. Mit <code>detachAll</code> wird C nur <b>abgehängt</b>: Es bleibt bestehen, wird aber nicht mehr vom Stack verwaltet."; }
    else { fateC = "gelöscht"; why = "C gehörte zum Stack und steht nicht mehr im Template. Mit <code>deleteResources</code> wird C <b>gelöscht</b>."; }
    const cls = { bleibt: "fx-ok", abgehängt: "fx-warn", gelöscht: "fx-bad" }[fateC];
    let body = r(10, 20, 220, 150, { cls: "fx-soft", rx: 12 }) + t(120, 40, "Template", { fs: 11, fw: 700 }) + box(40, 60, 70, 40, "A", { cls: "fx-info" }) + box(130, 60, 70, 40, "B", { cls: "fx-info" }) +
      r(250, 20, 220, 150, { cls: "fx-soft", rx: 12 }) + t(360, 40, "Resource Group danach", { fs: 11, fw: 700 }) +
      box(266, 60, 60, 40, "A", { cls: "fx-ok" }) + box(334, 60, 60, 40, "B", { cls: "fx-ok" }) + box(402, 60, 60, 40, "C", { cls }) +
      t(432, 116, fateC, { fs: 10, fw: 700, cls: fateC === "gelöscht" ? "t-bad" : fateC === "bleibt" ? "t-ok" : "" }) +
      (m === "stk" ? r(262, 128, 204, 30, { rx: 8, cls: deny ? "fx-warn" : "fx-mute" }) + t(364, 147, deny ? "🔒 denyDelete: händisch löschen gesperrt" : "Stack: stack-shop", { fs: 9.5, fw: 600 }) : "") +
      p("M230 80 L262 80", { cls: "acc", arrow: true, acc: true });
    stage(root, 480, 190, body);
    out(root, why + (m === "stk" && deny ? " <code>--deny-settings-mode denyDelete</code> verhindert zusätzlich, dass jemand die Stack-Ressourcen von Hand löscht." : "") + "<br>Grundsatz aus der Vorlesung: Ist alles automatisiert, sollte auch nur Automatisiertes in der Resource Group liegen.");
  } };

/* 4 · Terraform-Plan */
const RES7 = [
  { k: "rg", name: "azurerm_resource_group.shop", lab: "Resource Group" },
  { k: "st", name: "azurerm_storage_account.stg", lab: "Storage Account" },
  { k: "vm", name: "azurerm_linux_virtual_machine.web", lab: "VM" },
  { k: "ip", name: "azurerm_public_ip.web", lab: "Public IP" }
];
F["itf7-plan"] = { title: "Simulator: Was zeigt terraform plan?",
  svg: () => svg(480, 210, ""),
  ui: () => `<span><b>Im Code (Desired State):</b></span>${chk(RES7.map(x => ["c-" + x.k, x.lab, x.k !== "ip"]))}
    <span><b>Im State (schon angelegt):</b></span>${chk(RES7.map(x => ["s-" + x.k, x.lab, x.k === "rg" || x.k === "ip" || x.k === "vm"]))}
    ${chk([["chg", "Im Code: Storage-Replikation LRS → ZRS geändert", false], ["rep", "Im Code: VM-Image geändert (erzwingt Neuanlage)", false], ["drift", "Jemand hat die VM im Portal vergrößert (Drift)", false]])}
    <div class="fig-out" data-o="res"></div>`,
  cap: "Terraform vergleicht Code und State und schreibt die Differenz als Plan: + anlegen, ~ ändern, - löschen, -/+ ersetzen.",
  update: root => {
    let add = 0, chg = 0, del = 0, rows = "";
    RES7.forEach((x, i) => {
      const inC = on(root, "c-" + x.k), inS = on(root, "s-" + x.k);
      let sym = " ", cls = "fx-mute", txt = "bleibt gleich";
      if (inC && !inS) { sym = "+"; cls = "fx-ok"; txt = "wird angelegt"; add++; }
      else if (!inC && inS) { sym = "-"; cls = "fx-bad"; txt = "wird gelöscht"; del++; }
      else if (inC && inS) {
        if (x.k === "vm" && on(root, "rep")) { sym = "-/+"; cls = "fx-vio"; txt = "wird ersetzt"; add++; del++; }
        else if ((x.k === "st" && on(root, "chg")) || (x.k === "vm" && on(root, "drift"))) { sym = "~"; cls = "fx-warn"; txt = x.k === "vm" ? "zurück auf den Code" : "wird geändert"; chg++; }
      } else { txt = "weder Code noch State"; }
      const y = 16 + i * 40;
      rows += r(10, y, 460, 32, { rx: 7, cls }) + t(40, y + 21, sym, { fs: 15, fw: 800 }) + t(70, y + 20, x.name, { a: "start", fs: 10, fw: 600 }) + t(460, y + 20, txt, { a: "end", fs: 10 });
    });
    rows += t(240, 196, `Plan: ${add} to add, ${chg} to change, ${del} to destroy.`, { fs: 11.5, fw: 700 });
    stage(root, 480, 210, rows);
    out(root, (add + chg + del === 0 ? "<b>No changes.</b> Code und State stimmen überein – ein Apply würde nichts tun (idempotent)." : `Erst <code>terraform apply</code> führt das aus und schreibt den State. Den Plan vorher <b>lesen und hinterfragen</b> – vor allem jedes <code>-</code> und <code>-/+</code>.`) +
      (on(root, "drift") ? "<br><b>Drift:</b> Die Portal-Änderung taucht im Plan als <code>~</code> auf, das Apply setzt die VM auf den Code zurück. Darum Infrastruktur nur über Code ändern." : ""));
  } };

/* ============================================================ V8 */

/* 5 · Tier-Finder */
const TIERS = [
  { n: "Free", inst: 1, slots: 0, auto: 0, dom: 0, tls: 0, on: 0, vnet: 0, lin: 1, price: "gratis" },
  { n: "Shared", inst: 1, slots: 0, auto: 0, dom: 1, tls: 0, on: 0, vnet: 0, lin: 0, price: "$" },
  { n: "Basic", inst: 3, slots: 0, auto: 0, dom: 1, tls: 1, on: 1, vnet: 1, lin: 1, price: "$" },
  { n: "Standard", inst: 10, slots: 5, auto: 1, dom: 1, tls: 1, on: 1, vnet: 1, lin: 1, price: "$$" },
  { n: "Premium v3/v4", inst: 30, slots: 20, auto: 1, dom: 1, tls: 1, on: 1, vnet: 1, lin: 1, price: "$$$" },
  { n: "Isolated v2", inst: 100, slots: 20, auto: 1, dom: 1, tls: 1, on: 1, vnet: 1, lin: 1, price: "$$$+" }
];
F["itf8-tier"] = { title: "Rechner: Welcher App-Service-Tier reicht?",
  svg: () => svg(480, 150, ""),
  ui: () => `<label><span>Instanzen: <b data-o="i"></b></span><input type="range" min="1" max="100" value="2" data-i="inst"></label>
    <label><span>Deployment Slots: <b data-o="s"></b></span><input type="range" min="0" max="20" value="0" data-i="slots"></label>
    ${chk([["auto", "Autoscale"], ["tls", "Custom Domain mit TLS"], ["on", "Always On (kein Cold Start)"], ["vnet", "VNet Integration / Private Endpoint"], ["lin", "Linux", true], ["iso", "Eigene, isolierte Umgebung im VNet (Compliance)"]])}
    <div class="fig-out" data-o="res"></div>`,
  cap: "Werte pro App Service Plan laut Folie (Dez. 2026). Gesucht ist der günstigste Tier, der alles erfüllt.",
  update: root => {
    const inst = num(root, "inst"), slots = num(root, "slots");
    setTxt(root, "i", String(inst)); setTxt(root, "s", String(slots));
    const need = { auto: on(root, "auto"), tls: on(root, "tls"), on: on(root, "on"), vnet: on(root, "vnet"), lin: on(root, "lin"), iso: on(root, "iso") };
    const why = T => { const m = []; if (T.inst < inst) m.push(`max. ${T.inst} Inst.`); if (T.slots < slots) m.push(T.slots ? `${T.slots} Slots` : "keine Slots"); if (need.auto && !T.auto) m.push("kein Autosc."); if (need.tls && !T.tls) m.push(T.dom ? "ohne TLS" : "keine Domain"); if (need.on && !T.on) m.push("kein Always On"); if (need.vnet && !T.vnet) m.push("kein VNet"); if (need.lin && !T.lin) m.push("nur Windows"); if (need.iso && T.n !== "Isolated v2") m.push("keine ASE"); return m; };
    let best = -1, body = "";
    TIERS.forEach((T, i) => {
      const m = why(T), ok = !m.length; if (ok && best < 0) best = i;
      const x = 8 + i * 78;
      body += r(x, 14, 72, 120, { rx: 9, cls: ok ? (best === i ? "fx-acc" : "fx-ok") : "fx-mute" }) + tl(x + 36, 38, T.n.replace(" ", "|"), { fs: 10, fw: 700, lh: 12 }) + t(x + 36, 66, T.price, { fs: 11, fw: 700 }) +
        tl(x + 36, 104, ok ? (best === i ? "beste|Wahl" : "passt") : m.slice(0, 3).join("|"), { fs: 8, lh: 11 });
    });
    stage(root, 480, 150, body);
    const B = TIERS[best];
    out(root, `Günstigster passender Tier: <b>${B.n}</b> (${B.price}).` + (best >= 3 && need.auto && best === 3 ? " Autoscale und Slots gibt es erst ab Standard." : "") + (best === 2 ? " Basic hat dedizierte VMs, TLS, Always On und VNet, aber noch <b>kein Autoscale und keine Slots</b>." : "") + (best <= 1 ? " Free und Shared teilen sich Compute mit anderen Kunden – nur zum Lernen und Testen." : ""));
  } };

/* 6 · Autoscale-Simulator */
const LOAD = [20, 22, 25, 35, 55, 78, 88, 92, 86, 75, 64, 52, 40, 30, 22, 18];
F["itf8-scale"] = { title: "Simulator: Autoscale nach CPU – und Scale in nicht vergessen",
  svg: () => svg(480, 230, ""),
  ui: () => `<label><span>Scale out bei CPU über: <b data-o="o"></b></span><input type="range" min="50" max="90" step="5" value="70" data-i="out"></label>
    <label><span>Scale in bei CPU unter: <b data-o="n"></b></span><input type="range" min="0" max="45" step="5" value="30" data-i="in"></label>
    <label><span>Maximum Instanzen: <b data-o="m"></b></span><input type="range" min="1" max="10" value="5" data-i="max"></label>
    ${chk([["noin", "Scale-in-Regel weglassen"]])}
    <div class="fig-out" data-o="res"></div>`,
  cap: "Gesamtlast über einen Tag (z. B. Online-Shop). Pro Zeitschritt wird geprüft: Durchschnitts-CPU über der Grenze → +1 Instanz, unter der Grenze → −1 Instanz (Minimum 1).",
  update: root => {
    const so = num(root, "out"), si = num(root, "in"), mx = num(root, "max"), noin = on(root, "noin");
    setTxt(root, "o", so + " %"); setTxt(root, "n", noin ? "aus" : si + " %"); setTxt(root, "m", String(mx));
    let n = 1, peak = 1, cost = 0; const cpu = [], ins = [];
    LOAD.forEach(L => { const c = Math.min(100, L * 2 / n); cpu.push(c); ins.push(n); cost += n; if (c > so && n < mx) n++; else if (!noin && c < si && n > 1) n--; peak = Math.max(peak, n); });
    const X0 = 40, W = 420, H = 120, Y0 = 16, dx = W / (LOAD.length - 1), y = v => Y0 + H - v / 100 * H;
    let body = l(X0, Y0 + H, X0 + W, Y0 + H, { cls: "thin" }) + l(X0, y(so), X0 + W, y(so), { cls: "warn dash" }) + t(X0 + 2, y(so) - 4, "Scale out " + so + " %", { a: "start", fs: 9, cls: "fx-sub" }) +
      (noin ? "" : l(X0, y(si), X0 + W, y(si), { cls: "ok dash" }) + t(X0 + 2, y(si) + 12, "Scale in " + si + " %", { a: "start", fs: 9, cls: "fx-sub" }));
    ins.forEach((k, i) => { const bw = dx * 0.6; body += r(X0 + i * dx - bw / 2, 224 - k * 6, bw, k * 6, { rx: 2, cls: "fx-info" }) + t(X0 + i * dx, 220 - k * 6, String(k), { fs: 8, cls: "fx-sub" }); });
    body += p("M" + cpu.map((v, i) => `${X0 + i * dx} ${y(v)}`).join(" L"), { cls: "acc" }) + t(8, Y0 + 8, "CPU", { a: "start", fs: 9.5, cls: "fx-sub" }) + t(8, 222, "VMs", { a: "start", fs: 9.5, cls: "fx-sub" });
    stage(root, 480, 230, body);
    const over = cpu.filter(v => v > 95).length;
    out(root, `Spitze: <b>${peak}</b> Instanz${peak === 1 ? "" : "en"}, am Ende des Tages <b>${ins[ins.length - 1]}</b>. Instanz-Stunden: <b>${cost}</b> (ohne Autoscale mit ${peak} fest: ${peak * LOAD.length}).` +
      (over ? ` <b>${over}</b> Zeitschritt${over === 1 ? "" : "e"} mit fast 100 % CPU – Maximum oder Schwelle zu knapp.` : "") +
      (noin ? "<br><b>Ohne Scale in</b> bleibt die App nach der Spitze auf allen Instanzen sitzen – und man zahlt sie weiter." : ""));
  } };

/* 7 · Key-Vault-Referenz (Animation) */
F["itf8-kv"] = { title: "Key-Vault-Referenz: So kommt das Secret in die App",
  svg: () => svg(480, 236,
    r(10, 70, 170, 110, { rx: 12, cls: "fx-soft" }) + t(95, 90, "Web App", { fs: 11, fw: 700 }) + t(95, 105, "my-node-app", { fs: 9.5, cls: "fx-sub" }) +
    g({ st: 0 }, r(20, 120, 150, 44, { rx: 8, cls: "fx-card" }) + tl(95, 142, "DB_PASSWORD =|@Microsoft.KeyVault(…)", { fs: 8.5, lh: 13 })) +
    r(178, 8, 130, 52, { rx: 10, cls: "fx-info" }) + t(243, 30, "Microsoft Entra ID", { fs: 10.5, fw: 700 }) + t(243, 46, "stellt Token aus", { fs: 9, cls: "fx-sub" }) +
    r(330, 70, 140, 110, { rx: 12, cls: "fx-vio" }) + t(400, 90, "Azure Key Vault", { fs: 10.5, fw: 700 }) + t(400, 105, "kv-demo", { fs: 9.5, cls: "fx-sub" }) + key(372, 140) + t(390, 144, "db-password", { a: "start", fs: 9 }) +
    g({ st: 1 }, r(28, 188, 134, 22, { rx: 6, cls: "fx-ok" }) + t(95, 203, "Managed Identity", { fs: 9.5, fw: 700 })) +
    g({ on: 2 }, p("M150 70 C165 45 172 36 178 34", { cls: "acc", arrow: true, acc: true }) + t(140, 46, "① Token holen", { fs: 9.5, fw: 700, a: "end" })) +
    g({ on: 3 }, p("M180 112 L330 112", { cls: "acc", arrow: true, acc: true }) + dot("M180 112 L330 112", { dur: 1.6 }) + t(255, 104, "② Secret lesen", { fs: 9.5, fw: 700 }) + t(255, 126, "Rolle: Secrets User", { fs: 8.5, cls: "fx-sub" })) +
    g({ st: 4 }, p("M330 158 L180 158", { cls: "ok", arrow: true }) + t(255, 174, "→ process.env.DB_PASSWORD", { fs: 9, fw: 700, cls: "t-ok" })) +
    g({ st: 5 }, r(186, 202, 284, 28, { rx: 8, cls: "fx-ok" }) + t(328, 220, "kein Secret in Code, Repo oder Pipeline", { fs: 10, fw: 700 }))),
  steps: [
    "In der App Setting steht <b>kein Passwort</b>, sondern nur eine Referenz: <code>@Microsoft.KeyVault(SecretUri=https://kv-demo.vault.azure.net/secrets/db-password/)</code>.",
    "Die App hat eine <b>system-assigned Managed Identity</b> – eine Identität in Entra ID ganz ohne Passwort.",
    "<b>① Token holen:</b> Über den lokalen Endpoint holt sich die App einen Token von <b>Microsoft Entra ID</b>.",
    "<b>② Secret lesen:</b> Mit dem Token liest sie <code>db-password</code> aus dem Key Vault. Erlaubt ist das, weil die Identität die Rolle <b>Key Vault Secrets User</b> auf diesen Vault hat (Least Privilege).",
    "Der Wert landet in <code>process.env.DB_PASSWORD</code> – der Code muss sich <b>nicht ändern</b>. Ohne Versionsangabe wird die neueste Version genommen und innerhalb von 24 h bzw. bei Neustart neu gelesen.",
    "Ergebnis: <b>Kein Secret in Code, Repository oder Pipeline.</b> Ein Vault pro Umgebung, die Setting als Deployment Slot Setting markieren."
  ] };

/* 8 · Slot-Swap */
const SET8 = [
  { k: "code", lab: "Code (Version)", move: 1, p: "v1", s: "v2" },
  { k: "node", lab: "Node.js-Version", move: 1, p: "22-lts", s: "24-lts" },
  { k: "greet", lab: "App Setting GREETING", move: 1, p: "Hello", s: "Hello neu", sticky: 1 },
  { k: "db", lab: "Connection String DB", move: 1, p: "db-prod", s: "db-staging", sticky: 1 },
  { k: "dom", lab: "Custom Domain", move: 0, p: "www.shop.at", s: "–" },
  { k: "id", lab: "Managed Identity", move: 0, p: "id-prod", s: "id-staging" },
  { k: "scale", lab: "Scale Settings", move: 0, p: "3 Instanzen", s: "1 Instanz" }
];
F["itf8-swap"] = { title: "Simulator: Was wandert beim Swap mit?",
  svg: () => svg(480, 250, ""),
  ui: () => `${chk([["sw", "Swap ausführen", false], ["st-greet", "GREETING als Deployment Slot Setting (sticky)", false], ["st-db", "DB-Verbindung als Deployment Slot Setting (sticky)", true]])}
    <div class="fig-out" data-o="res"></div>`,
  cap: "Links Production, rechts Staging. Ohne Häkchen „Deployment slot setting“ wandern App Settings und Connection Strings mit dem Inhalt mit.",
  update: root => {
    const sw = on(root, "sw");
    let body = t(235, 16, "Production", { fs: 11, fw: 700 }) + t(400, 16, "Staging", { fs: 11, fw: 700 }), bad = false;
    SET8.forEach((S, i) => {
      const sticky = S.sticky && on(root, "st-" + S.k), moves = S.move && !sticky, y = 26 + i * 31;
      const pv = sw && moves ? S.s : S.p, sv = sw && moves ? S.p : S.s;
      if (S.k === "db" && sw && moves) bad = true;
      const cls = !sw ? "fx-card" : moves ? "fx-warn" : "fx-ok";
      body += t(8, y + 16, S.lab + (S.sticky && on(root, "st-" + S.k) ? " 📌" : ""), { a: "start", fs: 9.5, fw: 600 }) + box(165, y, 140, 24, pv, { fs: 10, cls }) + box(330, y, 140, 24, sv, { fs: 10, cls }) +
        (sw && moves ? t(317, y + 17, "⇄", { fs: 12, fw: 700 }) : "");
    });
    stage(root, 480, 250, body);
    out(root, !sw ? "Noch nicht geswappt: Die neue Version v2 läuft in Staging und kann dort geprüft werden – ohne Cold Start in Production." :
      `Gelb = mit dem Inhalt getauscht, grün = beim Slot geblieben. Custom Domain, Managed Identity und Scale Settings bleiben immer beim Slot.` +
      (bad ? "<br><b>Achtung:</b> Production schreibt jetzt in <b>db-staging</b>! Die DB-Verbindung hätte sticky sein müssen. Schnellster Rückweg: zurückswappen." : "<br>Production läuft mit v2 und behält ihre eigene Datenbank – so soll es sein."));
  } };

/* 9 · Health Check */
F["itf8-health"] = { title: "Simulator: Health Check nimmt kranke Instanzen raus",
  svg: () => svg(480, 210, ""),
  ui: () => `<label><span>Instanzen: <b data-o="n"></b></span><input type="range" min="1" max="4" value="3" data-i="n"></label>
    <label><span>Fehlgeschlagene /health-Pings von Instanz 2 in Folge: <b data-o="f"></b></span><input type="range" min="0" max="70" value="12" data-i="f"></label>
    <div class="fig-out" data-o="res"></div>`,
  cap: "/health wird jede Minute auf jeder Instanz aufgerufen. Kein 200–299 nach 10 Requests → raus aus dem Load Balancer; nach einer Stunde noch krank → ersetzt.",
  update: root => {
    const n = num(root, "n"), f = num(root, "f");
    setTxt(root, "n", String(n)); setTxt(root, "f", f + (f === 1 ? " Minute" : " Minuten"));
    const sick = n >= 2 && f > 0, state = !sick ? "ok" : f < 10 ? "warn" : f < 60 ? "out" : "repl";
    let body = r(20, 80, 90, 50, { rx: 10, cls: "fx-info" }) + t(65, 102, "Load", { fs: 10.5, fw: 700 }) + t(65, 116, "Balancer", { fs: 10.5, fw: 700 }) + user(40, 40) + l(48, 54, 60, 78, { cls: "thin", arrow: true });
    for (let i = 0; i < n; i++) {
      const y = 20 + i * 46, isTwo = i === 1, st = isTwo && n >= 2 ? state : "ok";
      const cls = st === "ok" ? "fx-ok" : st === "warn" ? "fx-warn" : st === "out" ? "fx-bad" : "fx-info";
      const lab = st === "ok" ? "/health → 200" : st === "warn" ? "/health → 503 (" + f + "/10)" : st === "out" ? "/health → 503 · raus" : "neue Instanz";
      body += box(260, y, 200, 36, `Instanz ${i + 1}|${lab}`, { fs: 9.5, cls, lh: 13 });
      body += st === "out" ? l(110, 105, 258, y + 18, { cls: "bad dash" }) : l(110, 105, 258, y + 18, { cls: "acc", arrow: true, acc: true });
    }
    stage(root, 480, 210, body);
    out(root, n === 1 ? "Mit <b>nur einer Instanz</b> bringt der Health Check kaum etwas: Es gibt keine andere Instanz, zu der der Load Balancer umleiten könnte. Echter Nutzen erst ab 2 Instanzen." :
      { ok: "Alle Instanzen antworten mit 200 – der Load Balancer verteilt auf alle.", warn: `Instanz 2 antwortet mit 503, aber erst ${f} von 10 Requests – sie bekommt noch Traffic.`, out: `Nach 10 fehlgeschlagenen Requests ist Instanz 2 <b>unhealthy</b> und wird <b>aus dem Load Balancer genommen</b>. Die anderen übernehmen.`, repl: "Nach <b>einer Stunde</b> immer noch unhealthy → Instanz 2 wird <b>ersetzt</b>." }[state] +
      "<br>Tipp der Folie: kritische Abhängigkeiten im /health prüfen, den Endpoint aber schnell halten.");
  } };

/* 10 · Inbound vs. Outbound – Two-Tier-Szenario (Animation) */
F["itf8-net"] = { title: "Szenario: sichere Two-Tier-App – Inbound ≠ Outbound",
  svg: () => svg(480, 250,
    r(130, 14, 340, 226, { rx: 14, cls: "fx-soft" }) + t(300, 32, "VNet 10.0.0.0/16", { fs: 10.5, fw: 700 }) +
    user(40, 70) + t(40, 96, "Internet", { fs: 9.5, cls: "fx-sub" }) +
    box(150, 48, 130, 44, "Frontend|Node.js · öffentlich", { fs: 9.5, cls: "fx-info", lh: 13 }) +
    g({ st: 1 }, r(145, 106, 180, 36, { rx: 8, cls: "fx-warn" }) + tl(235, 124, "snet-integration|10.0.1.0/26 → Microsoft.Web", { fs: 8.5, lh: 12 })) +
    box(345, 160, 118, 44, "Backend API|public: off", { fs: 9.5, cls: "fx-vio", lh: 13 }) +
    g({ st: 2 }, r(145, 164, 180, 36, { rx: 8, cls: "fx-ok" }) + tl(235, 182, "snet-private-endpoints|10.0.2.0/27 · PE 10.0.2.4", { fs: 8.5, lh: 12 }) + l(325, 182, 345, 182, { cls: "thin" })) +
    g({ st: 3 }, r(140, 212, 324, 22, { rx: 6, cls: "fx-card" }) + t(302, 227, "Private DNS-Zone privatelink.azurewebsites.net", { fs: 8.5 })) +
    g({ on: "0,1,2,3,4" }, p("M56 70 L150 70", { cls: "acc", arrow: true, acc: true }) + t(100, 62, "Inbound", { fs: 9, fw: 700 })) +
    g({ on: 4 }, p("M235 142 L235 164", { cls: "ok", arrow: true }) + dot("M210 94 L210 106 L235 142 L235 164 L345 182", { dur: 2.4, cls: "fx-ok" }) + tl(396, 124, "Outbound über|VNet Integration", { fs: 9.5, fw: 700, cls: "t-ok", lh: 12 })) +
    g({ on: 5 }, p("M50 90 C70 170 250 150 345 190", { cls: "bad dash", arrow: true }) + t(70, 150, "direkt: 403", { fs: 10, fw: 700, cls: "t-bad" }))),
  steps: [
    "Das <b>Frontend</b> ist öffentlich – Nutzer aus dem Internet erreichen es ganz normal (<b>Inbound</b>). Mit Access Restrictions könnte man die Zugriffe filtern, die App bliebe aber auf einer öffentlichen IP.",
    "Damit das Frontend <b>ins VNet hinein</b> telefonieren kann, bekommt es <b>VNet Integration</b>: ein eigenes, leeres Subnetz (mind. /28, empfohlen /26), delegiert an <code>Microsoft.Web/serverFarms</code>. Das ist <b>nur Outbound</b>.",
    "Das <b>Backend</b> bekommt einen <b>Private Endpoint</b> mit der privaten IP 10.0.2.4 und <b>Public network access: off</b>. Das ist <b>Inbound</b>: Wer darf zum Backend?",
    "Die <b>private DNS-Zone</b> <code>privatelink.azurewebsites.net</code> ist mit dem VNet verknüpft – so löst der Backend-Name im VNet auf 10.0.2.4 auf.",
    "Der Aufruf Frontend → Backend läuft <b>über die VNet Integration</b> und den Private Endpoint – nie über das Internet.",
    "Ein <b>direkter Aufruf des Backends aus dem Internet</b> scheitert mit <b>403 Forbidden</b>. Merksatz: Private Endpoint = wer kommt <b>zur</b> App, VNet Integration = wohin <b>die</b> App kommt."
  ] };
})();
