const SNOW = '<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M24 3v42M5.8 13.5l36.4 21M5.8 34.5l36.4-21"/><path d="M24 10l-5-5M24 10l5-5M24 38l-5 5M24 38l5 5M10 17l-7-1M10 17l2-7M38 31l7 1M38 31l-2 7M10 31l-7 1M10 31l2 7M38 17l7-1M38 17l-2-7"/></svg>';
const DEFAULT_DATA = {
  range: "30.11 - 06.12",
  days: [
    { name: "ПОНЕДІЛОК", title: "", items: [{ k: "time", t: "11:00 - 17:45 | 21:30 - 22:45" }] },
    { name: "ВІВТОРОК", title: "", items: [{ k: "time", t: "11:00 - 19:00" }, { k: "note", t: "(17:45 - 19:00 пів ковзанки)" }] },
    { name: "СЕРЕДА", title: "", items: [{ k: "time", t: "11:00 - 16:45" }] },
    { name: "ЧЕТВЕР", title: "ЗМАГАННЯ ПО ФІГУРНОМУ КАТАННЮ", items: [
      { k: "dark", l: "Змагання:", t: "8:00 - 18:00" }, { k: "light", l: "Катання:", t: "21:45 - 22:45" }] },
    { name: "П’ЯТНИЦЯ", title: "ЗМАГАННЯ ПО ФІГУРНОМУ КАТАННЮ", items: [
      { k: "dark", l: "Змагання:", t: "8:00 - 15:00" }, { k: "light", l: "Катання:", t: "15:00 - 20:45" },
      { k: "note", t: "(18:00 - 19:15 пів ковзанки)", br: true }, { k: "time", t: "21:45 - 22:45" }] },
    { name: "СУБОТА", title: "", items: [{ k: "time", t: "15:45 - 22:45" }] },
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
