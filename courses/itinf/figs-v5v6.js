/* IT-Infrastruktur V5 + V6 · Grafiken & Simulatoren (Engine: js/figs.js)
   V5: VM-Namen lesen, VM-Status & Kosten, Zugriffswege, Live Migration, Subnetz-Rechner, NSG-Simulator, Peering.
   V6: Routen-Gewinner, Hub & Spoke, RPO/RTO, Freitag-Szenario, Backup-Ketten, Recovery-Points-Rechner.
   Die Grafiken hängen direkt in den Lektionen (Blöcke { t: "fig", id } in v5-vorlesung.js / v6-vorlesung.js). */
(function () {
const F = window.STUDYOS_FIG, X = window.FX;
if (!F || !X) return;
const { svg, g, t, tl, r, box, c, l, p, dot, cloud, server, user, db, laptop, lock, fmt } = X;
const esc = X.esc;
const q = (root, s) => root.querySelector(s);
const val = (root, name) => (root.querySelector(`input[name=${name}]:checked`) || {}).value;
const on = (root, k) => { const x = root.querySelector(`[data-i=${k}]`); return !!(x && x.checked); };
const num = (root, k) => +(q(root, `[data-i=${k}]`) || {}).value || 0;
const setTxt = (root, k, s) => { const x = q(root, `[data-o=${k}]`); if (x) x.textContent = s; };
const stage = (root, w, h, body) => { q(root, ".fig-stage").innerHTML = svg(w, h, body); };
const out = (root, html) => { q(root, "[data-o=res]").innerHTML = html; };
/* Voreinstellung (Radio) überträgt ihren Wert ins Textfeld, sobald sie gewechselt wird */
const preset = (root, name, k) => { const v = val(root, name), inp = q(root, `[data-i=${k}]`); if (v && root["_" + name] !== v) { root["_" + name] = v; if (root["_" + name + "0"]) inp.value = v; } root["_" + name + "0"] = 1; return inp.value.trim(); };
const seg = (name, items, def) => `<div class="seg">${items.map(([v, lab]) => `<label><input type="radio" name="${name}" value="${esc(v)}"${v === def ? " checked" : ""}> ${lab}</label>`).join("")}</div>`;
const disk = (x, y, cls) => r(x - 10, y - 12, 20, 24, { rx: 4, cls: cls || "fx-ok" }) + l(x - 5, y - 4, x + 5, y - 4, { cls: "thin" }) + l(x - 5, y + 2, x + 5, y + 2, { cls: "thin" });

/* ============================================================ V5 */

/* 1 · VM-Namen lesen */
const FAM = { A: ["General Purpose (Einstieg)", 2], B: ["General Purpose (burstable)", 2], D: ["General Purpose", 4], F: ["Compute Optimized", 2], E: ["Memory Optimized", 8], M: ["Memory Optimized (sehr groß)", 0], L: ["Storage Optimized", 8], NC: ["GPU", 0], ND: ["GPU", 0], NV: ["GPU", 0], HB: ["HPC", 0], HX: ["HPC", 0], FX: ["Compute Optimized", 0] };
const FEATS = { a: "AMD", p: "ARM", d: "Temp-Disk", s: "Premium", m: "mehr RAM", i: "isoliert", l: "wenig RAM", t: "sehr wenig RAM" };
const FEAT = { a: "AMD-Prozessor", p: "ARM-Prozessor (z. B. Azure Cobalt)", d: "lokale Temp-Disk", s: "Premium-Storage-fähig", m: "mehr Arbeitsspeicher", i: "Isolated Size", l: "weniger Arbeitsspeicher", t: "sehr wenig Arbeitsspeicher" };
const parseSku = s => {
  const m = /^(?:Standard_|Basic_)?([A-Z]{1,2})(\d{1,3})([a-z]*)(?:_([A-Z]\d+[A-Za-z]*))?(?:_v(\d))?$/.exec(s.replace(/\s+/g, ""));
  if (!m) return null;
  let fam = m[1], n = +m[2], feats = m[3];
  if (!FAM[fam] && FAM[fam[0]]) { feats = fam.slice(1).toLowerCase() + feats; fam = fam[0]; }
  if (!FAM[fam]) return null;
  return { fam, n, feats, acc: m[4] || "", ver: m[5] ? +m[5] : 1 };
};
F["itf5-size"] = { title: "Rechner: Was steckt im VM-Namen?",
  svg: () => svg(480, 170, ""),
  ui: () => `<label><span>VM-Größe (SKU)</span><input type="text" data-i="sku" value="Standard_D4ads_v6" spellcheck="false" autocomplete="off" style="font-family:var(--f-mono,monospace)"></label>
    ${seg("sz-p", [["Standard_D4ads_v6", "D4ads_v6"], ["Standard_D2s_v6", "D2s_v6"], ["Standard_D2ps_v6", "D2ps_v6"], ["Standard_B2s", "B2s"], ["Standard_B2ms", "B2ms"], ["Standard_F8s_v2", "F8s_v2"], ["Standard_E16as_v5", "E16as_v5"]], "Standard_D4ads_v6")}
    <div class="fig-out" data-o="res"></div>`,
  cap: "Tippe einen Namen ein oder wähle ein Beispiel. RAM wird aus dem Familien-Faktor geschätzt (F ×2, D ×4, E ×8 GiB pro vCPU) – die echten Werte stehen im Katalog bzw. in <code>az vm list-skus</code>.",
  update: root => {
    const s = preset(root, "sz-p", "sku"), k = parseSku(s);
    if (!k) { stage(root, 480, 170, tl(240, 85, "Name nicht erkannt|Format: Standard_&lt;Familie&gt;&lt;vCPUs&gt;&lt;Buchstaben&gt;_v&lt;Version&gt;", { fs: 12, cls: "fx-sub" })); return out(root, "Beispiel: <code>Standard_D4ads_v6</code> – Familie D, 4 vCPUs, a = AMD, d = Temp-Disk, s = Premium Storage, Version 6."); }
    const parts = [[k.fam, "Familie", "fx-info"], [String(k.n), "vCPUs", "fx-acc"]].concat(k.feats.split("").map(ch => [ch, FEATS[ch] || "?", FEAT[ch] ? "fx-vio" : "fx-bad"]));
    if (k.acc) parts.push([k.acc, "Beschleuniger", "fx-warn"]);
    parts.push(["v" + k.ver, k.ver > 1 ? "Version" : "(Version 1)", "fx-ok"]);
    const W = Math.min(64, 440 / parts.length);
    let x = 240 - W * parts.length / 2, body = t(240, 26, "Standard_", { fs: 12, cls: "fx-sub" });
    parts.forEach(([a, b, cls], i) => { body += box(x + 2, 40, W - 4, 44, a, { cls, fs: a.length > 4 ? 11 : 17 }) + tl(x + W / 2, 106, b.replace(" ", "|"), { fs: 9, cls: "fx-sub", lh: 11 }); x += W; });
    let factor = FAM[k.fam][1]; if (k.fam === "B" && k.feats.includes("m")) factor *= 2;
    const cpu = k.feats.includes("p") ? "ARM" : k.feats.includes("a") ? "AMD (x86-64)" : "Intel (x86-64)";
    const ram = factor ? k.n * factor : 0;
    body += r(20, 128, 440, 34, { rx: 8, cls: "fx-soft" }) + t(240, 150, `${k.n} vCPU${k.n > 1 ? "s" : ""} · ${ram ? "≈ " + ram + " GiB RAM" : "RAM laut Katalog"} · ${cpu} · ${k.feats.includes("d") ? "mit Temp-Disk" : "ohne lokale Disk"}`, { fs: 12, fw: 600 });
    stage(root, 480, 170, body);
    const unknown = k.feats.split("").filter(ch => !FEAT[ch]);
    out(root, `<b>${esc(s)}</b>: ${FAM[k.fam][0]}, ${k.n} vCPUs${ram ? `, ≈ ${ram} GiB RAM (Faktor ${factor})` : ""}, CPU: ${cpu}.<br>` +
      (k.feats ? k.feats.split("").filter(ch => FEAT[ch]).map(ch => `<b>${ch}</b> = ${FEAT[ch]}`).join(" · ") : "keine Zusatzbuchstaben") +
      (k.feats.includes("d") ? "" : " · <i>kein „d“: keine lokale Temp-Disk</i>") + (k.feats.includes("a") || k.feats.includes("p") ? "" : " · <i>weder „a“ noch „p“: Intel</i>") +
      (unknown.length ? `<br>Unbekannte Buchstaben: ${unknown.join(", ")}` : "") + `<br>Version ${k.ver}: ${k.ver >= 5 ? "neuere Hardware-Generation, meist besseres Preis-Leistungs-Verhältnis" : "ältere Hardware-Generation"}.`);
  } };

/* 2 · Status & Kosten */
F["itf5-state"] = { title: "Simulator: Was kostet eine VM, die „aus“ ist?",
  svg: () => svg(480, 230, ""),
  ui: () => `${seg("st-s", [["run", "▶ Läuft"], ["os", "⏻ Im OS heruntergefahren"], ["dea", "■ Im Portal gestoppt (deallocated)"]], "os")}
    <div class="seg"><label><input type="checkbox" data-i="pip" checked> Standard Public IP</label><label><input type="checkbox" data-i="dd" checked> Datendisk</label><label><input type="checkbox" data-i="bas"> Bastion</label><label><input type="checkbox" data-i="restart"> danach wieder starten</label></div>
    <div class="fig-out" data-o="res"></div>`,
  cap: "Rot = wird verrechnet, grün = kostet nichts. Achtung: Herunterfahren im Betriebssystem spart keine Compute-Kosten.",
  update: root => {
    const s = val(root, "st-s") || "run", pip = on(root, "pip"), dd = on(root, "dd"), bas = on(root, "bas"), rs = on(root, "restart");
    const alloc = s !== "dea", moved = s === "dea" && rs;
    let body = r(10, 14, 220, 150, { cls: "fx-soft", rx: 12 }) + t(120, 32, moved ? "Server A (alt)" : "Physischer Server A", { fs: 11, fw: 700 }) +
      r(26, 44, 120, 64, { rx: 8, cls: alloc ? (s === "run" ? "fx-ok" : "fx-warn") : "fx-ghost" }) + t(86, 64, alloc ? "VM" : "frei", { fs: 12, fw: 700 }) +
      t(86, 80, s === "run" ? "läuft" : s === "os" ? "aus, aber alloziert" : "für andere nutzbar", { fs: 9.5, cls: "fx-sub" }) +
      t(86, 98, alloc ? "Compute kostet" : "Compute: 0 €", { fs: 10, fw: 700, cls: alloc ? "t-bad" : "t-ok" }) +
      r(158, 44, 60, 64, { rx: 8, cls: "fx-card" }) + t(188, 62, "Temp-", { fs: 10 }) + t(188, 75, "Disk", { fs: 10 }) +
      t(188, 96, s === "dea" ? "geleert" : "test123", { fs: 9.5, fw: 600, cls: s === "dea" ? "t-bad" : "" }) +
      t(120, 128, "Temp-Disk sitzt im Server selbst", { fs: 9.5, cls: "fx-sub" }) + t(120, 148, "kostet nichts extra – ist aber flüchtig", { fs: 9.5, cls: "fx-sub" });
    if (moved) body += r(10, 172, 220, 50, { cls: "fx-ok", rx: 10 }) + t(120, 192, "Neustart → meist Server B", { fs: 11, fw: 700 }) + t(120, 210, "Temp-Disk leer, Managed Disks wieder dran", { fs: 9.5, cls: "fx-sub" });
    const items = [["OS-Disk (Managed)", true], dd && ["Datendisk (Managed)", true], pip && ["Standard Public IP", true], bas && ["Azure Bastion", true]].filter(Boolean);
    body += r(246, 14, 224, 150, { cls: "fx-soft", rx: 12 }) + t(358, 32, "Remote-Storage & Netzwerk", { fs: 11, fw: 700 });
    items.forEach(([n], i) => { const y = 46 + i * 28; body += r(258, y, 200, 24, { rx: 6, cls: "fx-bad" }) + t(266, y + 16, n, { a: "start", fs: 10.5, fw: 600 }) + t(450, y + 16, "€", { a: "end", fs: 11, fw: 700 }); });
    body += p(`M218 76 L246 76`, { cls: "fx-dashacc" }) + t(358, 158, "läuft unabhängig vom VM-Status weiter", { fs: 9.5, cls: "fx-sub" });
    stage(root, 480, moved ? 230 : 174, body);
    const costs = [alloc && "<b>Compute</b>", "OS-Disk", dd && "Datendisk", pip && "Standard Public IP", bas && "Bastion"].filter(Boolean);
    out(root, `${s === "run" ? "Die VM läuft." : s === "os" ? "Im Betriebssystem heruntergefahren: Die VM ist aus, <b>bleibt aber auf dem Server alloziert</b> – niemand sonst kann die Ressourcen nutzen." : "Im Portal gestoppt (<code>az vm deallocate</code>): Die physischen Ressourcen sind <b>freigegeben</b>."}<br>` +
      `Wird verrechnet: ${costs.join(" · ")}${alloc ? "" : " – aber kein Compute (und damit keine Windows-Lizenz, die steckt im Stundenpreis)"}.` +
      (s === "dea" ? `<br>${rs ? "Beim Neustart landet die VM meist auf einem <b>anderen Server</b> – die Datei auf der Temp-Disk ist <b>weg</b>." : "Startet man sie wieder, landet sie meist auf einem anderen Server – die Temp-Disk ist dann leer."}` : s === "os" ? "<br>Kosten spart man so <b>keine</b>. Tipp: <code>az vm stop</code> lässt die VM ebenfalls alloziert." : ""));
  } };

/* 3 · Zugriffswege */
F["itf5-jump"] = { title: "Vier Wege auf eine VM",
  svg: () => svg(480, 270,
    laptop(40, 130) + t(40, 156, "Admin", { fs: 10.5 }) + t(40, 170, "203.0.113.7", { fs: 9, cls: "fx-sub" }) +
    cloud(130, 132, 0.9) + t(134, 136, "Internet", { fs: 10, fw: 600 }) +
    r(206, 14, 266, 244, { cls: "fx-ghost", rx: 12 }) + t(339, 30, "VNet 10.0.0.0/16", { fs: 10.5, fw: 700 }) +
    r(326, 44, 136, 200, { cls: "fx-soft", rx: 10 }) + t(394, 60, "AppSubnet 10.0.2.0/24", { fs: 9.5, fw: 600 }) +
    [0, 1, 2].map(i => server(372, 98 + i * 52) + t(420, 96 + i * 52, "10.0.2." + (4 + i), { fs: 9.5 })).join("") +
    g({ on: 0 }, [0, 1, 2].map(i => box(222, 78 + i * 52, 82, 22, "Public IP + NSG", { fs: 8.5, cls: "fx-bad" }) + l(304, 89 + i * 52, 350, 92 + i * 52, { cls: "thin" })).join("") +
      p("M62 122 C110 60 170 80 222 89", { cls: "fx-dashacc", arrow: true }) + t(118, 72, "jede VM im Internet", { fs: 10, fw: 700, cls: "t-bad" })) +
    g({ on: "1,2" }, r(212, 108, 106, 78, { cls: "fx-warn", rx: 8 }) + t(265, 126, "Jump Host", { fs: 10.5, fw: 700 }) + t(265, 141, "eigenes Subnetz", { fs: 8.5, cls: "fx-sub" }) +
      t(265, 157, "Public IP", { fs: 9 }) + t(265, 173, "NSG: 22 nur von .7", { fs: 8.5, fw: 600 }) + lock(318, 104, { cls: "fx-acc" })) +
    g({ on: 1 }, p("M62 130 L212 140", { cls: "acc", arrow: true, acc: true }) + t(136, 112, "SSH :22", { fs: 10, fw: 700 })) +
    g({ on: 2 }, p("M62 130 L212 140", { cls: "acc", arrow: true, acc: true }) + p("M314 146 C336 146 340 150 352 150", { cls: "acc", arrow: true, acc: true }) +
      dot("M62 130 L212 140 L314 146 L352 150", { dur: 2.6 }) + t(264, 210, "ssh -J azureuser@jump", { fs: 9.5, fw: 700 }) + t(264, 224, "azureuser@10.0.2.5", { fs: 9.5, fw: 700 })) +
    g({ on: 3 }, r(212, 108, 106, 78, { cls: "fx-ok", rx: 8 }) + t(264, 130, "Azure Bastion", { fs: 10.5, fw: 700 }) + t(264, 146, "verwaltet", { fs: 9, cls: "fx-sub" }) + t(264, 162, "TLS 443 · Browser", { fs: 9 }) +
      p("M62 130 L212 140", { cls: "acc", arrow: true, acc: true }) + t(136, 106, "zuerst Entra-Login", { fs: 9.5, fw: 700 }) + t(136, 118, "am Portal", { fs: 9.5, fw: 700 }) +
      p("M314 146 L352 150", { cls: "acc", arrow: true, acc: true }) + t(264, 214, "VMs ohne Public IP", { fs: 9.5, fw: 700, cls: "t-ok" })) +
    g({ on: 4 }, [0, 1, 2].map(i => box(222, 78 + i * 52, 82, 22, i === 1 ? "22 offen · 3 h" : "22 zu", { fs: 9, cls: i === 1 ? "fx-ok" : "fx-mute" }) + l(304, 89 + i * 52, 350, 92 + i * 52, { cls: "thin" })).join("") +
      t(118, 72, "Defender for Cloud", { fs: 10, fw: 700 }) + t(118, 86, "öffnet auf Anfrage", { fs: 9.5, cls: "fx-sub" }) + p("M62 126 C120 120 180 136 222 141", { cls: "acc", arrow: true, acc: true }))),
  steps: [
    "<b>1 · Public IP mit NSG</b> direkt auf jeder VM: am einfachsten, aber <b>jede VM hängt im Internet</b> – nur für schnelle Tests.",
    "<b>2 · Jump Host</b>: ein einzelner, <b>gehärteter Server mit Public IP</b> in eigenem Subnetz. Seine NSG lässt nur <b>Port 22</b> und nur von der Admin-IP zu. Die Ziel-VMs haben <b>nur private IPs</b>.",
    "Mit <code>ssh -J</code> springt man über den Jump Host zum Ziel. Aber: Der Jump Host muss <b>selbst betrieben und gepatcht</b> werden, und wer auf ihm landet, ist schon im Netz.",
    "<b>3 · Azure Bastion</b>: verwalteter Dienst, <b>empfohlener Standard</b>. Erst Entra-Login am Portal, dann RDP/SSH im Browser über TLS 443 – <b>keine Public IP, kein RDP-Client</b>. Developer-SKU: gratis, aber nur eine Verbindung gleichzeitig.",
    "<b>4 · Just-in-Time</b>: Defender for Cloud öffnet den Port in der NSG <b>nur auf Anfrage und zeitlich begrenzt</b>, z. B. für die eigene IP. Braucht <b>Defender for Servers Plan 2</b> – Aufwand und Kosten."
  ] };

/* 4 · Live Migration */
const pages = (x, y, cls) => [0, 1, 2, 3, 4, 5].map(i => r(x + (i % 3) * 22, y + Math.floor(i / 3) * 18, 18, 14, { rx: 3, cls: typeof cls === "function" ? cls(i) : cls })).join("");
F["itf5-live"] = { title: "Live Migration: Die VM zieht im laufenden Betrieb um",
  svg: () => svg(480, 250,
    r(10, 20, 190, 150, { cls: "fx-soft", rx: 12 }) + t(105, 38, "Host A (Fehler vorhergesagt)", { fs: 10.5, fw: 700 }) +
    r(280, 20, 190, 150, { cls: "fx-soft", rx: 12 }) + t(375, 38, "Host B", { fs: 10.5, fw: 700 }) +
    g({ on: "0,1,2,3" }, r(30, 52, 150, 100, { rx: 10, cls: "fx-ok" }) + t(105, 70, "VM läuft", { fs: 11, fw: 700 }) + pages(72, 84, "fx-card") + t(105, 140, "Arbeitsspeicher", { fs: 9, cls: "fx-sub" })) +
    g({ on: 4 }, r(30, 52, 150, 100, { rx: 10, cls: "fx-ghost" }) + t(105, 104, "frei", { fs: 11, cls: "fx-sub" })) +
    g({ st: 0 }, r(300, 52, 150, 100, { rx: 10, cls: "fx-ghost" }) + t(375, 70, "Ziel-VM vorbereitet", { fs: 10.5, fw: 600 })) +
    g({ st: 1 }, pages(342, 84, i => i === 1 || i === 4 ? "fx-warn" : "fx-info") + p("M180 100 L300 100", { cls: "acc", arrow: true, acc: true }) + dot("M180 100 L300 100", { dur: 1.4 }) + t(240, 92, "RAM kopieren", { fs: 9.5, fw: 600 })) +
    g({ on: 2 }, t(240, 122, "dirty pages nachkopieren", { fs: 9.5, fw: 700, cls: "t-acc" })) +
    g({ on: 3 }, r(196, 112, 88, 30, { rx: 8, cls: "fx-warn" }) + t(240, 126, "kurze Pause", { fs: 9.5, fw: 700 }) + t(240, 138, "≤ 5 Sekunden", { fs: 9, fw: 600 })) +
    g({ st: 4 }, r(300, 52, 150, 100, { rx: 10, cls: "fx-ok" }) + t(375, 70, "VM läuft weiter", { fs: 11, fw: 700 }) + pages(342, 84, "fx-info") + t(375, 140, "genau an derselben Stelle", { fs: 9, cls: "fx-sub" })) +
    r(140, 186, 200, 56, { cls: "fx-info", rx: 10 }) + t(240, 202, "Remote-Storage", { fs: 10.5, fw: 700 }) + disk(204, 224) + disk(240, 224) + disk(276, 224) +
    g({ on: "0,1,2,3" }, l(105, 152, 190, 186, { cls: "thin" })) + g({ st: 4 }, l(375, 152, 290, 186, { cls: "thin" })) +
    g({ st: 5 }, t(240, 180, "Managed Disks wandern nicht mit", { fs: 10, fw: 700, cls: "t-ok" }))),
  steps: [
    "Die Plattform sagt auf <b>Host A</b> einen Hardwarefehler voraus. Microsoft bereitet auf <b>Host B</b> eine Ziel-VM vor.",
    "<b>Während die VM weiterläuft</b>, wird ihr Arbeitsspeicher auf Host B kopiert.",
    "Inzwischen geänderte Seiten (<b>dirty pages</b>, orange) werden in weiteren Runden nachkopiert – so lange, bis nur noch sehr wenig übrig ist.",
    "Dann wird die VM <b>kurz pausiert</b>: die letzten Seiten sowie CPU- und Gerätezustand gehen hinüber. Typisch <b>höchstens 5 Sekunden</b> – Anwendungen merken davon meist nichts.",
    "Die VM läuft auf Host B <b>genau an der Stelle weiter</b>, an der sie aufgehört hat.",
    "Die <b>Managed Disks</b> müssen nicht mitwandern – sie liegen im Remote-Storage und werden einfach neu verbunden."
  ] };

/* 5 · Subnetz-Rechner */
const ip2n = s => { const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s); if (!m) return null; const a = m.slice(1).map(Number); if (a.some(x => x > 255)) return null; return ((a[0] << 24) >>> 0) + (a[1] << 16) + (a[2] << 8) + a[3]; };
const n2ip = n => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
F["itf5-subnet"] = { title: "Rechner: Wie viele Adressen bleiben im Subnetz?",
  svg: () => svg(480, 150, ""),
  ui: () => `<label><span>Subnetz (CIDR)</span><input type="text" data-i="cidr" value="10.0.1.0/26" spellcheck="false" autocomplete="off" style="font-family:var(--f-mono,monospace)"></label>
    ${seg("sn-p", [["10.0.0.0/24", "/24"], ["10.0.1.0/26", "/26"], ["10.0.1.64/27", "/27"], ["10.0.2.0/29", "/29"], ["10.0.8.0/22", "/22"]], "10.0.1.0/26")}
    <div class="fig-out" data-o="res"></div>`,
  cap: "Azure reserviert in jedem Subnetz fünf Adressen: die ersten vier und die letzte. Kleinstes IPv4-Subnetz ist /29.",
  update: root => {
    const s = preset(root, "sn-p", "cidr"), m = /^([\d.]+)\/(\d{1,2})$/.exec(s.replace(/\s+/g, "")), ipn = m && ip2n(m[1]), pre = m ? +m[2] : -1;
    if (ipn == null || pre < 8 || pre > 32) { stage(root, 480, 150, tl(240, 75, "Format: a.b.c.d/Präfix|z. B. 10.0.1.0/26", { fs: 12, cls: "fx-sub" })); return out(root, "Gib ein Subnetz in CIDR-Schreibweise ein, z. B. <code>10.0.1.0/26</code>."); }
    if (pre > 29) { stage(root, 480, 150, tl(240, 75, "/" + pre + " ist zu klein|Azure erlaubt höchstens /29", { fs: 12, fw: 600, cls: "t-bad" })); return out(root, `Ein /${pre} hätte nur ${Math.pow(2, 32 - pre)} Adressen – nach den 5 reservierten bliebe nichts übrig. Das <b>kleinste IPv4-Subnetz in Azure ist /29</b> (8 − 5 = 3 nutzbar).`); }
    const size = Math.pow(2, 32 - pre), net = Math.floor(ipn / size) * size, last = net + size - 1, usable = size - 5;
    const cells = [["Netz", net, "fx-bad"], ["Gateway", net + 1, "fx-bad"], ["DNS", net + 2, "fx-bad"], ["DNS", net + 3, "fx-bad"], ["frei ab", net + 4, "fx-ok"], ["…", null, "fx-ok"], ["frei bis", last - 1, "fx-ok"], ["Broadcast", last, "fx-bad"]];
    const CW = [46, 58, 44, 44, 54, 88, 54, 64];
    let x = 14, body = "";
    cells.forEach(([lab, n, cls], i) => { const w = CW[i]; body += r(x, 30, w - 4, 46, { rx: 6, cls }) + t(x + (w - 4) / 2, 50, lab, { fs: 9.5, fw: 600 }) + t(x + (w - 4) / 2, 66, n == null ? usable > 3 ? (usable - 2).toLocaleString("de-AT") + " weitere" : "–" : "." + (n & 255), { fs: 10 }); x += w; });
    body += t(240, 18, n2ip(net) + "/" + pre + " · " + size.toLocaleString("de-AT") + " Adressen", { fs: 12, fw: 700 }) +
      r(14, 92, 452 * 5 / Math.max(size, 8) < 8 ? 8 : 452 * 5 / size, 18, { rx: 4, cls: "fx-bad" }) + r(14 + Math.max(8, 452 * 5 / size), 92, 452 - Math.max(8, 452 * 5 / size), 18, { rx: 4, cls: "fx-ok" }) +
      t(240, 132, `${size.toLocaleString("de-AT")} − 5 = ${usable.toLocaleString("de-AT")} nutzbare Adressen (${fmt(100 * usable / size, 1)} %)`, { fs: 12, fw: 700 });
    stage(root, 480, 146, body);
    out(root, `${net !== ipn ? `Hinweis: <code>${esc(m[1])}</code> ist keine Netzadresse – das Subnetz beginnt bei <b>${n2ip(net)}</b>.<br>` : ""}` +
      `Netzwerkadresse <b>${n2ip(net)}</b> · Default Gateway <b>${n2ip(net + 1)}</b> · Azure-DNS <b>${n2ip(net + 2)}</b> und <b>${n2ip(net + 3)}</b> · Broadcast <b>${n2ip(last)}</b><br>` +
      `Erste nutzbare Adresse: <b>${n2ip(net + 4)}</b>, letzte: <b>${n2ip(last - 1)}</b> → <b>${usable.toLocaleString("de-AT")}</b> nutzbar.${pre === 29 ? " Das ist das kleinste mögliche Subnetz." : ""}${pre === 26 ? " Ein /26 ist auch die Mindestgröße für das AzureBastionSubnet." : ""}`);
  } };

/* 6 · NSG-Simulator */
const SRC = { inet: "Internet", vnet: "VM im selben VNet", lb: "Azure Load Balancer" };
const PORTS = { 22: "SSH", 80: "HTTP", 443: "HTTPS", 3389: "RDP" };
const CUSTOM = [
  { k: "rdp", pr: 100, name: "RDP-inbound", port: 3389, src: "any", act: "Allow" },
  { k: "ssh", pr: 110, name: "Allow-SSH", port: 22, src: "inet", act: "Allow" },
  { k: "web", pr: 120, name: "Allow-HTTPS", port: 443, src: "inet", act: "Allow" },
  { k: "deny", pr: 200, name: "Deny-SSH-intern", port: 22, src: "vnet", act: "Deny" }
];
const DEF = [
  { pr: 65000, name: "AllowVnetInBound", port: "*", src: "vnet", act: "Allow" },
  { pr: 65001, name: "AllowAzureLoadBalancerInBound", port: "*", src: "lb", act: "Allow" },
  { pr: 65500, name: "DenyAllInBound", port: "*", src: "any", act: "Deny" }
];
const srcLab = s => s === "any" ? "Any" : s === "inet" ? "Internet" : s === "vnet" ? "VirtualNetwork" : "AzureLoadBalancer";
const evalNsg = (rules, src, port) => { for (let i = 0; i < rules.length; i++) { const R = rules[i]; if ((R.src === "any" || R.src === src) && (R.port === "*" || R.port === port)) return i; } return -1; };
F["itf5-nsg"] = { title: "Simulator: Welche NSG-Regel entscheidet?",
  svg: () => svg(480, 300, ""),
  ui: () => `${seg("ns-s", Object.entries(SRC), "inet")}
    ${seg("ns-p", Object.entries(PORTS).map(([k, v]) => [k, `${v} (${k})`]), "80")}
    <div class="seg">${CUSTOM.map(R => `<label><input type="checkbox" data-i="${R.k}"${R.k === "rdp" ? " checked" : ""}> ${R.pr} · ${R.act} ${R.port} von ${srcLab(R.src)}</label>`).join("")}</div>
    ${seg("ns-l", [["sub", "NSG am Subnetz"], ["both", "Subnetz + NIC-NSG (nur Default-Regeln)"], ["none", "keine NSG"]], "sub")}
    <div class="fig-out" data-o="res"></div>`,
  cap: "First Match: Die Regeln werden von der kleinsten Prioritätszahl an geprüft, die erste passende entscheidet. Hängen zwei NSGs, müssen beide erlauben.",
  update: root => {
    const src = val(root, "ns-s") || "inet", port = +(val(root, "ns-p") || 80), lv = val(root, "ns-l") || "sub";
    const rules = CUSTOM.filter(R => on(root, R.k)).concat(DEF), hit = evalNsg(rules, src, port), okSub = lv === "none" || rules[hit].act === "Allow";
    const nicHit = evalNsg(DEF, src, port), okNic = lv !== "both" || DEF[nicHit].act === "Allow", ok = okSub && okNic;
    const H = 40 + (lv === "none" ? 1 : rules.length + (lv === "both" ? DEF.length + 1 : 0)) * 24 + 40;
    let body = t(10, 20, `Eingehend: ${SRC[src]} → VM, Port ${port} (${PORTS[port]})`, { a: "start", fs: 12, fw: 700 }), y = 32;
    const rows = (list, h, title, skip) => {
      body += t(10, y + 14, title, { a: "start", fs: 10.5, fw: 700, cls: "fx-sub" }); y += 20;
      list.forEach((R, i) => { const cls = skip ? "fx-mute" : i === h ? (R.act === "Allow" ? "fx-ok" : "fx-bad") : i < h ? "fx-card" : "fx-mute";
        body += r(10, y, 540, 20, { rx: 5, cls }) + t(16, y + 14, String(R.pr), { a: "start", fs: 9.5, fw: 700 }) + t(62, y + 14, R.name, { a: "start", fs: 9.5 }) +
          t(270, y + 14, srcLab(R.src), { a: "start", fs: 9.5 }) + t(392, y + 14, R.port === "*" ? "Any" : String(R.port), { a: "start", fs: 9.5 }) +
          t(542, y + 14, skip ? "–" : i === h ? "← " + R.act : i < h ? "passt nicht" : "nicht geprüft", { a: "end", fs: 9.5, fw: i === h ? 700 : 400 }); y += 24; });
    };
    if (lv === "none") { body += r(10, y + 4, 540, 20, { rx: 5, cls: "fx-ok" }) + t(280, y + 18, "Keine NSG: Diese Ebene lässt alles durch", { fs: 10.5, fw: 600 }); y += 30; }
    else { rows(rules, hit, "NSG am Subnetz (zuerst geprüft)", false); if (lv === "both") rows(DEF, nicHit, "NSG an der NIC (danach)", !okSub); }
    body += r(170, y + 8, 220, 28, { rx: 8, cls: ok ? "fx-ok" : "fx-bad" }) + t(280, y + 27, ok ? "✓ Verbindung kommt durch" : "✕ Paket wird verworfen", { fs: 12, fw: 700 });
    stage(root, 560, Math.max(H, y + 44), body);
    const R = lv === "none" ? null : rules[hit];
    out(root, lv === "none" ? "Ohne NSG wird nichts gefiltert – auch nicht innerhalb desselben Subnetzes. Nur für Tests." :
      `Subnetz-NSG: <b>${R.name}</b> (Priorität ${R.pr}) passt als erste → <b>${R.act}</b>. Alle Regeln darunter werden nicht mehr geprüft.` +
      (lv === "both" ? `<br>NIC-NSG: ${okSub ? `<b>${DEF[nicHit].name}</b> → <b>${DEF[nicHit].act}</b>.` : "wird gar nicht mehr erreicht."} ${okSub && !okNic ? "Die Subnetz-NSG erlaubt, die NIC-NSG nicht – <b>beide müssen erlauben</b>. Darum: lieber eine NSG pro Subnetz." : ""}` : "") +
      (ok && src !== "vnet" ? "<br>Stateful: Die Antwort darf automatisch wieder hinaus, ohne eigene Outbound-Regel." : "") +
      (src === "inet" && port === 80 && !on(root, "web") && R.name === "DenyAllInBound" ? "<br>Wie im Vortrag: HTTP passt weder auf die RDP-Regel noch auf AllowVnetInBound noch auf die Load-Balancer-Regel und landet bei DenyAllInBound." : ""));
  } };

/* 7 · Peering nicht transitiv */
const vnet = (x, y, n, a, cls) => r(x, y, 110, 56, { rx: 10, cls: cls || "fx-info" }) + t(x + 55, y + 24, n, { fs: 11.5, fw: 700 }) + t(x + 55, y + 40, a, { fs: 9.5, cls: "fx-sub" });
F["itf5-peer"] = { title: "VNet Peering ist nicht transitiv",
  svg: () => svg(480, 250,
    vnet(20, 30, "VNet A", "10.1.0.0/16") + vnet(350, 30, "VNet C", "10.3.0.0/16") +
    g({ on: "0,1,2" }, vnet(185, 170, "VNet B", "10.2.0.0/16")) +
    g({ on: "0,1,2" }, l(90, 86, 210, 170, { cls: "acc" }) + l(390, 86, 270, 170, { cls: "acc" }) + t(118, 136, "Peering", { fs: 10, fw: 600 }) + t(362, 136, "Peering", { fs: 10, fw: 600 })) +
    g({ on: 1 }, p("M130 58 L350 58", { cls: "fx-dashacc" }) + t(240, 50, "✕ A → C: keine Verbindung", { fs: 11, fw: 700, cls: "t-bad" })) +
    g({ on: 2 }, l(130, 58, 350, 58, { cls: "acc" }) + t(240, 50, "direktes Peering A ↔ C (Mesh)", { fs: 11, fw: 700, cls: "t-ok" })) +
    g({ on: 3 }, r(170, 160, 140, 80, { rx: 12, cls: "fx-warn" }) + t(240, 180, "Hub-VNet", { fs: 11.5, fw: 700 }) + t(240, 198, "Firewall / NVA", { fs: 10 }) + t(240, 214, "IP Forwarding", { fs: 9.5, cls: "fx-sub" }) +
      l(90, 86, 200, 160, { cls: "acc" }) + l(390, 86, 280, 160, { cls: "acc" }) +
      p("M80 86 L220 196 L400 86", { cls: "fx-dashacc", arrow: true }) + dot("M80 86 L220 196 L400 86", { dur: 2.6 }) + t(240, 130, "UDR in den Spokes:", { fs: 9.5, fw: 600 }) + t(240, 144, "10.3.0.0/16 → Virtual appliance", { fs: 9.5 }))),
  steps: [
    "A ist mit B gepeert, B mit C. Peering läuft über das <b>Azure-Backbone</b> – regional oder global, auch über Subscriptions und Tenants.",
    "Trotzdem gibt es <b>keine Verbindung zwischen A und C</b>: Peering ist <b>nicht transitiv</b>. Das kann gewollt sein, z. B. wenn aller Verkehr über eine zentrale Firewall laufen soll.",
    "Lösung 1: A und C <b>direkt peeren</b> (Mesh). Bei vielen VNets werden das schnell sehr viele Peerings.",
    "Lösung 2: <b>Hub &amp; Spoke</b>. Im Hub steht eine Firewall bzw. NVA mit <b>IP Forwarding</b>, die Spokes leiten den Verkehr per <b>User-Defined Route</b> dorthin (Service Chaining). Alternative: Gateway Transit über ein VPN Gateway im Hub."
  ] };

/* ============================================================ V6 */

/* 8 · Routen-Gewinner */
const SYS = [
  { pre: "10.10.0.0/16", hop: "Virtual network", src: "System" },
  { pre: "0.0.0.0/0", hop: "Internet", src: "System" },
  { pre: "10.0.0.0/8", hop: "None", src: "System" },
  { pre: "172.16.0.0/12", hop: "None", src: "System" },
  { pre: "192.168.0.0/16", hop: "None", src: "System" }
];
const OPT = [
  { k: "peer", pre: "10.20.0.0/16", hop: "VNet peering", src: "System", lab: "Peering mit VNet 10.20.0.0/16" },
  { k: "u1", pre: "10.10.2.0/24", hop: "Virtual appliance 10.10.9.4", src: "UDR", lab: "UDR 10.10.2.0/24 → Firewall (Backend)" },
  { k: "u2", pre: "0.0.0.0/0", hop: "Virtual appliance 10.10.9.4", src: "UDR", lab: "UDR 0.0.0.0/0 → Firewall" },
  { k: "u3", pre: "10.10.0.0/16", hop: "Virtual appliance 10.10.9.4", src: "UDR", lab: "UDR 10.10.0.0/16 → Firewall" },
  { k: "u4", pre: "10.20.0.0/16", hop: "None", src: "UDR", lab: "UDR 10.20.0.0/16 → None" }
];
const RANK = { UDR: 0, BGP: 1, System: 2 };
const inPre = (ipn, pre) => { const [a, b] = pre.split("/"), n = +b, base = ip2n(a); if (!n) return true; const sz = Math.pow(2, 32 - n); return Math.floor(ipn / sz) === Math.floor(base / sz); };
F["itf6-route"] = { title: "Übung: Welche Route gewinnt?",
  svg: () => svg(480, 260, ""),
  ui: () => `<label><span>Ziel-IP (VM im Subnetz 10.10.1.0/24 sendet)</span><input type="text" data-i="dst" value="10.10.2.5" spellcheck="false" autocomplete="off" style="font-family:var(--f-mono,monospace)"></label>
    ${seg("rt-p", [["10.10.2.5", "Backend 10.10.2.5"], ["10.10.1.20", "Nachbar 10.10.1.20"], ["10.20.1.4", "anderes VNet 10.20.1.4"], ["8.8.8.8", "Internet 8.8.8.8"], ["192.168.1.10", "192.168.1.10"], ["10.30.0.5", "10.30.0.5"]], "10.10.2.5")}
    <div class="seg">${OPT.map(o => `<label><input type="checkbox" data-i="${o.k}"${o.k === "u1" || o.k === "peer" ? " checked" : ""}> ${o.lab}</label>`).join("")}</div>
    <div class="fig-out" data-o="res"></div>`,
  cap: "Zuerst Longest Prefix Match über alle Routen. Nur bei gleichem Präfix entscheidet die Quelle: UDR vor BGP vor System – die verdrängte System Route wird Invalid.",
  update: root => {
    const s = preset(root, "rt-p", "dst"), ipn = ip2n(s);
    const routes = SYS.map(x => Object.assign({}, x)).concat(OPT.filter(o => on(root, o.k)).map(o => Object.assign({}, o)));
    /* gleiches Präfix: nur die Quelle mit dem besten Rang bleibt aktiv */
    routes.forEach(R => { R.invalid = routes.some(o => o !== R && o.pre === R.pre && RANK[o.src] < RANK[R.src]); R.bits = +R.pre.split("/")[1]; });
    const sameUdr = OPT.filter(o => o.src === "UDR" && on(root, o.k)).map(o => o.pre), dup = sameUdr.find((x, i) => sameUdr.indexOf(x) !== i);
    let body = t(10, 18, "Route Table des Subnetzes 10.10.1.0/24 (effektive Routen)", { a: "start", fs: 11.5, fw: 700 });
    const H = 30 + routes.length * 24 + 34;
    if (ipn == null) { routes.forEach((R, i) => { const y = 28 + i * 24; body += r(10, y, 460, 20, { rx: 5, cls: R.invalid ? "fx-mute" : "fx-card" }) + t(18, y + 14, R.pre, { a: "start", fs: 10, fw: 700 }) + t(140, y + 14, R.hop, { a: "start", fs: 10 }) + t(462, y + 14, R.src + (R.invalid ? " · Invalid" : ""), { a: "end", fs: 9.5 }); });
      stage(root, 480, H, body); return out(root, "Gib eine gültige IPv4-Adresse ein, z. B. <code>10.10.2.5</code>."); }
    const act = routes.filter(R => !R.invalid), match = act.filter(R => inPre(ipn, R.pre)), best = Math.max(...match.map(R => R.bits)), win = match.filter(R => R.bits === best).sort((a, b) => RANK[a.src] - RANK[b.src])[0];
    routes.sort((a, b) => b.bits - a.bits || RANK[a.src] - RANK[b.src]).forEach((R, i) => { const y = 28 + i * 24, m = !R.invalid && inPre(ipn, R.pre), w = R === win;
      body += r(10, y, 460, 20, { rx: 5, cls: w ? (R.hop === "None" ? "fx-bad" : "fx-ok") : R.invalid ? "fx-mute" : m ? "fx-info" : "fx-card" }) + t(18, y + 14, R.pre, { a: "start", fs: 10, fw: 700 }) +
        t(118, y + 14, R.hop, { a: "start", fs: 9.5 }) + t(278, y + 14, R.src, { a: "start", fs: 9.5 }) +
        t(462, y + 14, w ? "★ gewinnt" : R.invalid ? "Invalid" : m ? "passt, /" + R.bits + " zu kurz" : "passt nicht", { a: "end", fs: 9.5, fw: w ? 700 : 400 }); });
    const yb = 28 + routes.length * 24 + 6;
    body += r(90, yb, 300, 26, { rx: 8, cls: win.hop === "None" ? "fx-bad" : "fx-ok" }) + t(240, yb + 18, `${esc(s)} → ${win.hop === "None" ? "verworfen (None)" : win.hop}`, { fs: 11.5, fw: 700 });
    stage(root, 480, yb + 34, body);
    const inv = routes.filter(R => R.invalid);
    out(root, `Passende Routen: ${match.map(R => `${R.pre} (${R.src})`).join(", ")}. Am spezifischsten ist <b>/${best}</b> → <b>${win.pre} · ${win.hop}</b>.` +
      (match.filter(R => R.bits === best).length > 1 ? " Gleiches Präfix – die UDR gewinnt vor der System Route." : "") +
      (inv.length ? `<br>Invalid (von einer UDR mit gleichem Präfix verdrängt): ${inv.map(R => `${R.pre} → ${R.hop}`).join(", ")}.` : "") +
      (win.hop === "None" && win.pre === "10.0.0.0/8" ? "<br>Ein privater Bereich außerhalb des eigenen VNets – ohne Peering oder Gateway wird der Traffic verworfen." : "") +
      (dup ? `<br>⚠ In echt nicht erlaubt: zwei UDRs mit demselben Präfix (${dup}) in einer Route Table.` : ""));
  } };

/* 9 · Hub & Spoke / Beispiel Microsoft Learn */
F["itf6-hub"] = { title: "Routing und NSG im Zusammenspiel: das Beispiel aus Microsoft Learn",
  svg: () => svg(480, 290,
    r(8, 14, 300, 268, { cls: "fx-ghost", rx: 12 }) + t(158, 30, "VNet 1", { fs: 11, fw: 700 }) +
    box(22, 44, 120, 56, "Subnetz 1", { cls: "fx-info", fs: 11, sub: "Frontend" }) + box(22, 120, 120, 56, "Subnetz 2", { cls: "fx-info", fs: 11, sub: "alles Default" }) +
    box(176, 82, 118, 62, "Virtual|Appliance", { cls: "fx-warn", fs: 11 }) + t(235, 158, "DMZ-Subnetz", { fs: 9.5, cls: "fx-sub" }) +
    box(176, 206, 118, 48, "VPN Gateway", { cls: "fx-card", fs: 10.5 }) + t(235, 268, "GatewaySubnet", { fs: 9.5, cls: "fx-sub" }) +
    box(340, 16, 130, 44, "Internet", { cls: "fx-soft", fs: 11 }) + box(340, 76, 130, 44, "Azure Storage", { cls: "fx-soft", fs: 10.5 }) +
    box(340, 140, 130, 50, "VNet 2", { cls: "fx-info", fs: 11, sub: "gepeert" }) + box(340, 214, 130, 50, "On-Premises", { cls: "fx-soft", fs: 11 }) +
    l(308, 165, 340, 165, { cls: "thin" }) + l(294, 230, 340, 239, { cls: "thin" }) +
    g({ on: 1 }, p("M142 66 L176 100", { cls: "acc", arrow: true, acc: true }) + p("M294 100 C320 80 320 40 340 38", { cls: "acc", arrow: true, acc: true }) + dot("M142 66 L176 100 L294 100 C320 80 320 40 340 38", { dur: 2.6 }) + t(158, 254, "UDR 0.0.0.0/0 → Virtual appliance", { fs: 9.5, fw: 700, a: "start", tf: "" })) +
    g({ on: 2 }, p("M142 60 C230 40 300 90 340 96", { cls: "acc", arrow: true, acc: true }) + dot("M142 60 C230 40 300 90 340 96", { dur: 2.2 }) + t(240, 50, "direkt (Ausnahme)", { fs: 9.5, fw: 700 })) +
    g({ on: 3 }, l(82, 100, 82, 120, { cls: "acc" }) + t(150, 114, "nicht inspiziert", { fs: 9.5, fw: 700, a: "start" })) +
    g({ on: 4 }, p("M142 80 C220 180 300 160 336 162", { cls: "fx-dashacc" }) + t(240, 190, "✕ None", { fs: 11, fw: 700, cls: "t-bad" })) +
    g({ on: 5 }, p("M142 140 C230 130 300 50 340 44", { cls: "acc", arrow: true, acc: true }) + dot("M142 140 C230 130 300 50 340 44", { dur: 2.2 }) + t(212, 128, "System Route", { fs: 9.5, fw: 700 })) +
    g({ on: 6 }, r(18, 190, 136, 80, { rx: 10, cls: "fx-ok" }) + t(86, 210, "Network Watcher", { fs: 10.5, fw: 700 }) + t(86, 228, "Next hop", { fs: 9.5 }) + t(86, 242, "IP flow verify", { fs: 9.5 }) + t(86, 256, "Effective routes", { fs: 9.5 }))),
  steps: [
    "Zwei VNets in derselben Region, per <b>Peering</b> verbunden, dazu ein On-Premises-Netz über das <b>VPN Gateway</b>. In VNet 1 steht eine <b>Virtual Appliance</b> (Firewall/NVA).",
    "Aller ausgehende Traffic aus <b>Subnetz 1</b> muss über die Virtual Appliance laufen: eine <b>UDR 0.0.0.0/0 → Virtual appliance</b> in der Route Table von Subnetz 1. Die System Route ins Internet wird damit Invalid.",
    "<b>Ausnahme Azure Storage</b>: Dieser Traffic darf direkt – z. B. über einen Service Endpoint, der Verkehr bleibt im Azure-Backbone.",
    "Traffic <b>zwischen den Subnetzen desselben VNets</b> wird nicht inspiziert – dafür sorgt die System Route für das VNet.",
    "Traffic aus einem bestimmten Subnetz <b>in das andere VNet</b> wird verworfen: eine UDR mit dem Präfix von VNet 2 und Next Hop <b>None</b>.",
    "In <b>Subnetz 2</b> bleibt alles auf Default: Internetverkehr geht über die System Route direkt hinaus.",
    "Ob alles wirkt, prüft man mit dem <b>Network Watcher</b>. Und: <b>Routing bestimmt, wohin der Traffic geht – die NSG bestimmt, ob er erlaubt ist.</b>"
  ] };

/* 10 · RPO & RTO */
const IV = [[5 / 60, "5 Minuten"], [0.25, "15 Minuten"], [1, "1 Stunde"], [4, "4 Stunden"], [24, "24 Stunden"]];
const SYSN = { pay: ["Zahlungssystem", 5 / 60], crm: ["CRM", 1], fs: ["Fileserver", 24] };
const dur = h => h < 1 ? Math.round(h * 60) + " min" : h < 48 ? fmt(h, h % 1 ? 1 : 0) + " h" : fmt(h / 24, 1) + " Tage";
F["itf6-rporto"] = { title: "Rechner: Datenverlust (RPO) und Ausfallzeit (RTO)",
  svg: () => svg(480, 190, ""),
  ui: () => `${seg("ro-s", Object.entries(SYSN).map(([k, v]) => [k, `${v[0]} (RPO ${dur(v[1])})`]), "crm")}
    <label><span>Backup alle: <b data-o="iv"></b></span><input type="range" min="0" max="4" value="2" data-i="iv"></label>
    <label><span>Vorfall um: <b data-o="inc"></b></span><input type="range" min="1" max="47" value="30" data-i="inc"></label>
    <label><span>Restore dauert: <b data-o="rst"></b></span><input type="range" min="1" max="24" value="3" data-i="rst"></label>
    <div class="seg"><label><input type="checkbox" data-i="far"> Backup liegt woanders (Übertragung +4 h)</label><label><input type="checkbox" data-i="nob"> kein Runbook (+6 h)</label></div>
    <div class="fig-out" data-o="res"></div>`,
  cap: "RPO = Zeit zwischen letztem gutem Backup und Vorfall (das ist verloren). RTO = Zeit vom Vorfall, bis der Service wieder läuft. Die Ziele legt das Business fest.",
  update: root => {
    const sys = SYSN[val(root, "ro-s") || "crm"], [iv, ivn] = IV[num(root, "iv")], inc = num(root, "inc") + 0.4, rst = num(root, "rst") * 0.5;
    const extra = (on(root, "far") ? 4 : 0) + (on(root, "nob") ? 6 : 0), rto = rst + extra, last = Math.floor(inc / iv) * iv, loss = inc - last;
    setTxt(root, "iv", ivn); setTxt(root, "inc", `Tag ${inc < 24 ? 1 : 2}, ${String(Math.floor(inc % 24)).padStart(2, "0")}:${String(Math.round((inc % 1) * 60)).padStart(2, "0")}`); setTxt(root, "rst", dur(rst));
    const X0 = 20, W = 440, sc = W / 48, x = h => X0 + Math.min(48, h) * sc;
    let body = l(X0, 90, X0 + W, 90, { cls: "thin" }) + [0, 12, 24, 36, 48].map(h => l(x(h), 86, x(h), 94, { cls: "thin" }) + t(x(h), 108, (h % 24 === 0 ? "0" : "12") + ":00", { fs: 9, cls: "fx-sub" })).join("") +
      t(x(12), 122, "Tag 1", { fs: 9.5, fw: 600, cls: "fx-sub" }) + t(x(36), 122, "Tag 2", { fs: 9.5, fw: 600, cls: "fx-sub" });
    if (iv >= 1) for (let h = 0; h <= 48; h += iv) body += r(x(h) - 2, 70, 4, 20, { rx: 1, cls: h <= inc ? "fx-ok" : "fx-mute" });
    else body += r(X0, 74, x(inc) - X0, 12, { rx: 2, cls: "fx-ok" }) + t(x(inc / 2), 66, "Backups/Replikation laufend", { fs: 9, cls: "fx-sub" });
    body += r(x(last), 60, Math.max(3, x(inc) - x(last)), 30, { rx: 3, cls: "fx-bad" }) + t(x(last) + (x(inc) - x(last)) / 2, 52, "Verlust " + dur(loss), { fs: 10, fw: 700, cls: "t-bad" }) +
      l(x(inc), 40, x(inc), 160, { cls: "acc" }) + t(x(inc), 34, "⚡ Vorfall", { fs: 10.5, fw: 700 }) +
      r(x(inc), 130, Math.max(3, x(inc + rto) - x(inc)), 22, { rx: 4, cls: "fx-warn" }) + (x(inc + rto) + 6 < 400 ? t(x(inc + rto) + 6, 146, "Ausfall " + dur(rto), { a: "start", fs: 10, fw: 700 }) : t(x(inc) - 6, 146, "Ausfall " + dur(rto) + (inc + rto > 48 ? " →" : ""), { a: "end", fs: 10, fw: 700 })) +
      t(240, 182, `RPO-Ziel ${sys[0]}: ${dur(sys[1])} · RTO hier: ${dur(rto)}`, { fs: 10.5, cls: "fx-sub" });
    stage(root, 480, 190, body);
    const okR = iv <= sys[1] + 1e-9;
    out(root, `Letztes Backup vor dem Vorfall: vor <b>${dur(loss)}</b> – diese Daten sind verloren. Schlimmster Fall bei „alle ${ivn}“: bis zu ${ivn} Verlust.<br>` +
      `${okR ? "✓" : "✕"} RPO-Ziel ${sys[0]} (${dur(sys[1])}) ${okR ? "wird eingehalten" : "wird <b>nicht</b> eingehalten"}. ${iv < 4 ? "Kürzer als 4 h geht mit Azure VM Backup nicht – dafür braucht es <b>Replikation</b> (z. B. Azure Site Recovery) oder Log-Backups." : iv === 4 ? "4 h ist das beste RPO mit der <b>Enhanced Policy</b>." : "24 h ist das RPO der <b>Standard Policy</b> (1× täglich)."}<br>` +
      `RTO: ${dur(rst)} Restore${extra ? ` + ${dur(extra)} für ${[on(root, "far") && "die Übertragung", on(root, "nob") && "fehlendes Runbook"].filter(Boolean).join(" und ")}` : ""} = <b>${dur(rto)}</b>. Je kleiner RPO und RTO, desto teurer.`);
  } };

/* 11 · Das Freitag-Szenario */
const DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
F["itf6-friday"] = { title: "Freitag, 2:00 Uhr: Backup oder Replikation?",
  svg: () => svg(480, 250,
    DAYS.map((d, i) => t(64 + i * 60, 22, d, { fs: 11, fw: 700 }) + l(34 + i * 60, 30, 34 + i * 60, 220, { cls: "thin" })).join("") +
    t(8, 64, "Server", { a: "start", fs: 10, fw: 700 }) + t(8, 124, "Replik", { a: "start", fs: 10, fw: 700 }) + t(8, 184, "Backup", { a: "start", fs: 10, fw: 700 }) +
    r(52, 46, 236, 30, { rx: 6, cls: "fx-ok" }) + g({ st: 1 }, r(288, 46, 172, 30, { rx: 6, cls: "fx-bad" }) + t(374, 66, "🔒 verschlüsselt", { fs: 10.5, fw: 700 })) +
    g({ st: 0 }, r(52, 106, 236, 30, { rx: 6, cls: "fx-ok" }) + t(170, 126, "Echtzeit-Kopie ins 2. RZ", { fs: 10 }) + dot("M120 76 L120 106", { dur: 1.2 }) + dot("M220 76 L220 106", { dur: 1.2, begin: 0.6 })) +
    g({ st: 2 }, r(288, 106, 172, 30, { rx: 6, cls: "fx-bad" }) + t(374, 126, "🔒 ebenfalls verschlüsselt", { fs: 10, fw: 700 })) +
    [0, 1, 2, 3, 4, 5, 6].map(i => g({ st: 0 }, r(52 + i * 60, 170, 24, 26, { rx: 4, cls: i <= 3 ? "fx-ok" : "fx-bad" }) + t(64 + i * 60, 188, "B", { fs: 10, fw: 700 }))).join("") +
    g({ st: 1 }, l(288, 34, 288, 220, { cls: "acc" }) + t(288, 238, "Fr 2:00 Ransomware", { fs: 10, fw: 700, cls: "t-bad" })) +
    g({ st: 2 }, t(424, 238, "So: bemerkt", { fs: 10, fw: 700 })) +
    g({ st: 3 }, r(228, 162, 32, 42, { rx: 6, cls: "fx-acc" }) + t(244, 216, "Restore", { fs: 9.5, fw: 700 }) + p("M244 162 C244 120 300 110 330 76", { cls: "acc", arrow: true, acc: true })) +
    g({ st: 4 }, r(240, 46, 48, 30, { rx: 6, cls: "fx-warn" }) + t(264, 66, "weg", { fs: 9.5, fw: 700 }))),
  steps: [
    "Der Fileserver wird <b>in Echtzeit</b> in ein zweites Rechenzentrum repliziert, zusätzlich gibt es jede Nacht ein <b>Backup</b>.",
    "<b>Freitag, 2:00</b>: Ransomware verschlüsselt den Fileserver. Solche Angriffe passieren gern am Wochenende, weil niemand hinschaut.",
    "Die Replikation hat brav alles mitkopiert – <b>die Replik ist genauso verschlüsselt</b>. Bemerkt wird es erst am <b>Sonntag</b>. Auch die Backups nach dem Angriff sind wertlos.",
    "Rettung: das <b>Backup</b>. Weil der genaue Infektionszeitpunkt unbekannt ist, geht man zur Sicherheit auf <b>Donnerstag</b> zurück.",
    "Verloren ist, was nach dem letzten guten Backup geändert wurde – das ist das <b>RPO</b>. Merke: Replikation hält online, <b>Backup bringt zurück</b>."
  ] };

/* 12 · Full / inkrementell / differenziell */
const WD = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
F["itf6-chain"] = { title: "Simulator: Was braucht der Restore?",
  svg: () => svg(480, 200, ""),
  ui: () => `${seg("ch-t", [["full", "Full jeden Tag"], ["inc", "Inkrementell"], ["diff", "Differenziell"]], "inc")}
    <label><span>Restore auf den Stand von: <b data-o="day"></b></span><input type="range" min="0" max="6" value="5" data-i="day"></label>
    <div class="seg"><label><input type="checkbox" data-i="brk"> Backup vom Mittwoch ist kaputt</label></div>
    <div class="fig-out" data-o="res"></div>`,
  cap: "Sonntag gibt es ein Full Backup, danach je eines pro Tag. Balkenhöhe = gesicherte Datenmenge.",
  update: root => {
    const ty = val(root, "ch-t") || "inc", d = num(root, "day"), brk = on(root, "brk");
    setTxt(root, "day", WD[d]);
    const size = i => ty === "full" || i === 0 ? 100 : ty === "inc" ? 12 : 12 * i;
    const need = ty === "full" || d === 0 ? [d] : ty === "inc" ? Array.from({ length: d + 1 }, (_, i) => i) : [0, d];
    const fail = brk && need.includes(3);
    let body = "", tot = 0;
    WD.forEach((w, i) => { const h = size(i) * 1.1, x = 24 + i * 64, nd = need.includes(i), br = brk && i === 3; tot += size(i);
      body += r(x, 140 - h, 44, h, { rx: 4, cls: br ? "fx-bad" : nd ? (fail ? "fx-warn" : "fx-ok") : "fx-mute" }) + t(x + 22, 156, w, { fs: 11, fw: 700 }) +
        t(x + 22, 170, i === 0 || ty === "full" ? "Full" : ty === "inc" ? "Inkr." : "Diff.", { fs: 9.5, cls: "fx-sub" }) + (br ? t(x + 22, 136 - h, "✕", { fs: 13, fw: 700, cls: "t-bad" }) : "") + (i === d ? t(x + 22, 186, "▲ Ziel", { fs: 9.5, fw: 700, cls: "t-acc" }) : ""); });
    if (ty === "inc" && need.length > 1) body += p(`M${46} 24 L${24 + d * 64 + 22} 24`, { cls: "acc", arrow: true, acc: true }) + t(46 + d * 32, 18, "Kette", { fs: 9.5, fw: 700 });
    stage(root, 480, 196, body);
    out(root, `Restore auf <b>${WD[d]}</b> braucht: ${need.map(i => (i === 0 || ty === "full" ? "Full " : ty === "inc" ? "Inkr. " : "Diff. ") + WD[i]).join(" + ")}.` +
      (fail ? ` <b class="t-bad">Nicht möglich</b> – ein benötigtes Glied ist kaputt.${ty === "inc" ? " Bei inkrementellen Backups reißt damit die ganze restliche Kette." : ""}` : brk ? " Das kaputte Mittwochs-Backup wird hier nicht gebraucht." : "") +
      `<br>Speicher für die Woche: ${tot} Einheiten${ty === "full" ? " – Full braucht am meisten Platz, der Restore aber nur ein Backup." : ty === "inc" ? " – am sparsamsten, aber der Restore braucht <b>alle</b> Glieder. Azure Backup arbeitet inkrementell und verwaltet die Kette selbst." : " – jedes Differenzielle wächst, der Restore braucht nur Full + letztes Diff."}`);
  } };

/* 13 · Recovery-Points-Rechner */
const D0 = Date.UTC(2025, 0, 1), DAY = 864e5; /* 1. Jänner 2025 ist ein Mittwoch */
const dt = i => new Date(D0 + i * DAY);
const dstr = i => { const x = dt(i); return `${["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][x.getUTCDay()]}, ${x.getUTCDate()}.${x.getUTCMonth() + 1}.${x.getUTCFullYear()}`; };
const addM = (i, m) => { const x = dt(i); return Math.round((Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + m, x.getUTCDate()) - D0) / DAY); };
F["itf6-rp"] = { title: "Rechner: Wie viele Recovery Points gibt es?",
  svg: () => svg(480, 170, ""),
  ui: () => `<label><span>Stichtag (nach dem Backup um 8:00): <b data-o="d"></b></span><input type="range" min="0" max="760" value="8" data-i="d"></label>
    <label><span>Daily behalten: <b data-o="rd"></b></span><input type="range" min="1" max="30" value="7" data-i="rd"></label>
    <label><span>Weekly (Sonntag) behalten: <b data-o="rw"></b></span><input type="range" min="0" max="52" value="12" data-i="rw"></label>
    <label><span>Monthly (am 2.) behalten: <b data-o="rm"></b></span><input type="range" min="0" max="60" value="60" data-i="rm"></label>
    <label><span>Yearly (8. Jänner) behalten: <b data-o="ry"></b></span><input type="range" min="0" max="10" value="10" data-i="ry"></label>
    <div class="fig-out" data-o="res"></div>`,
  cap: "Tägliches Backup ab Mittwoch, 1. Jänner. Ein Backup kann gleichzeitig Daily, Weekly, Monthly und Yearly sein – es ist physisch dasselbe Backup und zählt nur einmal. Startwert = Rechenbeispiel aus der Vorlesung.",
  update: root => {
    const D = num(root, "d"), rd = num(root, "rd"), rw = num(root, "rw"), rm = num(root, "rm"), ry = num(root, "ry");
    setTxt(root, "d", dstr(D)); setTxt(root, "rd", rd + (rd === 1 ? " Tag" : " Tage")); setTxt(root, "rw", rw + " Wochen"); setTxt(root, "rm", rm + " Monate"); setTxt(root, "ry", ry + " Jahre");
    const kept = [];
    for (let b = 0; b <= D; b++) {
      const x = dt(b), age = D - b, tags = [];
      if (age < rd) tags.push("D");
      if (x.getUTCDay() === 0 && age < rw * 7) tags.push("W");
      if (x.getUTCDate() === 2 && addM(b, rm) > D) tags.push("M");
      if (x.getUTCMonth() === 0 && x.getUTCDate() === 8 && addM(b, ry * 12) > D) tags.push("Y");
      if (tags.length) kept.push({ b, tags });
    }
    const cnt = k => kept.filter(o => o.tags[0] === k).length, nD = cnt("D"), nW = cnt("W"), nM = cnt("M"), nY = cnt("Y");
    const X0 = 80, W = 380, x = b => X0 + (D ? b / D : 1) * W, CL = { D: "fx-ok", W: "fx-info", M: "fx-vio", Y: "fx-warn" }, ROW = { D: 46, W: 70, M: 94, Y: 118 };
    let body = l(X0, 136, X0 + W, 136, { cls: "thin" }) + t(X0, 152, dstr(0), { a: "start", fs: 9.5, cls: "fx-sub" }) + t(X0 + W, 152, dstr(D), { a: "end", fs: 9.5, cls: "fx-sub" }) +
      t(240, 20, `${kept.length} Recovery Point${kept.length === 1 ? "" : "s"}`, { fs: 15, fw: 700 });
    [["D", "Daily"], ["W", "Weekly"], ["M", "Monthly"], ["Y", "Yearly"]].forEach(([k, n]) => { body += t(12, ROW[k] + 8, n, { a: "start", fs: 9.5, cls: "fx-sub" }); });
    kept.forEach(o => o.tags.forEach((k, j) => { body += c(x(o.b), ROW[k] + 4, j ? 3 : 4.5, { cls: j ? "fx-mute" : CL[k] }); }));
    stage(root, 480, 162, body);
    const extra = kept.filter(o => o.tags[0] !== "D");
    out(root, `Am <b>${dstr(D)}</b>: <b>${kept.length}</b> Recovery Points = ${nD} Daily${nW ? ` + ${nW} Weekly` : ""}${nM ? ` + ${nM} Monthly` : ""}${nY ? ` + ${nY} Yearly` : ""} (nur die, die nicht schon als anderer Punkt zählen).` +
      (extra.length && extra.length <= 6 ? `<br>Zusätzlich zu den Daily-Punkten: ${extra.map(o => `${dstr(o.b)} (${o.tags.join("/")})`).join(", ")}.` : "") +
      (D === 8 && rd === 7 && rw === 12 && rm === 60 && ry === 10 ? "<br>Das ist das Rechenbeispiel aus der Vorlesung: 7 Daily (3.–9. Jänner), Sonntag 5. und Yearly 8. liegen darin, dazu Monthly vom 2. Jänner → <b>8</b>." : "") +
      `<br>Große Punkte = als was das Backup zählt, kleine graue = derselbe Punkt hat zusätzlich diese Rolle.`);
  } };
})();
