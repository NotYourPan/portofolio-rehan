/* =========================================================
   Portofolio — Muhammad Rayhan Adriansyah
   ========================================================= */

/* ---------- Ubah data kontak di sini ---------- */
const CONTACTS = [
  { label: "Email",    value: "rayhanadriansyah694@gmail.com", href: "mailto:rayhanadriansyah694@gmail.com", copy: true },
  { label: "GitHub",   value: "github.com/username",      href: "https://github.com/username" },
  { label: "LinkedIn", value: "linkedin.com/in/username", href: "https://www.linkedin.com/in/username" },
];

/* ---------- Kota tujuan jalur di globe (dari Serang) ---------- */
const HOME = { name: "Serang", lat: -6.12, lng: 106.15 };
const ROUTES = [
  ["Banda Aceh", 5.55, 95.32], ["Medan", 3.59, 98.67], ["Pontianak", -0.03, 109.33],
  ["Surabaya", -7.25, 112.75], ["Denpasar", -8.65, 115.22], ["Balikpapan", -1.24, 116.85],
  ["Makassar", -5.14, 119.42], ["Kupang", -10.17, 123.6], ["Manado", 1.47, 124.84],
  ["Ambon", -3.69, 128.18], ["Jayapura", -2.53, 140.72],
];

/* ---------- Data contoh demo GeoMap (Banten) ---------- */
const OFFICES = [
  { name: "Kantor Pos Serang",        kec: "Serang",        kota: "Kota Serang",     kodepos: "42111", lat: -6.1185, lng: 106.1530, layanan: ["Surat & paket", "Pos Express", "Wesel", "Pembayaran tagihan"] },
  { name: "Kantor Pos Cilegon",       kec: "Jombang",       kota: "Kota Cilegon",    kodepos: "42411", lat: -6.0047, lng: 106.0503, layanan: ["Surat & paket", "Pos Express", "Pembayaran tagihan"] },
  { name: "Kantor Pos Pandeglang",    kec: "Pandeglang",    kota: "Kab. Pandeglang", kodepos: "42211", lat: -6.3089, lng: 106.1040, layanan: ["Surat & paket", "Wesel", "Penyaluran bansos"] },
  { name: "Kantor Pos Rangkasbitung", kec: "Rangkasbitung", kota: "Kab. Lebak",      kodepos: "42311", lat: -6.3570, lng: 106.2500, layanan: ["Surat & paket", "Pos Express", "Wesel"] },
  { name: "Kantor Pos Kragilan",      kec: "Kragilan",      kota: "Kab. Serang",     kodepos: "42184", lat: -6.1530, lng: 106.2960, layanan: ["Surat & paket", "Pembayaran tagihan"] },
  { name: "Kantor Pos Ciruas",        kec: "Ciruas",        kota: "Kab. Serang",     kodepos: "42182", lat: -6.1200, lng: 106.2290, layanan: ["Surat & paket", "Wesel"] },
  { name: "Kantor Pos Anyer",         kec: "Anyar",         kota: "Kab. Serang",     kodepos: "42166", lat: -6.0700, lng: 105.8870, layanan: ["Surat & paket", "Pembayaran tagihan"] },
  { name: "Kantor Pos Balaraja",      kec: "Balaraja",      kota: "Kab. Tangerang",  kodepos: "15610", lat: -6.1970, lng: 106.4500, layanan: ["Surat & paket", "Pos Express", "Pembayaran tagihan"] },
  { name: "Kantor Pos Merak",         kec: "Pulomerak",     kota: "Kota Cilegon",    kodepos: "42438", lat: -5.9330, lng: 106.0030, layanan: ["Surat & paket", "Pos Express"] },
  { name: "Kantor Pos Baros",         kec: "Baros",         kota: "Kab. Serang",     kodepos: "42173", lat: -6.2260, lng: 106.2150, layanan: ["Surat & paket", "Wesel"] },
  { name: "Kantor Pos Petir",         kec: "Petir",         kota: "Kab. Serang",     kodepos: "42172", lat: -6.2530, lng: 106.2890, layanan: ["Surat & paket"] },
  { name: "Kantor Pos Labuan",        kec: "Labuan",        kota: "Kab. Pandeglang", kodepos: "42264", lat: -6.3750, lng: 105.8300, layanan: ["Surat & paket", "Penyaluran bansos"] },
];
const HOURS = { weekday: [8, 15], saturday: [8, 12] };

