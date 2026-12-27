// Os três apps recriados em HTML, com dados de demonstração. Sem dependência.
document.documentElement.classList.add("js");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const phone = matchMedia("(max-width: 720px)");

const GLYPH = {
  cloud: '<path d="M6 18h11a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.2 4.4 4.4 0 0 0 6 18Z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  drop: '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3Z"/>',
  key: '<circle cx="8" cy="12" r="4.5"/><path d="M12 12h9v4M17 12v3" fill="none" stroke="currentColor" stroke-width="2"/>',
  cup: '<path d="M5 8h12v6a6 6 0 0 1-12 0V8Zm12 1.5h1.5a2.5 2.5 0 0 1 0 5H17"/>',
  cube: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/>',
  wifi: '<path d="M3 9.5a13 13 0 0 1 18 0M6.5 13a8 8 0 0 1 11 0M10 16.5a3 3 0 0 1 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  battery: '<rect x="2" y="7.5" width="18" height="9" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="4" y="9.5" width="11" height="5" rx="1"/><path d="M21.5 10.5v3" stroke="currentColor" stroke-width="1.8"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>',
  head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="13" width="4.5" height="7" rx="2"/><rect x="16.5" y="13" width="4.5" height="7" rx="2"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/>',
  chevron: '<path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  stack: '<rect x="3" y="8" width="18" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 5.2h13M8 2.6h8" stroke="currentColor" stroke-width="1.8"/><path d="m6 18 4.5-5 3 3 2-2 3 4Z"/>',
  ring: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2" opacity=".35"/><path d="M12 3.5a8.5 8.5 0 0 1 8 11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M12 16V8.5M9 11l3-3 3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
};
const svg = (name) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${GLYPH[name]}</svg>`;
const HIDDEN = [["moon", "Foco"], ["head", "Música"], ["cal", "Agenda"], ["shield", "VPN"], ["cloud", "Nuvem"], ["mic", "Microfone"], ["drop", "Tela"], ["key", "Senhas"], ["cup", "Cafeína"], ["cube", "Docker"]];

/* ---------- barra de menu ---------- */
const extras = $("#extras");
extras.innerHTML =
  HIDDEN.map(([g]) => `<span class="x app-x" data-g="${g}">${svg(g)}</span>`).join("") +
  `<button class="x" data-open="gaveta" aria-label="Abrir a Gaveta">${svg("chevron")}</button>` +
  `<button class="x" data-open="pulso" aria-label="Abrir o Pulso"><span class="bars">CPU<i id="bar-cpu" style="--v:.3"></i><i id="bar-ram" style="--v:.62;--c:#ffd60a"></i>RAM</span></button>` +
  `<button class="x" data-open="bau" aria-label="Abrir o Baú">${svg("stack")}</button>` +
  `<span class="x">${svg("wifi")}</span><span class="x">${svg("battery")}</span><span class="x clock">dom 15:42</span>`;
const appIcons = $$(".app-x", extras);

/* ---------- menu da Gaveta ---------- */
$("#drop-gaveta").innerHTML =
  `<div class="mh">Na gaveta</div>` +
  HIDDEN.map(([g, n]) => `<div class="mi" data-g="${g}">${svg(g)}${n}</div>`).join("") +
  `<div class="sep"></div><div class="mi">Mostrar todos na barra</div><div class="mi">Escolher ícones…</div><div class="mi">Abrir no login</div><div class="sep"></div><div class="mi">Sair</div>`;

/* ---------- painel do Pulso ---------- */
const APPS = [
  ["Claude", "#c96442", 14, "2,41 GB", [["Claude Helper (Renderer)", "612 MB"], ["Claude Helper (GPU)", "388 MB"], ["claude", "356 MB"]]],
  ["Docker (OrbStack)", "#2563a8", 3, "1,86 GB", []],
  ["Xcode", "#1d6fd1", 6, "1,32 GB", []],
  ["Safari", "#1e8fe0", 9, "1,18 GB", []],
  ["Simulador de iOS", "#5c6370", 87, "968 MB", []],
  ["Flutter e Dart", "#0e7ea8", 4, "702 MB", []],
  ["Android (emulador e Gradle)", "#2c7d4a", 2, "540 MB", []],
  ["Finder", "#3b7bbf", 1, "214 MB", []]
];
const metric = (id, name) => `<div class="m">${name}<span id="${id}-t"></span><div class="track"><i id="${id}-b"></i></div></div>`;
$("#drop-pulso").innerHTML =
  `<div class="metrics">${metric("cpu", "CPU")}${metric("mem", "Memória")}${metric("gpu", "GPU")}${metric("disk", "Disco")}
   <div class="details"><span>Memória comprimida</span><b>3,1 GB</b><span>Swap</span><b>1,2 GB</b><span>Disco lendo</span><b id="rd">4 MB/s</b><span>Disco gravando</span><b id="wr">1 MB/s</b></div></div>
   <div class="hr"></div><div class="seg"><span class="on">Memória</span><span>CPU</span></div>
   <div class="list">${APPS.map(([n, c, q, v, kids], i) =>
     `<div class="row" data-i="${i}"><span class="chev">›</span><span class="ai" style="background:${c}">${n[0]}</span>${n}${q > 1 ? `<small>${q}</small>` : ""}<span class="val">${v}</span></div>` +
     (kids.length ? `<div class="kids"><div>${kids.map(([k, m]) => `<div class="kid"><span>${k}</span><span>${m}</span></div>`).join("")}</div></div>` : "")).join("")}</div>
   <div class="hr"></div><div class="foot"><span class="check"><i></i>Abrir no login</span><span class="gb">Sair</span></div>`;

const color = (v) => (v > 0.85 ? "#ff453a" : v > 0.6 ? "#ffd60a" : "#32d74b");
function setMetric(id, value, text) {
  const bar = $(`#${id}-b`);
  bar.style.setProperty("--v", value);
  bar.style.setProperty("--c", color(value));
  $(`#${id}-t`).textContent = text;
}
function beat() {
  const cpu = 0.14 + Math.random() * 0.55, mem = 0.6 + Math.random() * 0.06, gpu = 0.05 + Math.random() * 0.3;
  setMetric("cpu", cpu, `${Math.round(cpu * 100)}%`);
  setMetric("mem", mem, `${(mem * 24).toFixed(1).replace(".", ",")} GB de 24 GB`);
  setMetric("gpu", gpu, `${Math.round(gpu * 100)}%`);
  setMetric("disk", 0.58, "194 GB livres");
  for (const [id, v] of [["bar-cpu", cpu], ["bar-ram", mem]]) {
    $("#" + id).style.setProperty("--v", v);
    $("#" + id).style.setProperty("--c", color(v));
  }
  $("#rd").textContent = `${Math.ceil(Math.random() * 12)} MB/s`;
  $("#wr").textContent = `${Math.ceil(Math.random() * 6)} MB/s`;
}
beat();
if (!still) setInterval(beat, 2000);

