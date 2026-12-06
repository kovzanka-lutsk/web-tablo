// Постійний сніг поверх усього екрана (і на графіку, і на картинках).
// Кількість: ?snow=1.5 в адресі (1 — звичайно, 0 — вимкнути).
(function () {
  if (/[?&]export=1/.test(location.search)) return;
  const q = parseFloat(new URLSearchParams(location.search).get("snow"));
  const density = isNaN(q) ? 1 : q;
  if (density <= 0) return;

  const cv = document.createElement("canvas");
  cv.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:15";
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, k = 1, flakes = [];

  const spr = document.createElement("canvas"); spr.width = spr.height = 32;
  const sc = spr.getContext("2d"), g = sc.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.35, "rgba(235,248,255,.85)"); g.addColorStop(1, "rgba(200,230,255,0)");
  sc.fillStyle = g; sc.fillRect(0, 0, 32, 32);

  function make(randomY) {
    const d = Math.random();                                   // глибина: 0 далеко, 1 близько
    return { x: Math.random() * W, y: randomY ? Math.random() * H : -30 * k, s: (6 + d * 20) * k, v: (35 + d * 85) * k,
             a: .35 + d * .55, p: Math.random() * 6.28, w: .4 + Math.random() * .8, sw: (15 + d * 30) * k };
  }
  function resize() {
    W = cv.width = document.documentElement.clientWidth || innerWidth;
    H = cv.height = document.documentElement.clientHeight || innerHeight;
    k = H / 1080;
    const n = Math.min(260, Math.round(110 * density * (W * H) / (1920 * 1080)) + 40);
    flakes = Array.from({ length: n }, () => make(true));
  }
  addEventListener("resize", resize); resize();

  let last = performance.now();
  function tick(now) {
    const dt = Math.min((now - last) / 1000, .1); last = now;
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < flakes.length; i++) {
      const o = flakes[i];
      o.y += o.v * dt; o.p += o.w * dt;
      if (o.y > H + 30 * k) { flakes[i] = make(false); continue; }
      ctx.globalAlpha = o.a;
      ctx.drawImage(spr, o.x + Math.sin(o.p) * o.sw - o.s / 2, o.y - o.s / 2, o.s, o.s);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