/* =========================================================
   Utilitas
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const RAD = Math.PI / 180;
const PIN_SVG = '<svg viewBox="0 0 22 30" aria-hidden="true"><path d="M11 0C4.9 0 0 4.8 0 10.8 0 18.6 11 30 11 30s11-11.4 11-19.2C22 4.8 17.1 0 11 0z" fill="currentColor"/><circle cx="11" cy="10.6" r="4" fill="rgba(0,0,0,.55)"/></svg>';

document.documentElement.classList.add("js");
$("[data-year]").textContent = new Date().getFullYear();

const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgba = (hex, a) => { const [r, g, b] = hexToRgb(hex); return `rgba(${r},${g},${b},${a})`; };

function toDMS(value, pos, neg) {
  const hemi = value >= 0 ? pos : neg;
  const v = Math.abs(value);
  let d = Math.floor(v), m = Math.round((v - d) * 60);
  if (m === 60) { d += 1; m = 0; }
  return `${d}°${String(m).padStart(2, "0")}′ ${hemi}`;
}
const fmtCoord = (lat, lng) => `${toDMS(lat, "LU", "LS")} ${toDMS(lng, "BT", "BB")}`;

let toastTimer;
function toast(msg) {
  const t = $(".toast");
  t.textContent = msg;
  t.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-on"), 2600);
}
const nowHM = () => new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

function haversine(a, b) {
  const R = 6371;
  const dLat = (b.lat - a.lat) * RAD, dLng = (b.lng - a.lng) * RAD;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
const fmtKm = (km) => (km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(km < 10 ? 1 : 0).replace(".", ",")} km`);

function fitCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

/* =========================================================
   Tema
   ========================================================= */
const themeBtn = $("[data-theme-toggle]");
const themeListeners = [];
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.setAttribute("aria-label", t === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap");
  try { localStorage.setItem("theme", t); } catch (e) {}
  themeListeners.forEach((fn) => fn());
}
themeBtn.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
setTheme(document.documentElement.dataset.theme || "dark");

/* =========================================================
   Header, menu, tautan aktif
   ========================================================= */
const menuBtn = $(".menu-btn");
const nav = $("#nav");
function setMenu(open) {
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  nav.classList.toggle("is-open", open);
}
menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
$$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
document.addEventListener("click", (e) => { if (!e.target.closest(".hdr")) setMenu(false); });