/* ---------- painel do Baú ---------- */
const scenery = (i) => {
  const sky = ["#9fd0e8", "#f4c48a", "#c9d8b0", "#d8c1e0", "#8fb8c9", "#f0b3a0"][i % 6];
  const land = ["#2f6f63", "#7a4a2b", "#4d7a3a", "#5a4b7a", "#27506b", "#8a3f35"][i % 6];
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="${sky}"/><circle cx="${10 + (i % 4) * 7}" cy="11" r="4" fill="#fff"/><path d="M0 ${30 - (i % 3) * 3} L${12 + (i % 5) * 2} ${18 + (i % 4)} L24 ${28 - (i % 2) * 4} L32 ${21 + (i % 3)} L40 28 V40 H0Z" fill="${land}"/></svg>`;
};
$("#drop-bau").innerHTML =
  `<div class="status"><h4 id="st"></h4><div class="progress" id="pr"><i></i></div><span id="sd"></span><span>412 GB livres no servidor</span></div>
   <div class="bactions"><span class="gb" id="primary">Pausar</span><span class="gb">···</span><span class="gb">Limpar do Mac…</span></div>
   <div class="hr"></div><div class="recent" id="recent"></div>
   <div class="hr"></div><div class="foot"><span class="gb">Abrir galeria</span><span class="gb">Sair</span></div>`;
function upload(done, total = 12) {
  const saved = done >= total;
  $("#st").textContent = saved ? "Tudo guardado" : `Guardando ${done + 1} de ${total}`;
  $("#sd").textContent = saved ? "Conferido agora" : "";
  $("#pr").style.visibility = saved ? "hidden" : "visible";
  $("#pr i").style.transform = `scaleX(${done / total})`;
  $("#primary").textContent = saved ? "Enviar agora" : "Pausar";
  const items = [];
  for (let n = done; n > Math.max(0, done - 4); n--)
    items.push(`<div class="rr">${scenery(n)}<span>IMG_${4020 + n}.HEIC</span><time>agora</time></div>`);
  $("#recent").innerHTML = `<span>Últimas guardadas</span>${items.join("")}`;
}
upload(3);

/* ---------- escala da tela ---------- */
const screen = $("#screen"), fit = screen.parentElement;
let scale = 1;
// No computador a tela ocupa a largura toda e cabe na primeira dobra; no celular vira uma tela estreita.
let shown = appIcons;
function resize() {
  const room = innerHeight - 76 - $(".intro").offsetHeight - 70;
  scale = phone.matches ? fit.clientWidth / 540 : Math.max(0.68, Math.min(1, room / 640));
  const width = phone.matches ? 540 : fit.clientWidth / scale;
  screen.style.width = `${width}px`;
  screen.style.transform = `scale(${scale})`;
  fit.style.height = `${640 * scale + 16}px`;
  // Quantos ícones a mais para três deles passarem da borda do notch.
  const side = phone.matches ? width * 0.66 - 55 : width / 2 - 95;
  const count = Math.max(3, Math.min(appIcons.length, Math.ceil((side - (phone.matches ? 250 : 290)) / 32) + 3));
  appIcons.forEach((el, i) => (el.hidden = i < appIcons.length - count));
  shown = appIcons.filter((el) => !el.hidden);
  $$("#drop-gaveta .mi[data-g]").forEach((m) => (m.hidden = !shown.some((x) => x.dataset.g === m.dataset.g)));
}
addEventListener("resize", resize);
new ResizeObserver(resize).observe($(".intro"));

function place(drop) {
  const anchor = $(`[data-open="${drop.dataset.anchor}"]`, extras).getBoundingClientRect();
  const box = screen.getBoundingClientRect();
  const center = (anchor.left + anchor.width / 2 - box.left) / scale;
  const width = drop.offsetWidth, max = screen.offsetWidth - width - 10;
  const left = Math.max(10, Math.min(max, center - width / 2));
  drop.style.left = `${left}px`;
  drop.style.setProperty("--ox", `${center - left}px`);
}

/* ---------- roteiro ---------- */
const notch = $(".notch"), finger = $("#finger"), caption = $("#caption");
let run = 0;
const sleep = (ms, mine) => new Promise((ok, stop) => setTimeout(() => (mine === run ? ok() : stop()), still ? Math.min(ms, 250) : ms));
function close() {
  $$(".drop", screen).forEach((d) => d.classList.remove("open"));
  $$(".x", extras).forEach((x) => x.classList.remove("on"));
  $$(".mi", screen).forEach((m) => m.classList.remove("on"));
}
function open(name) {
  close();
  const drop = $(`#drop-${name}`);
  place(drop);
  drop.classList.add("open");
  $(`[data-open="${name}"]`, extras).classList.add("on");
}
async function tap(el, mine) {
  const r = el.getBoundingClientRect(), box = screen.getBoundingClientRect();
  finger.classList.add("show");
  finger.style.transform = `translate(${(r.left + r.width / 2 - box.left) / scale}px, ${(r.top + r.height / 2 - box.top) / scale}px)`;
  await sleep(750, mine);
  finger.classList.remove("tap");
  void finger.offsetWidth;
  finger.classList.add("tap");
  await sleep(160, mine);
}
const store = (yes) => shown.forEach((el, i) => setTimeout(() => el.classList.toggle("stored", yes), still ? 0 : (shown.length - i) * 60));

