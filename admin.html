const SNOW = '<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M24 3v42M5.8 13.5l36.4 21M5.8 34.5l36.4-21"/><path d="M24 10l-5-5M24 10l5-5M24 38l-5 5M24 38l5 5M10 17l-7-1M10 17l2-7M38 31l7 1M38 31l-2 7M10 31l-7 1M10 31l2 7M38 17l7-1M38 17l-2-7"/></svg>';
const DEFAULT_DATA = {
  range: "07.12 - 13.12",
  days: [
    { name: "ПОНЕДІЛОК", title: "", items: [{ k: "time", t: "11:00 - 17:45 | 21:30 - 22:45" }] },
    { name: "ВІВТОРОК", title: "", items: [{ k: "time", t: "11:00 - 19:00" }, { k: "note", t: "(17:45 - 19:00 пів ковзанки)" }, { k: "time", t: "21:45 - 22:45" }] },
    { name: "СЕРЕДА", title: "", items: [{ k: "time", t: "11:00 - 17:45" }] },
    { name: "ЧЕТВЕР", title: "", items: [{ k: "time", t: "11:00 - 19:00" }, { k: "note", t: "(17:45 - 19:00 пів ковзанки)" }, { k: "time", t: "21:45 - 22:45" }] },
    { name: "П’ЯТНИЦЯ", title: "", items: [{ k: "time", t: "11:00 - 20:45 | 21:45 - 22:45" }] },
    { name: "СУБОТА", title: "", items: [{ k: "time", t: "14:45 - 22:45" }] },
    { name: "НЕДІЛЯ", title: "", items: [{ k: "time", t: "12:00 - 22:45" }] }
  ]
};

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function itemHtml(it) {
  const txt = esc(it.t).split("|").map(s => s.trim()).join('<i class="sep"></i>');
  const lab = it.l ? `<b>${esc(it.l)}</b> ` : "";
  return `<span class="it ${esc(it.k || "time")}">${lab}${txt}</span>`;
}

function dayHtml(d) {
  const lines = [[]];
  (d.items || []).forEach(it => {
    if (it.br && lines[lines.length - 1].length) lines.push([]);
    lines[lines.length - 1].push(it);
  });
  const body = lines.filter(l => l.length).map(l =>
    '<div class="line">' + l.map((it, i) => (i && it.k !== "note" ? '<i class="sep"></i>' : "") + itemHtml(it)).join("") + "</div>"
  ).join("");
  const ev = !!d.title;
  const w = ev ? (lines.length > 1 ? 2.5 : 1.6) : 1;
  return `<div class="day${ev ? " ev" : ""}" style="flex:${w}">
    <div class="dn"><span class="sf">${SNOW}</span><span>${esc(d.name)}</span></div>
    <div class="dt">${ev ? `<div class="ttl"><span class="sk">${SNOW}</span>${esc(d.title)}<span class="sk">${SNOW}</span></div>` : ""}<div class="lines">${body}</div></div>
  </div>`;
}

function renderSchedule(data) {
  document.getElementById("range").textContent = data.range || "";
  document.getElementById("rows").innerHTML = (data.days || []).map(dayHtml).join("");
}

/* ---------- Малювання графіка у PNG (1920×1080) ---------- */
const CAL_SVG = '<svg viewBox="0 0 64 64"><rect x="4" y="10" width="56" height="50" rx="10" fill="#0a1e5a"/><rect x="10" y="26" width="44" height="28" rx="4" fill="#dff1ff"/><rect x="16" y="2" width="6" height="14" rx="3" fill="#0a1e5a" stroke="#dff1ff" stroke-width="2"/><rect x="42" y="2" width="6" height="14" rx="3" fill="#0a1e5a" stroke="#dff1ff" stroke-width="2"/><g fill="#0a1e5a"><rect x="15" y="30" width="8" height="6" rx="1"/><rect x="28" y="30" width="8" height="6" rx="1"/><rect x="41" y="30" width="8" height="6" rx="1"/><rect x="15" y="40" width="8" height="6" rx="1"/><rect x="28" y="40" width="8" height="6" rx="1"/><rect x="41" y="40" width="8" height="6" rx="1"/></g></svg>';