const navLinks = $$("a", nav);
const secIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("is-active", a.hash === `#${en.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("section[id]").forEach((s) => secIO.observe(s));

/* =========================================================
   Globe
   ========================================================= */
const globe = (() => {
  const canvas = $(".globe");
  const coordEl = $("[data-globe-coord]");
  const decode = (s) => s.split(";").map((p) => { const [a, b] = p.split(","); return [a / 10, b / 10]; });
  const pts = [];
  const add = (list, hi) => list.forEach(([lng, lat]) => pts.push({ lng: lng * RAD, sl: Math.sin(lat * RAD), cl: Math.cos(lat * RAD), hi }));
  add(decode(window.LAND_DOTS || "0,0").filter(([lng, lat]) => !(lng > 94 && lng < 142 && lat > -11.5 && lat < 7)), false);
  add(decode(window.ID_DOTS || "0,0"), true);

  const toVec = (lat, lng) => [Math.cos(lat * RAD) * Math.cos(lng * RAD), Math.cos(lat * RAD) * Math.sin(lng * RAD), Math.sin(lat * RAD)];
  const fromVec = ([x, y, z]) => ({ lat: Math.asin(z) / RAD, lng: Math.atan2(y, x) / RAD });
  const arcs = ROUTES.map(([name, lat, lng], i) => {
    const a = toVec(HOME.lat, HOME.lng), b = toVec(lat, lng);
    const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const om = Math.acos(Math.min(1, dot));
    const samples = [];
    const N = 48;
    for (let k = 0; k <= N; k++) {
      const t = k / N;
      const s1 = Math.sin((1 - t) * om) / Math.sin(om), s2 = Math.sin(t * om) / Math.sin(om);
      const v = [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2];
      const g = fromVec(v);
      samples.push({ ...g, alt: 1 + Math.sin(Math.PI * t) * (0.03 + om * 0.32) });
    }
    return { name, lat, lng, samples, delay: 900 + i * 180, phase: Math.random() };
  });

  let ctx, W, H, R, cx, cy;
  let lon0 = 60, lat0 = -4;            // pusat tampilan (derajat)
  let dragging = false, lastX = 0, lastY = 0, lastInteract = -1e9, visible = true, raf = 0;
  const t0 = performance.now();
  let colors = {};

  function readColors() {
    colors = { dot: cssVar("--globe-dot"), hi: cssVar("--globe-hi"), amber: cssVar("--amber"), bg: cssVar("--bg-2"), line: cssVar("--line-2"), text: cssVar("--text") };
  }
  function resize() {
    ({ ctx, w: W, h: H } = fitCanvas(canvas));
    R = Math.min(W, H) * 0.46; cx = W / 2; cy = H / 2;
  }
  function project(lat, lng, alt = 1) {
    const sl = Math.sin(lat * RAD), cl = Math.cos(lat * RAD), d = lng * RAD - lon0 * RAD;
    const sl0 = Math.sin(lat0 * RAD), cl0 = Math.cos(lat0 * RAD);
    const x = cl * Math.sin(d), y = cl0 * sl - sl0 * cl * Math.cos(d), z = sl0 * sl + cl0 * cl * Math.cos(d);
    return { x: cx + x * R * alt, y: cy - y * R * alt, z, out: (x * x + y * y) * alt * alt > 1 };
  }
  function unproject(mx, my) {
    const px = (mx - cx) / R, py = -(my - cy) / R, rho = Math.hypot(px, py);
    if (rho > 1) return null;
    const c = Math.asin(rho), sl0 = Math.sin(lat0 * RAD), cl0 = Math.cos(lat0 * RAD);
    if (rho === 0) return { lat: lat0, lng: lon0 };
    const lat = Math.asin(Math.cos(c) * sl0 + (py * Math.sin(c) * cl0) / rho) / RAD;
    let lng = lon0 + Math.atan2(px * Math.sin(c), rho * Math.cos(c) * cl0 - py * Math.sin(c) * sl0) / RAD;
    lng = ((lng + 540) % 360) - 180;
    return { lat, lng };
  }

  function draw(now) {
    const t = now - t0;
    // gerak otomatis: bergoyang di sekitar Indonesia, kembali pelan setelah diseret
    if (!dragging && !reduceMotion) {
      const target = 114 + 22 * Math.sin(t / 9000);
      const k = now - lastInteract > 2500 ? (t < 3000 ? 0.035 : 0.012) : 0;
      lon0 += (target - lon0) * k;
      lat0 += (-3 - lat0) * k;
    } else if (reduceMotion && t < 50) { lon0 = 114; lat0 = -3; }

    ctx.clearRect(0, 0, W, H);
    // bola
    const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
    g.addColorStop(0, rgba(colors.bg, 1));
    g.addColorStop(1, rgba(colors.bg, 0.6));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = rgba(colors.line, 0.9); ctx.lineWidth = 1; ctx.stroke();

    // titik daratan
    const sl0 = Math.sin(lat0 * RAD), cl0 = Math.cos(lat0 * RAD), L0 = lon0 * RAD;
    const base = Math.max(0.9, R / 260);
    ctx.fillStyle = colors.dot;
    const hi = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], d = p.lng - L0, cd = Math.cos(d);
      const z = sl0 * p.sl + cl0 * p.cl * cd;
      if (z <= 0.02) continue;
      const x = cx + p.cl * Math.sin(d) * R, y = cy - (cl0 * p.sl - sl0 * p.cl * cd) * R;
      if (p.hi) { hi.push(x, y, z); continue; }
      const s = base * (0.75 + z * 0.6);
      ctx.globalAlpha = 0.4 + z * 0.6;
      ctx.fillRect(x - s / 2, y - s / 2, s, s);
    }
    ctx.fillStyle = colors.amber;
    for (let i = 0; i < hi.length; i += 3) {
      const z = hi[i + 2], s = base * 0.7 * (0.6 + z * 0.6);
      ctx.globalAlpha = 0.35 + z * 0.6;
      ctx.fillRect(hi[i] - s / 2, hi[i + 1] - s / 2, s, s);
    }
    ctx.globalAlpha = 1;

    // jalur
    ctx.lineCap = "round";
    arcs.forEach((a) => {
      const prog = reduceMotion ? 1 : Math.max(0, Math.min(1, (t - a.delay) / 1200));
      if (!prog) return;
      const n = Math.max(2, Math.round(a.samples.length * easeOut(prog)));
      ctx.beginPath();
      let started = false, any = false;
      for (let k = 0; k < n; k++) {
        const s = a.samples[k], p = project(s.lat, s.lng, s.alt);
        const vis = p.z > 0 || p.out;
        if (vis) { any = true; if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y); }
        else started = false;
      }
      if (!any) return;
      ctx.strokeStyle = rgba(colors.amber, 0.55); ctx.lineWidth = Math.max(1, R / 300); ctx.stroke();
      // denyut berjalan
      if (prog === 1 && !reduceMotion) {
        const ph = ((t / 2600) + a.phase) % 1;
        const k = Math.floor(ph * (a.samples.length - 1));
        const s = a.samples[k], p = project(s.lat, s.lng, s.alt);
        if (p.z > 0 || p.out) {
          ctx.fillStyle = colors.amber;
          ctx.shadowColor = colors.amber; ctx.shadowBlur = 10;
          ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1.6, R / 150), 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
      // titik tujuan
      if (prog === 1) {
        const p = project(a.lat, a.lng);
        if (p.z > 0) { ctx.fillStyle = colors.text; ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1.8, R / 160), 0, Math.PI * 2); ctx.fill(); }
      }
    });

    // Serang
    const h = project(HOME.lat, HOME.lng);
    if (h.z > 0) {
      const pulse = reduceMotion ? 0.5 : (t / 1600) % 1;
      ctx.strokeStyle = rgba(colors.amber, 1 - pulse); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(h.x, h.y, 4 + pulse * R * 0.08, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = colors.amber; ctx.beginPath(); ctx.arc(h.x, h.y, Math.max(3, R / 80), 0, Math.PI * 2); ctx.fill();
      ctx.font = `600 ${Math.max(11, R / 22)}px Geist, system-ui, sans-serif`;
      ctx.fillStyle = colors.text; ctx.fillText("Serang", h.x + 9, h.y - 8);
    }

    if (visible && (!reduceMotion || dragging)) raf = requestAnimationFrame(draw);
    else raf = 0;
  }
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    canvas.classList.add("is-dragging");
    canvas.setPointerCapture(e.pointerId);
    kick();
  });
  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    if (dragging) {
      lon0 -= (e.clientX - lastX) * (180 / (R * Math.PI));
      lat0 = Math.max(-60, Math.min(60, lat0 + (e.clientY - lastY) * (180 / (R * Math.PI))));
      lastX = e.clientX; lastY = e.clientY; lastInteract = performance.now();
      if (reduceMotion) kick();
    }
    if (e.pointerType !== "touch") {
      const g = unproject(e.clientX - r.left, e.clientY - r.top);
      coordEl.textContent = g ? fmtCoord(g.lat, g.lng) : `Serang, ${fmtCoord(HOME.lat, HOME.lng)}`;
    }
  });
  const end = () => { dragging = false; canvas.classList.remove("is-dragging"); lastInteract = performance.now(); };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("pointerleave", () => { if (!dragging) coordEl.textContent = `Serang, ${fmtCoord(HOME.lat, HOME.lng)}`; });

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }).observe(canvas);
  themeListeners.push(() => { readColors(); kick(); });

  return {
    start() { readColors(); resize(); coordEl.textContent = `Serang, ${fmtCoord(HOME.lat, HOME.lng)}`; kick(); },
    resize() { resize(); kick(); },
  };
})();

/* =========================================================
   Tab proyek
   ========================================================= */
const tabs = $$('[role="tab"]');
const ink = $(".tabs__ink");
function moveInk() {
  const sel = tabs.find((t) => t.getAttribute("aria-selected") === "true");
  ink.style.width = `${sel.offsetWidth}px`;
  ink.style.transform = `translateX(${sel.offsetLeft - 4}px)`;
}
function selectTab(tab, focus) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    $(`#${t.getAttribute("aria-controls")}`).hidden = !on;
  });
  if (focus) tab.focus();
  moveInk();
  if (tab.id === "tab-geomap") renderDemoMap();
  else iot.resize();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => selectTab(t));
  t.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
  });
});

