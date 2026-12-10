/* Interactive dot background for every page.
   The same 13px dot grid as before, drawn on a fixed canvas behind the site.
   Dots near the pointer glow, grow and drift outward, and moving the pointer sends a soft ripple,
   like a "generating" shimmer. On touch screens and with reduced motion the grid stays still. */
(() => {
  const GAP = 13, BASE = 0.16, RADIUS = 170, PUSH = 7;
  const cv = document.createElement("canvas");
  cv.className = "dotfield";
  cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  const ctx = cv.getContext("2d");
  const live = matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

  let w = 0, h = 0, dpr = 1, raf = 0;
  const p = { x: -9999, y: -9999, tx: -9999, ty: -9999, e: 0, te: 0 };
  const ripples = [];

  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    kick();
  };

  const draw = (now) => {
    // ease the pointer and its energy so everything glides
    p.x += (p.tx - p.x) * 0.18; p.y += (p.ty - p.y) * 0.18;
    p.e += (p.te - p.e) * 0.08;
    p.te *= 0.985;
    for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t > 1400) ripples.splice(i, 1);

    ctx.clearRect(0, 0, w, h);
    const oy = -(scrollY % GAP), ox = GAP / 2 - 0.5;
    const r2 = RADIUS * RADIUS;
    ctx.fillStyle = `rgba(255,255,255,${BASE})`;
    const hot = [];
    for (let y = oy + GAP / 2; y < h + GAP; y += GAP) {
      const dy = y - p.y;
      for (let x = ox; x < w + GAP; x += GAP) {
        const dx = x - p.x, d2 = dx * dx + dy * dy;
        let k = d2 < r2 ? 1 - Math.sqrt(d2) / RADIUS : 0;
        k = k * k * (3 - 2 * k) * p.e;
        let rk = 0;
        for (const rp of ripples) {
          const age = (now - rp.t) / 1400, front = age * 320;
          const dist = Math.hypot(x - rp.x, y - rp.y);
          const band = 1 - Math.abs(dist - front) / 26;
          if (band > 0) rk = Math.max(rk, band * (1 - age) * 0.8);
        }
        const a = Math.max(k, rk);
        if (a < 0.02) { ctx.fillRect(x - 0.5, y - 0.5, 1.1, 1.1); continue; }
        hot.push(x, y, a, dx, dy, d2);
      }
    }
    for (let i = 0; i < hot.length; i += 6) {
      const x = hot[i], y = hot[i + 1], a = hot[i + 2], dx = hot[i + 3], dy = hot[i + 4];
      const d = Math.sqrt(hot[i + 5]) || 1;
      const push = PUSH * a;
      ctx.fillStyle = `rgba(255,255,255,${(BASE + a * 0.8).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x + (dx / d) * push, y + (dy / d) * push, 0.7 + a * 1.6, 0, 6.2832);
      ctx.fill();
    }

    const busy = live && (p.e > 0.01 || ripples.length || Math.abs(p.tx - p.x) > 0.5);
    raf = busy ? requestAnimationFrame(draw) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

  addEventListener("resize", size);
  addEventListener("scroll", kick, { passive: true });
  if (live) {
    let last = 0, lx = 0, ly = 0;
    addEventListener("pointermove", (e) => {
      if (p.tx < -999) { p.x = e.clientX; p.y = e.clientY; }
      p.tx = e.clientX; p.ty = e.clientY; p.te = 1;
      const now = performance.now();
      if (now - last > 650 && Math.hypot(e.clientX - lx, e.clientY - ly) > 60) {
        ripples.push({ x: e.clientX, y: e.clientY, t: now });
        if (ripples.length > 3) ripples.shift();
        last = now; lx = e.clientX; ly = e.clientY;
      }
      kick();
    }, { passive: true });
    document.addEventListener("pointerleave", () => { p.te = 0; kick(); });
  }
  size();
})();