const SCENES = {
  async gaveta(mine) {
    close();
    store(false);
    caption.textContent = "Com muitos apps abertos, o notch cobre parte dos ícones.";
    await sleep(700, mine);
    notch.classList.add("xray");
    await sleep(1400, mine);
    notch.classList.remove("xray");
    await sleep(500, mine);
    await tap($('[data-open="gaveta"]', extras), mine);
    store(true);
    caption.textContent = "Os escolhidos entram na seta perto do relógio.";
    await sleep(1500, mine);
    await tap($('[data-open="gaveta"]', extras), mine);
    open("gaveta");
    await sleep(900, mine);
    const item = $('.mi[data-g="key"]', screen);
    await tap(item, mine);
    item.classList.add("on");
    caption.textContent = "A lista guarda o que saiu da barra, a um clique.";
    await sleep(1800, mine);
  },
  async pulso(mine) {
    store(true);
    close();
    $(".kids", screen).classList.remove("open");
    $(".row", screen).classList.remove("expanded");
    caption.textContent = "Duas colunas na barra mostram CPU e memória.";
    await sleep(700, mine);
    await tap($('[data-open="pulso"]', extras), mine);
    open("pulso");
    await sleep(1600, mine);
    const row = $(".row", screen);
    await tap(row, mine);
    row.classList.add("expanded");
    $(".kids", screen).classList.add("open");
    caption.textContent = "Os 14 processos do Claude aparecem numa linha, e ela abre.";
    await sleep(3200, mine);
  },
  async bau(mine) {
    store(true);
    close();
    upload(3);
    caption.textContent = "O Baú envia sozinho; o ícone vira um anel.";
    const icon = $('[data-open="bau"]', extras);
    icon.innerHTML = svg("ring");
    await sleep(700, mine);
    await tap(icon, mine);
    open("bau");
    finger.classList.remove("show");
    for (let n = 4; n <= 12; n++) {
      await sleep(520, mine);
      upload(n);
    }
    icon.innerHTML = svg("stack");
    caption.textContent = "No fim, o painel mostra as últimas fotos guardadas.";
    await sleep(2400, mine);
  }
};
const order = Object.keys(SCENES);
async function play(name) {
  const mine = ++run;
  notch.classList.remove("xray");
  finger.classList.remove("show");
  $$(".tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.scene === name));
  try {
    await SCENES[name](mine);
    play(order[(order.indexOf(name) + 1) % order.length]);
  } catch { /* outra cena começou */ }
}
$$(".tabs button").forEach((b) => b.addEventListener("click", () => play(b.dataset.scene)));
$$("[data-open]", extras).forEach((b) => b.addEventListener("click", () => play(b.dataset.open)));
resize();
setTimeout(() => play("gaveta"), still ? 0 : 900);

/* ---------- seção do Pulso: processos que se somam ---------- */
const fold = [
  ["Claude", "#c96442", "2,41 GB", ["Claude", "Claude Helper (Renderer)", "Claude Helper (GPU)", "Claude Helper", "claude", "node"]],
  ["Safari", "#1e8fe0", "1,18 GB", ["Safari", "Safari Web Content", "Safari Graphics and Media", "Safari Networking"]]
];
$("#fold").innerHTML = fold.map(([n, c, total, list]) =>
  `<div class="group"><div class="sum"><span class="ai" style="background:${c}">${n[0]}</span>${n}<small>${list.length} processos</small><b>${total}</b></div>${list.map((p, i) => `<div class="proc"><span>${p}</span><span>${Math.round(520 / (i + 1.3))} MB</span></div>`).join("")}</div>`).join("");

/* ---------- seção da Gaveta: interruptores que mexem na barra ---------- */
const chosen = new Set(["cloud", "cup"]);
const SHELF = HIDDEN.slice(-6);
$("#minibar").innerHTML = SHELF.map(([g]) => `<span class="x" data-g="${g}">${svg(g)}</span>`).join("") + `<span class="x">${svg("chevron")}</span><span class="x clock">15:42</span>`;
$("#toggles").innerHTML = SHELF.map(([g, n]) => `<button class="tg" role="switch" data-g="${g}">${svg(g)}${n}<span class="sw"></span></button>`).join("");
function paint() {
  $$(".tg").forEach((b) => b.setAttribute("aria-checked", chosen.has(b.dataset.g)));
  $$("#minibar [data-g]").forEach((x) => x.classList.toggle("stored", chosen.has(x.dataset.g)));
}
let touched = false;
$$(".tg").forEach((b) => b.addEventListener("click", () => {
  touched = true;
  chosen.has(b.dataset.g) ? chosen.delete(b.dataset.g) : chosen.add(b.dataset.g);
  paint();
}));
paint();

/* ---------- seção do Baú: fotos entrando ---------- */
const photos = $("#photos"), big = $("#bigchest"), sent = $("#sent");
photos.innerHTML = Array.from({ length: 12 }, (_, i) => scenery(i)).join("");
let flying = 0;
function fly() {
  const all = $$("svg", photos);
  if (flying === all.length) {
    all.forEach((p) => { p.classList.remove("gone"); p.style.transform = ""; });
    flying = 0;
  } else {
    const p = all[flying++], a = p.getBoundingClientRect(), b = big.getBoundingClientRect();
    p.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 3 - a.top - a.height / 2}px) scale(.3) rotate(${flying % 2 ? 9 : -9}deg)`;
    p.classList.add("gone");
    setTimeout(() => { big.classList.add("gulp"); setTimeout(() => big.classList.remove("gulp"), 180); }, 520);
  }
  sent.textContent = flying;
}

/* ---------- entrada por rolagem ---------- */
const visible = new Set();
const watch = new IntersectionObserver((list) => list.forEach((e) => {
  if (e.isIntersecting) e.target.classList.add("in");
  e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
}), { threshold: 0.2 });
$$(".reveal").forEach((el) => watch.observe(el));
if (still) {
  $$("#fold .group").forEach((g) => g.classList.add("folded"));
} else {
  setInterval(() => visible.has("fold") && $$("#fold .group").forEach((g, i) => setTimeout(() => g.classList.toggle("folded"), i * 180)), 2600);
  setInterval(() => visible.has("chest") && fly(), 700);
  let next = 0;
  setInterval(() => {
    if (touched || !$("#toggles").closest(".demo").classList.contains("in")) return;
    const g = SHELF[next++ % SHELF.length][0];
    chosen.has(g) ? chosen.delete(g) : chosen.add(g);
    paint();
  }, 1500);
}
addEventListener("scroll", () => $(".top").classList.toggle("scrolled", scrollY > 8), { passive: true });