/* =========================================================
   Peta topografi untuk demo GeoMap
   ========================================================= */
function makeNoise(seed) {
  const hash = (x, y) => {
    let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 982451653);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };
  const sm = (t) => t * t * (3 - 2 * t);
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = sm(x - xi), yf = sm(y - yi);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
  return (x, y) => {
    let v = 0, amp = 0.55, f = 1, tot = 0;
    for (let o = 0; o < 4; o++) { v += noise(x * f, y * f) * amp; tot += amp; amp *= 0.5; f *= 2.03; }
    return v / tot;
  };
}

function drawTopo(canvas, { seed = 3, scale = 200, cell = 8, levels = 10, sea = 0.36, shape }) {
  const { ctx, w, h } = fitCanvas(canvas);
  const field = makeNoise(seed);
  const cols = Math.ceil(w / cell) + 2, rows = Math.ceil(h / cell) + 2;
  const v = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const n = field(i * cell / scale, j * cell / scale);
      v[j * cols + i] = shape ? shape(i * cell, j * cell, n) : n;
    }
  const water = hexToRgb(cssVar("--map-water")), land = hexToRgb(cssVar("--map-land"));
  const lineC = cssVar("--map-line"), coastC = cssVar("--map-coast");
  const base = document.createElement("canvas");
  base.width = cols; base.height = rows;
  const bctx = base.getContext("2d");
  const img = bctx.createImageData(cols, rows);
  const dark = document.documentElement.dataset.theme === "dark";
  for (let k = 0; k < v.length; k++) {
    const e = v[k], p = k * 4;
    const c = e < sea ? water : land;
    const t = e < sea ? 0 : Math.min(1, (e - sea) / (1 - sea)) * (dark ? 10 : -14);
    img.data[p] = c[0] + t; img.data[p + 1] = c[1] + t; img.data[p + 2] = c[2] + t; img.data[p + 3] = 255;
  }
  bctx.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(base, 0, 0, cols * cell, rows * cell);

  for (let l = 0; l < levels; l++) {
    const L = sea + (l / levels) * (0.82 - sea) - 0.0001;
    const path = new Path2D();
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const tl = v[j * cols + i], tr = v[j * cols + i + 1], bl = v[(j + 1) * cols + i], br = v[(j + 1) * cols + i + 1];
        const idx = (tl > L) << 3 | (tr > L) << 2 | (br > L) << 1 | (bl > L);
        if (idx === 0 || idx === 15) continue;
        const x = i * cell, y = j * cell, lp = (a, b) => (L - a) / (b - a);
        const T = [x + lp(tl, tr) * cell, y], Rr = [x + cell, y + lp(tr, br) * cell];
        const B = [x + lp(bl, br) * cell, y + cell], Lf = [x, y + lp(tl, bl) * cell];
        const seg = (a, b) => { path.moveTo(a[0], a[1]); path.lineTo(b[0], b[1]); };
        switch (idx) {
          case 1: case 14: seg(Lf, B); break;
          case 2: case 13: seg(B, Rr); break;
          case 3: case 12: seg(Lf, Rr); break;
          case 4: case 11: seg(T, Rr); break;
          case 6: case 9: seg(T, B); break;
          case 7: case 8: seg(T, Lf); break;
          case 5: seg(T, Rr); seg(Lf, B); break;
          case 10: seg(T, Lf); seg(B, Rr); break;
        }
      }
    }
    ctx.strokeStyle = l === 0 ? coastC : lineC;
    ctx.lineWidth = l === 0 ? 1.3 : 0.8;
    ctx.stroke(path);
  }
}