function loadImg(src) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("не завантажився файл " + src.slice(0, 30))); i.src = src; });
}
function svgImg(svg, px) {
  return loadImg("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" `)));
}

async function drawSchedule(data) {
  const F = "Montserrat, Arial, sans-serif";
  try {
    await Promise.all(["900 47px", "900 37px", "900 32px", "900 98px", "800 31px", "italic 700 28px", "italic 900 28px", "italic 900 32px"]
      .map(f => document.fonts.load(f + " Montserrat", "АБВГабвг0123456789:")));
  } catch (e) {}
  const [bg, title, snow, cal] = await Promise.all([loadImg("bg.jpg"), loadImg("title.png"), svgImg(SNOW, 96), svgImg(CAL_SVG, 184)]);

  const cv = document.createElement("canvas"); cv.width = 1920; cv.height = 1080;
  const c = cv.getContext("2d"); c.scale(1920 / 1672, 1080 / 941);

  const rr = (x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const vg = (y, h, a, b) => { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  const panel = (x, y, w, h, r, a, b, bc, bw, glow, gc) => {
    c.save(); if (glow) { c.shadowColor = gc; c.shadowBlur = glow; }
    rr(x, y, w, h, r); c.fillStyle = vg(y, h, a, b); c.fill(); c.restore();
    c.lineWidth = bw; c.strokeStyle = bc; rr(x + bw / 2, y + bw / 2, w - bw, h - bw, r - bw / 2); c.stroke();
  };
  const txt = (t, x, cy, size) => c.fillText(t, x, cy + size * 0.35);       // текст по центру рядка
  const spaced = (t, x, cy, size, sp) => { for (const ch of t) { txt(ch, x, cy, size); x += c.measureText(ch).width + sp; } };
  const spW = (t, sp) => [...t].reduce((s, ch) => s + c.measureText(ch).width + sp, 0) - sp;
  c.textBaseline = "alphabetic";

  // фон і напис
  c.drawImage(bg, 0, 0, 1672, 941);
  c.save(); c.shadowColor = "rgba(80,180,255,.7)"; c.shadowBlur = 18;
  c.drawImage(title, 546, 166, 580, 580 * title.height / title.width); c.restore();

  // дати
  panel(410, 22, 915, 136, 32, "#f4fbff", "#bfe2ff", "#a9d6ff", 4, 30, "#5db4ff");
  c.font = `900 98px ${F}`; c.fillStyle = "#0a1e5a";
  const dr = String(data.range || ""), dw = spW(dr, -1), tot = 92 + 28 + dw;
  let dx = 410 + (915 - tot) / 2;
  c.drawImage(cal, dx, 22 + 68 - 46, 92, 92);
  spaced(dr, dx + 92 + 28, 22 + 68 + 2, 98, -1);

  // "МАСОВЕ"
  panel(700, 150, 272, 44, 22, "#f4fbff", "#cfe9ff", "#7dbdff", 3, 18, "#6cc6ff");
  c.font = `900 32px ${F}`; c.fillStyle = "#0a1e5a";
  spaced("МАСОВЕ", 836 - spW("МАСОВЕ", 3) / 2, 172, 32, 3);

  // ----- елементи рядка -----
  const NAVY = "#0a1e5a", BLUE = "#1c52d6";
  function makeItem(it, ev) {
    const k = it.k || "time";
    if (k === "time" || k === "note") {
      const size = k === "time" ? (ev ? 36 : 47) : (ev ? 28 : 31), font = `${k === "time" ? 900 : 800} ${size}px ${F}`;
      c.font = font;
      const parts = String(it.t || "").split("|").map(s => s.trim()), pw = parts.map(p => c.measureText(p).width);
      const w = pw.reduce((a, b) => a + b, 0) + (parts.length - 1) * 47;
      return { w, h: size * 1.25, draw(x, cy) {
        c.font = font; c.fillStyle = k === "time" ? NAVY : BLUE;
        parts.forEach((p, i) => {
          if (i) { c.fillStyle = NAVY; c.fillRect(x + 22, cy - 20, 3, 40); x += 47; c.fillStyle = k === "time" ? NAVY : BLUE; }
          txt(p, x, cy, size); x += pw[i];
        });
      } };
    }
    // плашки
    const dark = k === "dark", lab = it.l ? it.l : "", tx = String(it.t || "").replace(/\|/g, " | ");
    const fl = `italic 900 28px ${F}`, ft = `italic 700 28px ${F}`;
    c.font = fl; const lw = lab ? c.measureText(lab + " ").width : 0;
    c.font = ft; const tw = c.measureText(tx).width;
    const w = lw + tw + 56 + 4, h = 42;
    return { w, h, draw(x, cy) {
      panel(x, cy - h / 2, w, h, h / 2, dark ? "#10308e" : "#f0faff", dark ? "#06173f" : "#bfe3ff", dark ? "#0a2a80" : "#7dbdff", 2);
      c.fillStyle = dark ? "#fff" : NAVY; c.font = fl; if (lab) txt(lab + " ", x + 30, cy, 28);
      c.font = ft; txt(tx, x + 30 + lw, cy, 28);
    } };
  }
  function makeLines(d, ev) {
    const lines = [[]];
    (d.items || []).forEach(it => { if (it.br && lines[lines.length - 1].length) lines.push([]); lines[lines.length - 1].push(it); });
    return lines.filter(l => l.length).map(l => {
      const els = [];
      l.forEach((it, i) => {
        if (i && it.k !== "note") els.push({ w: 3, h: 34, draw(x, cy) { c.fillStyle = NAVY; c.fillRect(x, cy - 17, 3, 34); } });
        els.push(makeItem(it, ev));
      });
      return { els, w: els.reduce((a, e) => a + e.w, 0) + (els.length - 1) * 24, h: Math.max(...els.map(e => e.h)) };
    });
  }

  // ----- таблиця -----
  const days = data.days || [], gap = 5, X = 35, Y0 = 300, H = 557;
  const wts = days.map(d => d.title ? ((d.items || []).some((it, i) => it.br && i) ? 2.5 : 1.6) : 1);
  const sum = wts.reduce((a, b) => a + b, 0), avail = H - gap * (days.length - 1);
  let y = Y0;
  days.forEach((d, di) => {
    const h = avail * wts[di] / sum, ev = !!d.title, cy = y + h / 2;
    // назва дня
    panel(X, y, 378, h, 16, "#123a9c", "#06185a", "#7fb8ff", 3);
    c.save(); rr(X + 3, y + 3, 372, h - 6, 13); c.clip();
    c.lineWidth = 18; c.strokeStyle = "rgba(47,140,255,.16)"; rr(X + 3, y + 3, 372, h - 6, 13); c.stroke();
    c.lineWidth = 8; c.strokeStyle = "rgba(47,140,255,.2)"; rr(X + 3, y + 3, 372, h - 6, 13); c.stroke(); c.restore();
    c.save(); c.shadowColor = "#8fd0ff"; c.shadowBlur = 6; c.drawImage(snow, X + 27, cy - 25, 50, 50); c.restore();
    c.save(); c.font = `900 37px ${F}`; c.fillStyle = "#fff"; c.shadowColor = "rgba(120,200,255,.8)"; c.shadowBlur = 12;
    txt(String(d.name || ""), X + 103, cy, 37); c.restore();

    // панель з часом
    const px = X + 384, pw = 1622 - 384;
    panel(px, y, pw, h, 16, "#f7fcff", "#cfe8ff", "#7fb8ff", 3);
    let top = y + 3, bot = y + h - 3;
    if (ev) {
      c.save(); rr(px + 3, y + 3, pw - 6, h - 6, 13); c.clip();
      c.fillStyle = vg(y + 3, 46, "#143fa8", "#06185a"); c.fillRect(px + 3, y + 3, pw - 6, 46); c.restore();
      c.save(); c.font = `italic 900 32px ${F}`; c.fillStyle = "#fff"; c.shadowColor = "#6cc0ff"; c.shadowBlur = 10;
      const tt = String(d.title), tw = c.measureText(tt).width, total = 34 + 16 + tw + 16 + 34, tx0 = px + pw / 2 - total / 2, tcy = y + 3 + 23;
      c.drawImage(snow, tx0, tcy - 17, 34, 34); txt(tt, tx0 + 50, tcy, 32); c.drawImage(snow, tx0 + 50 + tw + 16, tcy - 17, 34, 34); c.restore();
      top = y + 3 + 46;
    }
    const lines = makeLines(d, ev), bh = lines.reduce((a, l) => a + l.h, 0) + 2 * (lines.length - 1);
    let ly = (top + bot) / 2 - bh / 2;
    lines.forEach(l => {
      let x = ev ? px + pw / 2 - l.w / 2 : px + 3 + 32;
      const lcy = ly + l.h / 2;
      l.els.forEach(e => { e.draw(x, lcy); x += e.w + 24; });
      ly += l.h + 2;
    });
    y += h + gap;
  });
  return cv;
}

/* ---------- Тексти за замовчуванням для сайту (можна змінити в адмінці, вкладка «Сайт») ---------- */
const INFO_DEFAULTS = {
  free: [{ text: "Діти до 6 років — вхід безкоштовний." }],
  unlimited: [
    { text: "Безлімітне катання — це вхід без обмеження часу на льоду: ви купуєте один квиток і катаєтесь стільки, скільки хочете." },
    { text: "Кататися можна протягом усього часу масового катання, указаного в графіку." },
    { text: "Квиток діє на один вхід: після виходу з ковзанки зайти знову не можна." }
  ],
  rental: [{ text: "Прокат ковзанів — безкоштовний." }],
  tips: [
    { text: "Одягніться тепло та зручно: одяг не має обмежувати рухи." },
    { text: "Візьміть рукавички — вони захистять руки під час падіння." },
    { text: "Шкарпетки краще середньої товщини: вони тримають тепло й не збиваються в ковзанах." },
    { text: "Приходьте заздалегідь, щоб встигнути переодягнутися та взяти прокат." }
  ],

  warnSched: [
    { text: "Графік може змінюватися через змагання, тренування або технічне обслуговування льоду. Актуальний розклад завжди на цій сторінці." },
    { text: "У години з позначкою «пів ковзанки» катання відбувається лише на половині льоду." },
    { text: "Під час змагань з фігурного катання масове катання проходить тільки в указані години." },
    { text: "Радимо приходити заздалегідь, щоб встигнути переодягнутися та взяти прокат." }
  ],
  warnPrices: [
    { text: "Тариф вихідного дня діє також у святкові дні." },
    { text: "Ціни вказано в гривнях. Вони можуть змінюватися — актуальні ціни завжди на цій сторінці." }
  ]
};

/* ---------- Дні тижня, типи контактів ---------- */
const WD = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];                 // 1 = понеділок … 7 = неділя
const CONTACT_TYPES = [                                                  // [код, іконка, назва, підказка]
  ["address", "📍", "Адреса", "Місто, вулиця, номер будинку"],
  ["phone", "📞", "Телефон", "+380 50 123 45 67"],
  ["instagram", "📷", "Instagram", "@нік або посилання"],
  ["telegram", "✈️", "Telegram", "@нік або посилання"],
  ["facebook", "👍", "Facebook", "посилання на сторінку"],
  ["tiktok", "🎵", "TikTok", "@нік або посилання"],
  ["viber", "💬", "Viber", "+380 50 123 45 67"],
  ["email", "✉️", "Email", "name@example.com"],
  ["site", "🌐", "Сайт", "https://…"],
  ["hours", "🕒", "Години роботи", "напр. щодня 11:00 – 22:45"],
  ["other", "ℹ️", "Інше", "Текст або посилання"]
];
function contactType(r) {                    // тип контакту (для старих записів без типу — вгадуємо за назвою)
  if (r.type) return r.type;
  const l = String(r.label || "").toLowerCase(), v = String(r.text || "").trim();
  if (/адрес|address/.test(l)) return "address";
  if (/insta|інста/.test(l)) return "instagram";
  if (/telegram|телеграм/.test(l)) return "telegram";
  if (/facebook|фейсбук/.test(l)) return "facebook";
  if (/tiktok|тікток|тіктік/.test(l)) return "tiktok";
  if (/viber|вайбер/.test(l)) return "viber";
  if (/пошта|email|e-mail|mail/.test(l)) return "email";
  if (/годин|графік|режим|час роботи/.test(l)) return "hours";
  if (/тел|phone|моб/.test(l) || /^\+?[\d\s()\-]{9,}$/.test(v)) return "phone";
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "email";
  return "other";
}
function promoDays(p) {                      // "1,3,5" → [1,3,5]; порожньо = щодня
  const d = String(p.days || "").split(",").map(Number).filter(n => n >= 1 && n <= 7);
  return d.length && d.length < 7 ? d : [1, 2, 3, 4, 5, 6, 7];
}
const toMin = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || "").trim()); return m ? +m[1] * 60 + +m[2] : null; };
const pad2 = n => String(n).padStart(2, "0");
const isoD = v => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v || "").trim()); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const fmtDM = d => pad2(d.getDate()) + "." + pad2(d.getMonth() + 1);
const dayStart = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
function promoDateOk(p, now) {               // чи сьогодні в межах дат акції (дата «з» — «до», необов’язково)
  const t = dayStart(now instanceof Date ? now : new Date()), a = isoD(p.dfrom), b = isoD(p.dto);
  return !(a && t < a) && !(b && t > b);
}
function promoExpired(p, now) { const b = isoD(p.dto); return !!b && dayStart(now instanceof Date ? now : new Date()) > b; }
function promoActiveNow(p, now) {            // чи діє акція зараз (за місцевим часом пристрою)
  now = now instanceof Date ? now : new Date();
  const wd = (now.getDay() + 6) % 7 + 1, cur = now.getHours() * 60 + now.getMinutes();
  if (!promoDays(p).includes(wd) || !promoDateOk(p, now)) return false;
  const a = toMin(p.from), b = toMin(p.to);
  if (a === null && b === null) return true;
  if (a !== null && b !== null) return a <= b ? (cur >= a && cur < b) : (cur >= a || cur < b);
  return a !== null ? cur >= a : cur < b;
}
function promoUpcomingToday(p, now) {        // акція сьогодні ще почнеться (є час «з», який не настав)
  now = now instanceof Date ? now : new Date();
  const wd = (now.getDay() + 6) % 7 + 1, cur = now.getHours() * 60 + now.getMinutes(), a = toMin(p.from);
  return a !== null && cur < a && promoDays(p).includes(wd) && promoDateOk(p, now);
}
function parseRange(str) {                   // «07.12 - 13.12» → { a, b } (дати початку й кінця)
  const m = /(\d{1,2})\.(\d{1,2})\s*[-–—]\s*(\d{1,2})\.(\d{1,2})/.exec(String(str || "")); if (!m) return null;
  const now = new Date(), y = now.getFullYear(); let best = null;
  for (const yy of [y - 1, y, y + 1]) {
    const a = new Date(yy, +m[2] - 1, +m[1]); let b = new Date(yy, +m[4] - 1, +m[3]); if (b < a) b = new Date(yy + 1, +m[4] - 1, +m[3]);
    const t = now < a ? a - now : now > b ? now - b : 0; if (!best || t < best.t) best = { a, b, t };
  }
  return best;
}