/* =========================================================
   Demo GeoMap
   ========================================================= */
const demo = {
  map: $(".demo__map"), canvas: $(".demo__canvas"), pins: $(".demo__pins"), links: $(".demo__links"),
  you: $(".demo__you"), list: $(".demo__list"), empty: $(".demo__empty"), card: $(".demo__card"),
  input: $("#demo-search"), query: "", active: null, user: null, pinEls: [],
};
const BOX = { lng0: 105.78, lng1: 106.52, lat0: -5.9, lat1: -6.44 };
function demoFrame() {
  const w = demo.map.clientWidth, h = demo.map.clientHeight, pad = 0.1;
  const dLng = BOX.lng1 - BOX.lng0, dLat = BOX.lat0 - BOX.lat1;
  const s = Math.min((w * (1 - pad * 2)) / dLng, (h * (1 - pad * 2)) / dLat);
  return { s, ox: (w - dLng * s) / 2, oy: (h - dLat * s) / 2 };
}
const dProject = (lat, lng) => { const f = demoFrame(); return { x: f.ox + (lng - BOX.lng0) * f.s, y: f.oy + (BOX.lat0 - lat) * f.s }; };
const dUnproject = (x, y) => { const f = demoFrame(); return { lng: BOX.lng0 + (x - f.ox) / f.s, lat: BOX.lat0 - (y - f.oy) / f.s }; };

// garis pantai Banten yang disederhanakan
const lerpTable = (t, x) => {
  if (x <= t[0][0]) return t[0][1];
  for (let k = 1; k < t.length; k++) if (x <= t[k][0]) { const [x0, y0] = t[k - 1], [x1, y1] = t[k]; return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0); }
  return t[t.length - 1][1];
};
const WEST_COAST = [[-6.6, 105.78], [-6.45, 105.79], [-6.38, 105.805], [-6.2, 105.84], [-6.07, 105.865], [-5.98, 105.95], [-5.9, 105.99], [-5.7, 106.0]];
const NORTH_COAST = [[105.9, -5.89], [106.0, -5.905], [106.08, -5.94], [106.16, -5.975], [106.24, -5.975], [106.32, -5.98], [106.45, -5.99], [106.7, -5.985]];
function bantenShape(px, py, n) {
  const g = dUnproject(px, py);
  const land = Math.min(g.lng - lerpTable(WEST_COAST, g.lat), lerpTable(NORTH_COAST, g.lng) - g.lat);
  const inland = Math.max(0, -6.15 - g.lat);
  return 0.3 + 0.42 * n + Math.max(-0.6, Math.min(0.2, land * 7)) + Math.min(0.18, inland * 0.6);
}

function isOpen(now = new Date()) {
  const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  if (d === 0) return false;
  const [a, b] = d === 6 ? HOURS.saturday : HOURS.weekday;
  return h >= a && h < b;
}

function renderDemoMap() {
  if ($("#p-geomap").hidden) return;
  drawTopo(demo.canvas, { seed: 3, scale: 200, cell: 8, levels: 10, sea: 0.36, shape: bantenShape });
  demo.pins.innerHTML = "";
  demo.pinEls = OFFICES.map((o, i) => {
    const p = dProject(o.lat, o.lng);
    const b = document.createElement("button");
    b.type = "button"; b.className = "pin"; b.innerHTML = PIN_SVG;
    b.style.left = `${p.x}px`; b.style.top = `${p.y}px`;
    b.setAttribute("aria-label", o.name);
    b.addEventListener("click", (e) => { e.stopPropagation(); select(i); });
    demo.pins.appendChild(b);
    return b;
  });
  placeYou();
  updateDemo();
}
function placeYou() {
  if (!demo.user) { demo.you.hidden = true; return; }
  const p = dProject(demo.user.lat, demo.user.lng);
  demo.you.hidden = false; demo.you.style.left = `${p.x}px`; demo.you.style.top = `${p.y}px`;
}
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
function highlight(text, q) {
  if (!q) return text;
  const i = norm(text).indexOf(q);
  return i < 0 ? text : `${text.slice(0, i)}<mark>${text.slice(i, i + q.length)}</mark>${text.slice(i + q.length)}`;
}
function results() {
  const q = norm(demo.query.trim());
  const items = OFFICES.map((o, i) => ({ o, i, d: demo.user ? haversine(demo.user, o) : null }))
    .filter(({ o }) => !q || [o.name, o.kec, o.kota, o.kodepos].some((f) => norm(f).includes(q)));
  if (demo.user) items.sort((a, b) => a.d - b.d);
  return { items, q };
}
function updateDemo() {
  const { items, q } = results();
  const vis = new Set(items.map((r) => r.i));
  const nearest = demo.user && items.length ? items[0].i : null;
  demo.pinEls.forEach((el, i) => {
    el.classList.toggle("is-dim", !vis.has(i));
    el.classList.toggle("is-active", demo.active === i);
    el.classList.toggle("is-nearest", nearest === i);
  });
  demo.list.innerHTML = "";
  items.forEach(({ o, i, d }) => {
    const li = document.createElement("li");
    li.innerHTML = `<button type="button" class="demo__item" role="option" aria-selected="${demo.active === i}">
      <b>${highlight(o.name, q)}</b>
      <small>Kec. ${highlight(o.kec, q)}, ${highlight(o.kota, q)} ${highlight(o.kodepos, q)}</small>
      ${d != null ? `<em>${fmtKm(d)}</em>` : ""}</button>`;
    li.firstElementChild.addEventListener("click", () => select(i, true));
    demo.list.appendChild(li);
  });
  demo.empty.hidden = items.length > 0;
  drawLink();
}
function drawLink() {
  demo.links.innerHTML = "";
  if (!demo.user || demo.active == null) return;
  const a = dProject(demo.user.lat, demo.user.lng), o = OFFICES[demo.active], b = dProject(o.lat, o.lng);
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", a.x); line.setAttribute("y1", a.y); line.setAttribute("x2", b.x); line.setAttribute("y2", b.y - 14);
  demo.links.appendChild(line);
}
function select(i, fromList = false) {
  demo.active = i;
  const o = OFFICES[i], dist = demo.user ? haversine(demo.user, o) : null;
  const origin = demo.user ? `&origin=${demo.user.lat.toFixed(5)},${demo.user.lng.toFixed(5)}` : "";
  demo.card.hidden = false;
  demo.card.innerHTML = `
    <button class="demo__close" type="button" aria-label="Tutup detail">×</button>
    <h5>${o.name}</h5>
    <p>Kec. ${o.kec}, ${o.kota} ${o.kodepos}</p>
    <dl>
      <dt>Status</dt><dd>${isOpen() ? "Buka sekarang" : "Tutup sekarang"}</dd>
      <dt>Jam</dt><dd>Sen–Jum 08.00–15.00, Sab 08.00–12.00</dd>
      <dt>Koordinat</dt><dd>${o.lat.toFixed(4)}, ${o.lng.toFixed(4)}</dd>
      ${dist != null ? `<dt>Jarak</dt><dd>${fmtKm(dist)} dari titik Anda</dd>` : ""}
    </dl>
    <ul class="tags">${o.layanan.map((l) => `<li>${l}</li>`).join("")}</ul>
    <a class="btn btn--primary btn--sm" href="https://www.google.com/maps/dir/?api=1&destination=${o.lat},${o.lng}${origin}" target="_blank" rel="noopener">Buka rute di Google Maps</a>`;
  $(".demo__close", demo.card).addEventListener("click", () => { demo.card.hidden = true; demo.active = null; updateDemo(); demo.pinEls[i].focus(); });
  updateDemo();
  if (fromList && innerWidth <= 860) demo.map.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
}
function setUser(pos) {
  demo.user = pos; placeYou();
  const { items } = results();
  if (items.length) select(items[0].i); else updateDemo();
}
demo.input.addEventListener("input", () => { demo.query = demo.input.value; updateDemo(); });
demo.map.addEventListener("click", (e) => {
  if (e.target.closest(".pin, .demo__card")) return;
  const r = demo.map.getBoundingClientRect();
  setUser(dUnproject(e.clientX - r.left, e.clientY - r.top));
  toast(demo.active != null ? `Terdekat dari titik Anda: ${OFFICES[demo.active].name}` : "Posisi Anda sudah ditandai");
});
$("[data-locate]").addEventListener("click", () => {
  if (!("geolocation" in navigator)) { toast("Browser ini tidak mendukung lokasi. Ketuk peta untuk menandai posisi."); return; }
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      const g = { lat: coords.latitude, lng: coords.longitude };
      const inside = g.lng >= BOX.lng0 && g.lng <= BOX.lng1 && g.lat <= BOX.lat0 && g.lat >= BOX.lat1;
      if (inside) { setUser(g); toast("Lokasi Anda ditemukan"); }
      else toast("Lokasi Anda di luar area demo (Banten). Ketuk peta untuk menandai posisi.");
    },
    () => toast("Akses lokasi ditolak. Ketuk peta untuk menandai posisi Anda."),
    { timeout: 8000 }
  );
});
themeListeners.push(() => renderDemoMap());

/* =========================================================
   Demo IoT: sensor hujan + bot Telegram (mengikuti logika firmware)
   ========================================================= */
const iot = (() => {
  const canvas = $(".rain");
  const slider = $("[data-wetness]");
  const out = $("[data-r-out]");
  const r = { cond: $("[data-r-cond]"), wet: $("[data-r-wet]"), adc: $("[data-r-adc]"), dout: $("[data-r-do]") };
  const log = $(".chat__log");
  let wet = 0, isRaining = false, ctx, W, H, raf = 0, visible = false;
  const drops = [], splashes = [];

  const adcOf = (w) => Math.round(4095 * (1 - w / 100));
  const fmtMd = (s) => s.replace(/\*(.+?)\*/g, "<b>$1</b>");
  function say(text, who = "bot") {
    const li = document.createElement("li");
    li.className = `msg msg--${who}`;
    li.innerHTML = `${fmtMd(text)}<time>${nowHM()}</time>`;
    log.appendChild(li);
    log.scrollTop = log.scrollHeight;
  }
  function update() {
    wet = Number(slider.value);
    slider.style.setProperty("--p", `${wet}%`);
    out.textContent = `${wet}%`;
    const low = wet >= 50;
    r.cond.textContent = low ? "Hujan / basah" : "Cerah / kering";
    r.wet.textContent = `${wet}%`;
    r.adc.textContent = adcOf(wet);
    r.dout.textContent = low ? "LOW" : "HIGH";
    $$(".readout").forEach((el) => el.classList.toggle("is-wet", low));
    if (low && !isRaining) {
      isRaining = true;
      say(`⚠️ *PERINGATAN HUJAN!*\nSensor mendeteksi tetesan air.\nIntensitas kebasahan awal: ${wet}%`);
    } else if (!low && isRaining) {
      isRaining = false;
      say("✅ *HUJAN REDA*\nPermukaan sensor kembali kering.");
    }
    kick();
  }
  function command(cmd) {
    say(cmd, "me");
    setTimeout(() => {
      if (cmd === "/start") say("Halo, Pengunjung!\nSistem Monitoring Hujan ESP32 aktif.\n\nGunakan perintah berikut:\n/status - Cek kondisi cuaca & nilai sensor saat ini");
      else say(`📊 *STATUS SENSOR HUJAN*\nKondisi: ${wet >= 50 ? "🌧️ Hujan / Basah" : "☀️ Cerah / Kering"}\nTingkat Kebasahan: ${wet}%\nNilai Analog (ADC): ${adcOf(wet)}`);
    }, 450);
  }

  function resize() {
    if ($("#p-jemuran").hidden) return;
    ({ ctx, w: W, h: H } = fitCanvas(canvas));
    kick();
  }
  function frame() {
    if (!ctx) return;
    const amber = cssVar("--amber"), text = cssVar("--text"), line = cssVar("--line-2"), muted = cssVar("--muted");
    ctx.clearRect(0, 0, W, H);
    const plateY = H - 46;
    // hujan
    const want = Math.round((wet / 100) ** 1.3 * 140);
    while (drops.length < want) drops.push({ x: Math.random() * W, y: Math.random() * -H, v: 4 + Math.random() * 4, l: 8 + Math.random() * 10 });
    if (drops.length > want) drops.length = want;
    ctx.strokeStyle = rgba(muted, 0.75); ctx.lineWidth = 1.2; ctx.beginPath();
    drops.forEach((d) => {
      d.y += reduceMotion ? 0 : d.v; d.x -= reduceMotion ? 0 : d.v * 0.12;
      if (d.y > plateY) {
        if (splashes.length < 60) splashes.push({ x: d.x, y: plateY, r: 1, a: 1 });
        d.y = -Math.random() * 40; d.x = Math.random() * (W + 40);
      }
      ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + d.l * 0.12, d.y - d.l);
    });
    ctx.stroke();
    // percikan
    ctx.strokeStyle = amber;
    for (let i = splashes.length - 1; i >= 0; i--) {
      const s = splashes[i]; s.r += 0.45; s.a -= 0.08;
      if (s.a <= 0) { splashes.splice(i, 1); continue; }
      ctx.globalAlpha = s.a * 0.7; ctx.beginPath(); ctx.ellipse(s.x, s.y, s.r * 1.6, s.r * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // pelat sensor (jalur sisir)
    const pw = Math.min(260, W - 40), px = (W - pw) / 2;
    ctx.fillStyle = rgba(line, 0.35);
    ctx.fillRect(px, plateY, pw, 30);
    ctx.fillStyle = rgba(amber, (wet / 100) * 0.35);
    ctx.fillRect(px, plateY, pw, 30);
    ctx.strokeStyle = rgba(text, 0.55); ctx.lineWidth = 1.4; ctx.beginPath();
    for (let x = px + 10; x < px + pw - 8; x += 12) {
      ctx.moveTo(x, plateY + 4); ctx.lineTo(x, plateY + 24);
    }
    ctx.moveTo(px + 6, plateY + 4); ctx.lineTo(px + pw - 6, plateY + 4);
    ctx.moveTo(px + 6, plateY + 26); ctx.lineTo(px + pw - 6, plateY + 26);
    ctx.stroke();
    ctx.font = "500 12px Geist, system-ui, sans-serif"; ctx.fillStyle = muted;
    ctx.fillText("Pelat sensor hujan", px, plateY + 44 > H ? H - 2 : plateY + 44);
    if (wet === 0) { ctx.fillStyle = muted; ctx.textAlign = "center"; ctx.fillText("Langit cerah. Geser penggeser di bawah.", W / 2, plateY / 2); ctx.textAlign = "left"; }

    if (visible && wet > 0 && !reduceMotion || splashes.length) raf = requestAnimationFrame(frame);
    else raf = 0;
  }
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };

  slider.addEventListener("input", update);
  $$("[data-cmd]").forEach((b) => b.addEventListener("click", () => command(b.dataset.cmd)));
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; kick(); }).observe(canvas);
  themeListeners.push(kick);

  say("🟢 Sistem IoT Sensor Hujan ESP32 telah online!");
  update();
  return { resize };
})();

/* =========================================================
   Kontak
   ========================================================= */
const contactList = $("[data-contacts]");
CONTACTS.forEach((c) => {
  const li = document.createElement("li");
  const ext = c.href.startsWith("http");
  li.innerHTML = `<div class="contact__item"><span>${c.label}</span>
    <a href="${c.href}" ${ext ? 'target="_blank" rel="noopener"' : ""}>${c.value}</a>
    ${c.copy ? '<button type="button" class="chip">Salin</button>' : "<span></span>"}</div>`;
  const b = $(".chip", li);
  if (b) b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(c.value); toast("Email disalin"); }
    catch { toast(`Salin manual: ${c.value}`); }
  });
  contactList.appendChild(li);
});

/* =========================================================
   Mulai & resize
   ========================================================= */
let started = false;
function init() {
  if (started) return;
  started = true;
  globe.start();
  moveInk();
  renderDemoMap();
  requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
addEventListener("load", init);
setTimeout(init, 1500);

let lastW = innerWidth, rT;
addEventListener("resize", () => {
  clearTimeout(rT);
  rT = setTimeout(() => {
    const widthChanged = innerWidth !== lastW;
    lastW = innerWidth;
    if (!widthChanged && matchMedia("(pointer: coarse)").matches) return; // address bar mobile
    globe.resize();
    moveInk();
    renderDemoMap();
    iot.resize();
  }, 150);
});
