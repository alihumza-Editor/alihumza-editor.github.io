/* ------------------------------------------------------------------
   LONG-FORM SPIRAL (home page, #longform)
   Curved video cards on a spiral around a glowing light. Hand-written WebGL2, no library.
   Words, colours and order live in content.js -> longform. Loops come from tools/cut_orbit.py.
   Orbit.mount(el, { items, brand, contact }) -> { destroy }
------------------------------------------------------------------- */
(() => {
  "use strict";
  const RAD = Math.PI / 180;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mod = (n, m) => ((n % m) + m) % m;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  /* css-style cubic-bezier as a function */
  const bezier = (x1, y1, x2, y2) => (x) => {
    if (x <= 0 || x >= 1) return clamp(x);
    let t = x;
    for (let i = 0; i < 6; i++) {
      const u = 1 - t, X = 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t - x;
      const D = 3 * u * u * x1 + 6 * u * t * (x2 - x1) + 3 * t * t * (1 - x2);
      if (Math.abs(D) < 1e-5) break;
      t = clamp(t - X / D);
    }
    const u = 1 - t;
    return 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t;
  };
  const FLY = bezier(0.6, 0.02, 0.12, 1), OUT = bezier(0.16, 1, 0.3, 1);

  /* ---------- the spiral, in world units: camera at 0,0,0 looking down +z, y points down ---------- */
  const G = {
    f: 1.1169,                               // focal length / stage height
    ax: 0.6434, ay: 0.5191, r: 1.989,        // where the axis runs, radius
    a0: 222.7 * RAD, da: 45.7 * RAD,         // angle of the front card, angle between two cards
    z0: 3.547, dz: 0.9368,                   // depth of the front card, depth between two cards
    w: 1.585, h: 1.046, tilt: 55.07 * RAD,   // card size, how far it leans into the axis
    bend: 1 / 1.4, set: 0.0166,              // curvature of a card, how far it sits back
    sun: 16.5,                               // depth of the light
  };
  const ARC = (2 / G.bend) * Math.asin((G.w / 2) * G.bend);   // width along the curve
  const FOG = [1, 1, 1, 1, 1, 1, 0.88, 0.46, 0.3, 0.2, 0.1, 0.035, 0, 0];
  const fogAt = (u) => { if (u <= 0) return 1; const i = Math.min(FOG.length - 2, Math.floor(u)); return mix(FOG[i], FOG[i + 1], clamp(u - i)); };

  /* card layouts, in card units (width 1.6): image box = [centre x, centre y, half w, half h] */
  const B = 0.0416, HW = G.w / 2, HH = G.h / 2, STRIP = 0.262 * G.w, BAND = 0.262 * G.h, THIN = 0.024;
  const LOOK = {
    strip: { box: [(-HW + STRIP + HW - B) / 2, 0, (G.w - STRIP - B) / 2, HH - B], rad: 0.032 },
    band: { box: [0, (HH - BAND - (HH - B)) / 2, HW - B, (G.h - BAND - B) / 2], rad: 0.032 },
    full: { box: [0, 0, HW - THIN, HH - THIN], rad: 0.03 },
  };

  /* ---------- shaders ---------- */
  const SKY = `
uniform vec2 uSun; uniform float uUnit, uDay, uGlow, uOpen; uniform vec3 uTint, uEdge; uniform sampler2D uRays;
float sat(float x){ return clamp(x,0.,1.); }
float bell(float x){ return exp(-x*x); }
float grain(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))))-.5; }
/* rgb + how much of the page it hides. At night only the light itself is drawn, so the site's own dotted black runs through;
   while the stage is scrolling in or out, everything melts away towards its top or bottom edge (uEdge). */
vec4 sky(vec2 fc){
  vec2 v=(fc-uSun)/uUnit; float r=length(v);
  vec2 ray=texture(uRays,vec2(atan(v.y,v.x)/6.2831853+.5,.5)).rg;
  float beam=(ray.r*exp(-r/.11)*.19+ray.g*exp(-r/.32)*.062)*smoothstep(.02,.09,r)*uGlow;
  vec3 t1=mix(vec3(1.),uTint,.4); t1/=dot(t1,vec3(.3333)); vec3 t2=mix(vec3(1.),uTint,.14); t2/=dot(t2,vec3(.3333));
  float core=.63*exp(-r*r/.00392), halo=.262*exp(-r/.1805);
  float ring=.012*bell((r-.392)/.011)+.008*bell((r-.585)/.013);
  float edge=smoothstep(0.,uEdge.x,uEdge.z-fc.y)*smoothstep(0.,uEdge.y,fc.y), lit=uDay*edge;
  vec3 night=((core*t2+(halo+ring)*t1)*uGlow+beam*t1)*edge;
  vec3 day=vec3(.874,.867,.851)+.044*uOpen+.06*exp(-r*r/.36)*uGlow+(t1-1.)*.05*exp(-r/.16)*uGlow;
  day=mix(day,vec3(1.),sat(beam*7.5));
  day=mix(day,vec3(1.),sat(2.25*exp(-r*r/.00585))*uGlow);
  return vec4(mix(night,day,lit),mix(sat(max(night.r,max(night.g,night.b))*3.+.6*uOpen*edge),1.,lit));
}`;

  const VS_SKY = `#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0.,1.); }`;
  const FS_SKY = `#version 300 es
precision highp float; out vec4 o;${SKY}
void main(){ vec4 s=sky(gl_FragCoord.xy); o=vec4(s.rgb+grain(gl_FragCoord.xy)/255.,s.a); }`;

  const VS_CARD = `#version 300 es
layout(location=0) in vec2 a;
uniform vec3 uC,uX,uU,uN; uniform vec2 uHalf; uniform float uBend; uniform vec2 uProj,uPP;
out vec2 vP;
void main(){
  vec2 q=a*(uHalf+.03);
  float x=q.x, d=0., sag=0.;
  if(uBend>.002){ float ph=q.x*uBend; x=sin(ph)/uBend; d=(1.-cos(ph))/uBend; sag=(1.-cos(uHalf.x*uBend))/uBend; }
  vec3 P=uC+uX*x+uU*q.y+uN*(d-sag);
  gl_Position=vec4(uProj.x*P.x+uPP.x*P.z,-uProj.y*P.y+uPP.y*P.z,0.,P.z);
  vP=q;
}`;
  const FS_CARD = `#version 300 es
precision highp float; in vec2 vP; out vec4 o;${SKY}
uniform vec2 uHalf,uCover,uShift; uniform vec4 uBox; uniform vec3 uAcc;
uniform float uK,uRad,uBoxR,uHi,uTx,uTy,uFog,uAlpha,uBlur,uLift,uShade,uWipe;
uniform sampler2D uImg,uBig,uTxt,uTxu;
float rr(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return min(max(q.x,q.y),0.)+length(max(q,0.))-r; }
vec3 tap(sampler2D s,vec2 uv){
  if(uBlur<.02) return texture(s,uv).rgb;
  vec2 e=uBlur*vec2(.011,.018); float b=uBlur*2.6;
  return .25*(texture(s,uv+e,b).rgb+texture(s,uv-e,b).rgb+texture(s,uv+vec2(e.x,-e.y),b).rgb+texture(s,uv+vec2(-e.x,e.y),b).rgb);
}
void main(){
  float d=rr(vP,uHalf,uRad*uK), px=max(fwidth(d),1e-5), soft=px*.75+uBlur*.05;
  float a=1.-smoothstep(-soft,soft*.35,d);
  if(a<=.001) discard;
  a*=uAlpha; if(uWipe>.5){ o=vec4(0.,0.,0.,a); return; }
  /* the accent frame, with a soft lighter rim */
  float rim=1.-smoothstep(.004*uK,.034*uK,-d);
  vec3 c=mix(uAcc,vec3(1.),.2*rim);
  /* the video */
  float di=rr(vP-uBox.xy,uBox.zw,uBoxR*uK);
  vec2 uv=(vP-uBox.xy)/(2.*uBox.zw); uv=vec2(uv.x,-uv.y)*uCover+.5+uShift;
  vec3 im=tap(uImg,uv); if(uHi>.001) im=mix(im,tap(uBig,uv),uHi);
  /* a quiet shade under the words of a full-bleed card */
  vec2 t=vP/(2.*uHalf); im*=1.-uShade*.62*(1.-smoothstep(-.5,.02,t.y))*(1.-smoothstep(-.35,.42,t.x));
  c=mix(c,im,1.-smoothstep(-px*.75,px*.75,di));
  /* the words */
  vec2 q=vec2(t.x,-t.y)+.5;
  if(uTx>.001){ vec4 w=texture(uTxt,q,uBlur*2.5)*uTx; c=c*(1.-w.a)+w.rgb; }
  if(uTy>.001){ vec4 w=texture(uTxu,q)*uTy; c=c*(1.-w.a)+w.rgb; }
  c+=uLift*.05; float cover=1.;
  if(uFog<.996){ vec4 s=sky(gl_FragCoord.xy); c=mix(s.rgb,c,uFog); cover=mix(s.a,1.,uFog); }
  o=vec4((c+grain(gl_FragCoord.xy)/255.)*a,cover*a);
}`;

  const ICON = {
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.500A8.300 8.300 0 0 1 9.500 4a8.300 8.300 0 1 0 10.500 10.500z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.800"/><path d="M12 3v2.200M12 18.800V21M3 12h2.200M18.800 12H21M5.600 5.600l1.600 1.600M16.800 16.800l1.600 1.600M5.600 18.400l1.600-1.600M16.800 7.200l1.600-1.600"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"><path d="m7 7 10 10M17 7 7 17"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="m14 6-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="m10 6 6 6-6 6"/></svg>',
    up: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="M2.500 9.500 9.500 2.500M4 2.500h5.500V8"/></svg>',
  };
  const two = (n) => String(n).padStart(2, "0");

  /* ---------- the page around the canvas ---------- */
  const markup = (o) => `
    <div class="orbit-pin">
      <div class="orbit-frame" data-theme="dark" data-state="spin">
        <canvas class="orbit-gl" aria-hidden="true"></canvas>
        <div class="ob-ui">
          <div class="ob-brand"><b>${esc(o.brand[0])}</b><span>${esc(o.brand[1])}</span></div>
          <div class="ob-top">
            <button class="ob-round" data-ob="theme" aria-label="Light mode">${ICON.moon}</button>
            <button class="ob-pill" data-ob="index" aria-expanded="false">Index<sup>${o.items.length}</sup></button>
            <a class="ob-pill" href="${esc(o.contact)}">Contact</a>
          </div>
          <div class="ob-now" aria-live="polite">
            <div class="ob-title ob-swap" data-t></div>
            <div class="ob-meta ob-swap" data-m></div>
          </div>
          <div class="ob-ticks">${o.items.map((m, i) => `<button data-go="${i}" style="--c:${esc(m.color)}" aria-label="${esc(m.name)}"><i></i></button>`).join("")}<span class="ob-line"><i></i></span></div>
        </div>
        <button class="ob-round ob-x" data-ob="close" aria-label="Close">${ICON.x}</button>
        <div class="ob-panel" inert></div>
        <div class="ob-index" inert><div class="ob-list">${o.items.map((m, i) => `<button data-go="${i}" style="--c:${esc(m.color)}"><span>${two(i + 1)}</span><b>${esc(m.name)}</b><em>${esc(m.kind)}</em><span>${esc(m.time)}</span></button>`).join("")}</div></div>
        <div class="ob-tip" aria-hidden="true"><i></i><b></b><span>View</span></div>
      </div>
    </div>`;

  const panel = (m) => `
    <p class="ob-case" style="--i:0"><i></i>${esc(m.kind)} · ${esc(m.year)}</p>
    <h3 style="--i:1">${esc(m.name)}</h3>
    <p class="ob-hook" style="--i:2">${esc(m.title)}</p>
    <p class="ob-desc" style="--i:3">${esc(m.text)}</p>
    <div class="ob-stats" style="--i:4">${m.stats.map(([v, l]) => `<div><b data-count>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>
    <dl style="--i:5">${m.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}${m.more ? `<div><dt>Write-up</dt><dd><a href="${esc(m.more)}">Project page ${ICON.up}</a></dd></div>` : ""}</dl>
    <div class="ob-act" style="--i:6">
      <a class="ob-cta" data-cta${m.cta.attrs}>${esc(m.cta.label)}${ICON.up}</a>
      <span><button class="ob-round" data-ob="prev" aria-label="Previous video">${ICON.prev}</button><button class="ob-round" data-ob="next" aria-label="Next video">${ICON.next}</button></span>
    </div>`;

  /* plain cards for browsers without WebGL2 */
  const flat = (el, o) => {
    el.classList.add("is-flat");
    el.innerHTML = `<div class="orbit-flat">${o.items.map((m) => `
      <a${m.cta.attrs} style="--c:${esc(m.color)}"><img src="${esc(m.poster)}" alt="${esc(m.title)}" loading="lazy"><b>${esc(m.name)}</b><span>${esc(m.kind)} · ${esc(m.time)}</span></a>`).join("")}</div>`;
    return { destroy() {} };
  };

  /* ================================================================ */
  const mount = (el, o) => {
    const N = o.items.length;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = matchMedia("(hover: none)").matches;
    el.style.setProperty("--n", N);
    const probe = document.createElement("canvas").getContext("webgl2");
    if (!probe) return flat(el, o);
    probe.getExtension("WEBGL_lose_context")?.loseContext();

    el.innerHTML = markup(o);
    const $ = (s) => el.querySelector(s), $$ = (s) => [...el.querySelectorAll(s)];
    const pin = $(".orbit-pin"), frame = $(".orbit-frame"), cv = $(".orbit-gl"), tip = $(".ob-tip"), pan = $(".ob-panel"), idx = $(".ob-index");
    const ac = new AbortController(), sig = { signal: ac.signal };
    const on = (t, e, f, opt) => t.addEventListener(e, f, { ...sig, ...opt });
    const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" });

    /* ---------- state ---------- */
    const V = {};                                // the view: sizes + camera, set in fit()
    let p = 0, v = 0, offset = 0, scrolled = 0, lastScroll = -1e9, now = 0;
    let active = -1, open = -1, lastOpen = -1, hover = -1, drag = null, near = false, dead = false, raf = 0, last = 0;
    let glow = calm ? 1 : 0, intro = calm ? 1 : 0, started = calm, dim = 0, day = 0, dayTo = 0;
    let lock = 1, lit = 0, edge = [0, 0], whole = true;   // 1 = the stage fills the screen; light mode on screen = day * lock; px of page showing above / below; draw the spill too
    let mx = 0, my = 0, cx = 0, cy = 0, tipX = 0, tipY = 0, ptX = 0, ptY = 0, tint = hex(o.items[0].color);
    const cards = o.items.map((m, i) => ({ i, it: m, rgb: hex(m.color), look: LOOK[m.look] || LOOK.band, own: -1, k: 0, k0: 0, k1: 0, t0: 0, hov: 0, gone: 0, u: i, poly: null, vid: null, big: null, hi: 0, back: 0 }));

    /* ---------- GL ---------- */
    let P1, P2, vao, tex, segs = 28;
    const owner = [-1, -1];                      // which card owns each of the two "opened" word textures
    const program = (vs, fs) => {
      const pr = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(sh));
        gl.attachShader(pr, sh);
      }
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(pr));
      const u = {}; for (let i = 0, n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(pr, i); u[a.name] = gl.getUniformLocation(pr, a.name); }
      return { pr, u };
    };
    let aniso = null;
    const texture = (rgb) => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(rgb ? [...rgb.map((x) => x * 255 * 0.35), 255] : [0, 0, 0, 0]));
      for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      gl.generateMipmap(gl.TEXTURE_2D);
      return { t, w: 0, h: 0 };
    };
    const fill = (x, src, w, h) => {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x.t);
      if (x.w === w && x.h === h) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, src);
      else { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); x.w = w; x.h = h; }
      gl.generateMipmap(gl.TEXTURE_2D);
    };
    const RAYN = 1024, rayBuf = new Uint8Array(RAYN * 2);
    const setup = () => {
      aniso = gl.getExtension("EXT_texture_filter_anisotropic");
      P1 = program(VS_SKY, FS_SKY); P2 = program(VS_CARD, FS_CARD);
      vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      const q = []; for (let i = 0; i <= segs; i++) q.push(-1 + (2 * i) / segs, -1, -1 + (2 * i) / segs, 1);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(q), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      tex = { rays: gl.createTexture(), words: [texture(null), texture(null)] }; owner.fill(-1);
      gl.bindTexture(gl.TEXTURE_2D, tex.rays);
      for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
      cards.forEach((c) => { c.img = texture(c.rgb); c.txt = texture(null); c.bigT = null; c.ready = false; });
      for (const [pr, n] of [[P1, 0], [P2, 1]]) {
        gl.useProgram(pr.pr); gl.uniform1i(pr.u.uRays, 4);
        if (n) { gl.uniform1i(pr.u.uImg, 0); gl.uniform1i(pr.u.uBig, 1); gl.uniform1i(pr.u.uTxt, 2); gl.uniform1i(pr.u.uTxu, 3); }
      }
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    };
    try { setup(); } catch (e) { console.warn("orbit:", e.message); ac.abort(); return flat(el, o); }

    /* the light's rays: angle, width, short strength, long strength, sway */
    const RAYS = [[3, 1.9, 0.55, 0.75], [44, 2.3, 0.8, 1], [78, 1.5, 0.28, 0.35], [111, 2.1, 0.95, 0.9], [156, 1.7, 0.75, 0.55], [195, 1.5, 0.6, 0.35], [203, 2, 0.95, 0.85], [232, 2.3, 1, 1], [246, 1.4, 0.6, 0.3], [282, 1.9, 0.6, 0.7], [308, 1.3, 0.25, 0.3], [331, 2.1, 0.75, 0.9]]
      .map(([a, w, s, l], i) => ({ a: -a * RAD, w: w * RAD, s, l, f: 0.23 + ((i * 7) % 5) * 0.06, h: i * 1.7 }));
    const drawRays = (t) => {
      const R = new Float32Array(RAYN), L = new Float32Array(RAYN), tt = calm ? 0 : t;
      for (const r of RAYS) {
        const a = r.a + tt * 0.018 + 0.05 * Math.sin(tt * r.f + r.h), g = 0.78 + 0.22 * Math.sin(tt * r.f * 2.7 + r.h * 2);
        const c = (a / (2 * Math.PI) + 0.5) * RAYN - 0.5, s = (r.w / (2 * Math.PI)) * RAYN, m = Math.ceil(s * 3.2);
        for (let j = Math.floor(c) - m; j <= c + m; j++) { const e = Math.exp(-(((j - c) / s) ** 2)) * g, k = mod(j, RAYN); R[k] += e * r.s; L[k] += e * r.l; }
      }
      for (let i = 0; i < RAYN; i++) { rayBuf[i * 2] = Math.min(255, R[i] * 210); rayBuf[i * 2 + 1] = Math.min(255, L[i] * 210); }
      gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, tex.rays);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, RAYN, 1, 0, gl.RG, gl.UNSIGNED_BYTE, rayBuf);
    };

    /* ---------- the words printed on the cards ---------- */
    const pen = (g, size, stretch, weight, ls) => { g.font = `${weight} ${stretch} ${size}px Anybody, "Arial Narrow", sans-serif`; if ("letterSpacing" in g) g.letterSpacing = (ls * size).toFixed(2) + "px"; };
    const fitPen = (g, lines, size, max, stretch) => { for (;;) { pen(g, size, stretch, 800, -0.02); if (size < 20 || Math.max(...lines.map((l) => g.measureText(l).width)) <= max) return size; size *= 0.96; } };
    const badge = (g, text, right, mid, size, color, pill, ink) => {
      pen(g, size, "condensed", 700, -0.015); g.textAlign = "left"; g.textBaseline = "alphabetic";
      const w = g.measureText(text).width, r = size * 0.3, x = right - w, cxr = x - size * 0.72;
      if (pill) { const px = size * 0.62, py = size * 0.42; g.fillStyle = pill; g.beginPath(); g.roundRect(cxr - r - px, mid - size / 2 - py + size * 0.04, right - cxr + r + px * 2, size + py * 2, 999); g.fill(); g.fillStyle = g.strokeStyle = ink; }
      else g.fillStyle = g.strokeStyle = color;
      g.lineWidth = size * 0.17; g.beginPath(); g.arc(cxr, mid + size * 0.02, r, 0, 7); g.stroke();
      g.fillText(text, x, mid + size * 0.35);
    };
    const canvas = (w) => { const c = document.createElement("canvas"); c.width = w; c.height = Math.round((w * G.h) / G.w); return c; };
    const print = (c) => {                       // words for a card on the spiral
      const W = V.small ? 720 : 1024, C = canvas(W), H = C.height, g = C.getContext("2d"), m = c.it, k = W / 1024;
      g.fillStyle = m.ink;
      if (m.look === "strip") {
        const lines = m.line.map((l) => l.toUpperCase()), size = fitPen(g, lines, 132 * k, H - 74 * k, "extra-condensed"), lead = size * 0.83, cap = size * 0.675;
        const x0 = (STRIP / G.w) * W / 2 - (cap + lead * (lines.length - 1)) / 2 + cap + 4 * k;
        g.textAlign = "left";
        lines.forEach((l, i) => { g.save(); g.translate(x0 + i * lead, H - 37 * k); g.rotate(-Math.PI / 2); g.fillText(l, 0, 0); g.restore(); });
        badge(g, m.kind, W - 58 * k, 62 * k, 33 * k, "#fff");
      } else if (m.look === "band") {
        const bh = (BAND / G.h) * H, size = fitPen(g, m.line, 84 * k, W * 0.62, "extra-condensed"), lead = size * 0.86;
        g.textAlign = "left";
        const top = bh / 2 - (lead * (m.line.length - 1)) / 2 + size * 0.675 / 2 + 5 * k;
        m.line.forEach((l, i) => g.fillText(l, 36 * k, top + i * lead));
        badge(g, m.kind, W - 40 * k, 56 * k, 33 * k, m.ink);
      } else {
        const size = fitPen(g, m.line, 100 * k, W * 0.7, "extra-condensed"), lead = size * 0.86;
        g.textAlign = "left"; g.fillStyle = "#fff";
        m.line.forEach((l, i) => g.fillText(l, 48 * k, H - 50 * k - (m.line.length - 1 - i) * lead));
        badge(g, m.kind, W - 62 * k, 62 * k, 33 * k, "#fff", m.color, m.ink);
      }
      fill(c.txt, C, W, H); c.ready = true;
    };
    const printOpen = (c) => {                   // words for the opened card: one line above the full video
      const W = V.small ? 1024 : 2048, C = document.createElement("canvas"); C.width = W; C.height = Math.round((W * V.ho) / V.wo);
      const g = C.getContext("2d"), k = W / V.wo, m = c.it, mid = (V.head / 2 + 1) * k, line = [m.line.join(" ")];
      g.fillStyle = m.ink; const size = fitPen(g, line, V.head * 0.74 * k, W * 0.66, "extra-condensed");
      g.textAlign = "left"; g.fillText(line[0], (V.bo + 3) * k, mid + size * 0.675 / 2);
      badge(g, m.kind, W - (V.bo + 5) * k, mid, V.head * 0.33 * k, m.ink);
      if (owner[c.own] !== c.i) { c.own = owner[0] === lastOpen ? 1 : 0; owner[c.own] = c.i; }
      fill(tex.words[c.own], C, C.width, C.height);
    };

    /* ---------- sizes + camera ---------- */
    const fit = () => {
      const r = frame.getBoundingClientRect(), W = r.width, H = r.height;
      if (W < 10 || H < 10) return;
      V.W = W; V.H = H; V.CH = cv.clientHeight || H; V.top = -cv.offsetTop; V.small = W < 700; V.tall = W / H < 0.95;
      const u = (V.u = Math.min(W / 1218, H / 687));
      Object.assign(V, { ax: G.ax, ay: G.ay, r: G.r, a0: G.a0, px: 0, py: H * 0.008, S: Math.min(H * 0.95, W / 1.52) });
      if (V.tall) Object.assign(V, { ax: 0.2, ay: 0.34, r: 1.62, a0: 246 * RAD, S: Math.min(W * 1.22, H * 0.62), px: 0, py: -H * 0.045 });
      const a = slotPose(0), q = outline({ ...a, U: cross(a.n, a.X), hw: ARC / 2, hh: HH, bend: G.bend });
      if (V.tall) {                              // the front card stays fully in view, just under the name
        V.px += Math.max(0, 10 - Math.min(...q.map((x) => x[0]))); V.py += Math.max(0, 78 - Math.min(...q.map((x) => x[1])));
      } else {                                   // ... or beside it
        const nm = $(".ob-brand"), right = nm.offsetLeft + nm.offsetWidth + 16, low = nm.offsetTop + nm.offsetHeight + 8;
        const near = q.filter((x) => x[1] < low); if (near.length) V.px += Math.max(0, right - Math.min(...near.map((x) => x[0])));
      }
      /* where the opened card lands (px in the frame) */
      const up = V.tall ? Math.max(74, H * 0.1) : 0;   // the words below need their room, so the card gives way on squarish windows
      if (V.tall) { V.wo = Math.min(W - 28, 640, (H - up - (H < 790 ? 320 : 440)) / 0.642); V.xo = W / 2; V.bo = Math.max(8, V.wo * 0.022); V.head = Math.max(30, V.wo * 0.085); }
      else { V.wo = Math.min(W * 0.6117, (H * 0.76 - 60) * 1.7); V.xo = (parseFloat(getComputedStyle(el).getPropertyValue("--pad")) || 30) + V.wo / 2; V.bo = V.wo * 0.0205; V.head = V.wo * 0.069; }
      V.ho = (V.wo - 2 * V.bo) * 9 / 16 + V.bo + V.head;
      V.yo = V.tall ? up + V.ho / 2 : H * 0.519;
      el.style.setProperty("--ob-card-bottom", (V.yo + V.ho / 2).toFixed(1) + "px");
      size();
      if (open >= 0) { printOpen(cards[open]); fitTitle(); }
    };
    let quality = 1;
    const size = () => {
      const cap = V.small ? 2 : 1.75, most = V.small ? 2.2e6 : 4.2e6;
      let d = Math.min(devicePixelRatio || 1, cap); d = Math.min(d, Math.sqrt(most / (V.W * V.CH))) * quality;
      const w = Math.round(V.W * d), h = Math.round(V.CH * d);
      V.d = d;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    };

    /* ---------- where a card sits ---------- */
    const slotPose = (u) => {
      const th = V.a0 - G.da * u, c = Math.cos(th), s = Math.sin(th), st = Math.sin(G.tilt), ct = Math.cos(G.tilt);
      const n = [-st * c, -st * s, -ct], X = norm([-n[2], 0, n[0]]);
      return { C: [V.ax + V.r * c - n[0] * G.set, V.ay + V.r * s - n[1] * G.set, G.z0 + G.dz * u - n[2] * G.set], n, X };
    };
    const ZO = 2.3;
    const openPose = () => {
      const s = ZO / (G.f * V.S), ry = -cx * 0.105, rx = cy * 0.075;
      const n = norm([Math.sin(ry), Math.sin(rx), -Math.cos(ry) * Math.cos(rx)]);
      return { C: [(V.xo - V.W / 2 - V.px) * s, (V.yo - V.H / 2 - V.py) * s, ZO], n, X: norm([-n[2], 0, n[0]]), w: V.wo * s, h: V.ho * s, s };
    };
    const place = (c) => {
      const u = c.u, k = c.k, a = slotPose(u);
      c.fog = fogAt(u) * mix(1, mix(0.12, 0.15, lit), c.gone * (1 - k));
      c.alpha = 1 - smooth(0.3, 1.02, -u);
      c.blur = smooth(0.12, 1.05, -u);
      if (intro < 1) { const e = smooth(0, 1, intro * 1.9 - (clamp(u, 0, 10) / 10) * 0.9); c.alpha *= e; }
      const grow = 1 + c.hov * 0.04 * (1 - k);
      let C = a.C, n = a.n, X = a.X, hw = (ARC / 2) * grow, hh = HH * grow, bend = G.bend, mo = 0;
      if (k > 0.0005) {
        const b = openPose(), lift = Math.sin(Math.PI * k) * 0.35;
        C = [mix(C[0], b.C[0], k), mix(C[1], b.C[1], k), mix(C[2], b.C[2], k) - lift];
        n = norm([mix(n[0], b.n[0], k), mix(n[1], b.n[1], k), mix(n[2], b.n[2], k)]);
        X = [mix(X[0], b.X[0], k), mix(X[1], b.X[1], k), mix(X[2], b.X[2], k)];
        const dt = X[0] * n[0] + X[1] * n[1] + X[2] * n[2]; X = norm([X[0] - n[0] * dt, X[1] - n[1] * dt, X[2] - n[2] * dt]);
        hw = mix(hw, b.w / 2, k); hh = mix(hh, b.h / 2, k); bend = G.bend * (1 - k);
        mo = smooth(0.12, 0.86, k);
        c.fog = mix(c.fog, 1, smooth(0, 0.35, k)); c.alpha = mix(c.alpha, 1, smooth(0, 0.3, k)); c.blur *= 1 - smooth(0, 0.3, k);
      }
      Object.assign(c, { C: [C[0] - cx * 0.075 * (1 - k), C[1] - cy * 0.05 * (1 - k), C[2]], n, X, U: cross(n, X), hw, hh, bend, mo });
    };
    const project = (P) => [V.W / 2 + V.px + (G.f * V.S * P[0]) / P[2], V.H / 2 + V.py + (G.f * V.S * P[1]) / P[2]];
    const outline = (c) => {                     // the card's outline on screen, for the mouse
      const pts = [], sag = c.bend > 0.002 ? (1 - Math.cos(c.hw * c.bend)) / c.bend : 0;
      for (const y of [1, -1]) for (let i = 0; i <= 6; i++) {
        const s = (y > 0 ? -1 + i / 3 : 1 - i / 3) * c.hw, ph = s * c.bend, x = c.bend > 0.002 ? Math.sin(ph) / c.bend : s, d = (c.bend > 0.002 ? (1 - Math.cos(ph)) / c.bend : 0) - sag, t = y * c.hh;
        pts.push(project([0, 1, 2].map((q) => c.C[q] + c.X[q] * x + c.U[q] * t + c.n[q] * d)));
      }
      return pts;
    };
    const inside = (pts, x, y) => { let r = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) r = !r; } return r; };
    const pick = (x, y) => {
      let best = -1, z = 1e9;
      for (const c of cards) if (c.C && c.C[2] < z && c.alpha > 0.45 && (c.fog > 0.12 || c.k > 0.5) && inside(outline(c), x, y)) { best = c.i; z = c.C[2]; }
      return best;
    };

    /* ---------- draw ---------- */
    let order = [];
    const draw = (t) => {
      if (gl.isContextLost()) return;
      drawRays(t);
      /* full screen: the spill above and below is out of sight, so leave it out */
      if (whole) gl.disable(gl.SCISSOR_TEST); else { const h = Math.round(pin.offsetHeight * V.d) + 2; gl.enable(gl.SCISSOR_TEST); gl.scissor(0, Math.max(0, cv.height - Math.round(V.top * V.d) - h + 1), cv.width, h); }
      const sun = project([V.ax - cx * 0.075, V.ay - cy * 0.05, G.sun]);
      const skyU = (u) => { gl.uniform2f(u.uSun, sun[0] * V.d, cv.height - (sun[1] + V.top) * V.d); gl.uniform1f(u.uUnit, V.S * V.d); gl.uniform1f(u.uDay, lit); gl.uniform3f(u.uEdge, ...edge.map((x) => Math.max(0.001, Math.min(V.H * 0.5, x * 3) * V.d)), cv.height); gl.uniform1f(u.uGlow, OUT(glow) * (1 - dim)); gl.uniform1f(u.uOpen, dim); gl.uniform3fv(u.uTint, tint); };
      gl.useProgram(P1.pr); skyU(P1.u); gl.bindVertexArray(vao); gl.disable(gl.BLEND); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND);
      gl.useProgram(P2.pr); const u = P2.u; skyU(u);
      gl.uniform2f(u.uProj, (2 * G.f * V.S) / V.W, (2 * G.f * V.S) / V.CH); gl.uniform2f(u.uPP, (2 * V.px) / V.W, 1 - (V.H + 2 * V.py + 2 * V.top) / V.CH);
      cards.forEach(place); order = [...cards].sort((a, b) => b.C[2] - a.C[2]);
      for (const c of order) {
        if (c.alpha < 0.004 || c.fog < 0.004) continue;
        const K = (c.hw * 2) / ARC, L = c.look, q = (v) => v * K;
        /* image box: from its place in the layout to the full 16:9 video */
        let bx = [q(L.box[0]) * (ARC / G.w), q(L.box[1]), q(L.box[2]) * (ARC / G.w), q(L.box[3])], rad = L.rad;
        if (c.mo > 0) {
          const s = (2 * c.hw) / V.wo, sy = (2 * c.hh) / V.ho, iw = (V.wo / 2 - V.bo) * s, top = c.hh - V.head * sy, bot = -c.hh + V.bo * sy;
          const b = [0, (top + bot) / 2, iw, (top - bot) / 2]; bx = bx.map((x, i) => mix(x, b[i], c.mo)); rad = mix(rad, 0.022, c.mo);
        }
        const ba = bx[2] / bx[3], va = 16 / 9, cover = ba > va ? [1, va / ba] : [ba / va, 1];
        const slack = (1 - cover[0]) / 2;
        gl.uniform3fv(u.uC, c.C); gl.uniform3fv(u.uX, c.X); gl.uniform3fv(u.uU, c.U); gl.uniform3fv(u.uN, c.n);
        gl.uniform2f(u.uHalf, c.hw, c.hh); gl.uniform1f(u.uBend, c.bend); gl.uniform1f(u.uK, K); gl.uniform1f(u.uRad, mix(0.046, 0.04, c.mo)); gl.uniform1f(u.uBoxR, rad);
        gl.uniform4fv(u.uBox, bx); gl.uniform2fv(u.uCover, cover); gl.uniform2f(u.uShift, clamp(c.it.focus || 0, -slack, slack), 0);
        gl.uniform3fv(u.uAcc, c.rgb); gl.uniform1f(u.uHi, c.hi); gl.uniform1f(u.uTx, c.ready ? 1 - smooth(0, 0.42, c.mo) : 0); gl.uniform1f(u.uTy, c.own >= 0 && owner[c.own] === c.i ? smooth(0.6, 1, c.mo) : 0);
        gl.uniform1f(u.uFog, c.fog); gl.uniform1f(u.uAlpha, c.alpha); gl.uniform1f(u.uBlur, c.blur); gl.uniform1f(u.uLift, c.hov); gl.uniform1f(u.uShade, c.look === LOOK.full ? 1 - c.mo : 0);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, c.img.t);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, (c.bigT || c.img).t);
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, c.txt.t);
        gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tex.words[Math.max(0, c.own)].t);
        const strip = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, (segs + 1) * 2);
        if (c.fog >= 0.996) { strip(); continue; }
        /* a card in the haze: clear what is behind it first, then add it, so the page can still show through the haze */
        gl.uniform1f(u.uWipe, 1); gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA); strip();
        gl.uniform1f(u.uWipe, 0); gl.blendFunc(gl.ONE, gl.ONE); strip(); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      }
    };

    /* ---------- videos ---------- */
    const newVideo = (src) => { const x = document.createElement("video"); Object.assign(x, { muted: true, loop: true, playsInline: true, preload: "auto", src }); x.setAttribute("muted", ""); x.setAttribute("playsinline", ""); x.fresh = false; const tick = () => { x.fresh = true; x.requestVideoFrameCallback?.(tick); }; x.requestVideoFrameCallback ? x.requestVideoFrameCallback(tick) : (x.poll = true); return x; };
    const drop = (x) => { if (!x) return; x.pause(); x.removeAttribute("src"); x.load(); };
    const take = (x, t) => { if (x && x.readyState >= 2 && x.videoWidth && (x.fresh || (x.poll && x.currentTime !== x.seen))) { x.fresh = false; x.seen = x.currentTime; fill(t, x, x.videoWidth, x.videoHeight); return true; } return false; };
    const videos = () => {
      const reach = V.small ? 2.2 : 3.4;
      for (const c of cards) {
        const want = near && !calm && !document.hidden && (open >= 0 ? c.i === open || c.k > 0.02 : c.u > -0.75 && c.u < reach);
        if (want) {
          if (!c.vid) c.vid = newVideo(c.it.small);
          if (c.vid.paused && !c.asked) { c.asked = true; c.vid.play().catch(() => {}).finally(() => { c.asked = false; }); }
        } else if (c.vid && !c.vid.paused) c.vid.pause();
        /* the opened card swaps to the sharp file as soon as it can play from the same moment */
        if (c.i === open && c.k1 === 1 && !V.small && !calm) {
          if (!c.big) { const b = (c.big = newVideo(c.it.src)); c.bigT = c.bigT || texture(c.rgb); c.bigOk = false; b.addEventListener("canplay", () => { b.addEventListener("seeked", () => { b.synced = true; b.fresh = true; b.play().catch(() => {}); }, { once: true }); b.currentTime = ((c.vid ? c.vid.currentTime : 0) + 0.02) % (b.duration || 1); }, { once: true }); }
        } else if (c.big && c.k === 0 && c.hi === 0) { drop(c.big); c.big = null; c.bigOk = false; c.hi = 0; if (c.bigT) { gl.deleteTexture(c.bigT.t); c.bigT = null; } }
      }
    };
    const frames = (dt) => {
      for (const c of cards) {
        const here = c.i === open && c.k1 === 1, live = c.bigOk && c.big && !c.big.paused;
        if (here) c.back = 0;
        else if (live && !c.back) {              // going home: first bring the small loop to the same moment, so the swap cannot be seen
          const x = c.vid, done = () => { if (c.back === 1) { c.back = 2; if (x) x.fresh = true; } };
          c.back = 1;
          if (x) { x.addEventListener("seeked", done, { once: true }); x.currentTime = (c.big.currentTime + 0.05) % (x.duration || 1); setTimeout(done, 700); } else done();
        }
        if (c.vid && ((!c.vid.paused && c.hi < 1) || c.back === 2)) take(c.vid, c.img);
        if (c.big && c.big.synced && take(c.big, c.bigT)) c.bigOk = true;
        const to = live && (here || c.back === 1) ? 1 : 0;
        c.hi = to > c.hi ? Math.min(1, c.hi + dt * 8) : to < c.hi ? Math.max(0, c.hi - dt * 8) : c.hi;
      }
    };

    /* posters + words, front cards first, a few per frame so nothing stutters */
    const jobs = [];
    const load = () => {
      cards.forEach((c) => { const im = new Image(); im.decoding = "async"; im.src = c.it.poster; im.decode().then(() => { if (!dead && !(c.vid && c.img.w)) jobs.push(() => { if (!c.img.w) fill(c.img, im, im.naturalWidth, im.naturalHeight); }); }).catch(() => {}); });
      Promise.all(["800 extra-condensed", "700 condensed"].map((f) => document.fonts.load(`${f} 60px Anybody`, "Aa0"))).catch(() => {}).then(() => { if (!dead) cards.forEach((c) => jobs.push(() => print(c))); });
    };

    /* ---------- the words on the page ---------- */
    const swap = (box, html) => {
      const old = [...box.children].filter((x) => !x.classList.contains("out"));
      old.forEach((x) => { x.classList.add("out"); setTimeout(() => x.remove(), 260); });
      while (box.children.length > 2) box.firstElementChild.remove();
      box.insertAdjacentHTML("beforeend", html);
    };
    const show = (i) => {
      if (i === active) return; active = i; const m = o.items[i];
      frame.style.setProperty("--acc", m.color);
      swap($("[data-t]"), `<div style="--acc:${esc(m.color)}"><i></i><h3>${esc(m.name)}</h3></div>`); swap($("[data-m]"), `<p><b>${esc(m.title)}</b> · ${[m.kind, m.client, m.time, m.date].filter(Boolean).map(esc).join(" · ")}</p>`);
      $$("[data-go]").forEach((b) => b.classList.toggle("on", +b.dataset.go === i));
    };
    const ticks = $$(".ob-ticks [data-go] i"), bar = $(".ob-line i");
    const wave = () => { const q = mod(p, N); ticks.forEach((t, i) => { let d = Math.abs(i - q); d = Math.min(d, N - d); t.style.transform = `scaleY(${(0.4 + 0.6 * Math.exp(-((d / 0.62) ** 2))).toFixed(3)})`; }); bar.style.transform = `scaleX(${clamp(q > N - 0.5 ? 0 : q / (N - 1)).toFixed(4)})`; };
    /* a long name shrinks a little to stay on one line, and only wraps when it would get too small */
    const fitTitle = () => {
      const h = pan.querySelector("h3"); if (!h) return; h.style.cssText = "--i:1;white-space:nowrap;width:max-content";
      const k = pan.clientWidth / h.offsetWidth, px = parseFloat(getComputedStyle(h).fontSize); h.style.cssText = "--i:1" + (k < 1 && k > 0.62 ? `;font-size:${(px * k * 0.985).toFixed(2)}px;white-space:nowrap` : "");
    };
    const countUp = (b) => {
      const s = b.textContent, m = s.match(/\d+(\.\d+)?/); if (!m || calm || s.includes(":") || +m[0] < 3) return;
      const end = +m[0], dec = (m[1] || "").length - 1, t0 = performance.now() + 380, put = (x) => { b.textContent = s.replace(m[0], x.toFixed(Math.max(0, dec))); };
      put(0); const run = (t) => { if (dead || !b.isConnected) return; const e = OUT(clamp((t - t0) / 1100)); put(end * e); if (e < 1) requestAnimationFrame(run); else b.textContent = s; }; requestAnimationFrame(run);
    };

    /* ---------- moves ---------- */
    const goal = () => { const raw = scrolled + offset; if (open >= 0 || calm || now - lastScroll > 150) return Math.round(raw); const f = Math.floor(raw); return f + smooth(0.1, 0.9, raw - f); };
    const spinTo = (i) => { const base = Math.round(scrolled + offset); let d = mod(i - base, N); if (d > N / 2) d -= N; offset += base + d - (scrolled + offset); lastScroll = -1e9; };
    const fly = (c, to) => { c.k0 = c.k; c.k1 = to; c.t0 = now; };
    const pageTop = () => el.getBoundingClientRect().top + scrollY;
    let openY = 0, shut = 0;
    const openCard = (i) => {
      if (i === open) return;
      lastOpen = open;
      if (open >= 0) fly(cards[open], 0);
      else { const top = pageTop(), end = top + el.offsetHeight - pin.offsetHeight; if (scrollY < top - 2 || scrollY > end + 2) scrollTo({ top: clamp(scrollY, top + 1, end - 1), behavior: calm ? "auto" : "smooth" }); openY = clamp(scrollY, top + 1, end - 1); }
      open = i; spinTo(i); printOpen(cards[i]); fly(cards[i], 1); toggleIndex(false); tipOff();
      frame.dataset.state = "open"; pan.innerHTML = panel(o.items[i]); pan.inert = false; pan.classList.remove("in"); void pan.offsetWidth; pan.classList.add("in"); pan.scrollTop = 0;
      fitTitle(); pan.querySelectorAll("[data-count]").forEach(countUp); show(i); videos(); holdWheel();
    };
    const close = () => {
      if (open < 0) return; shut = performance.now() + 500; fly(cards[open], 0); open = -1; frame.dataset.state = "spin"; pan.inert = true; pan.classList.remove("in");
      if (pan.contains(document.activeElement) || document.activeElement === $(".ob-x")) document.activeElement.blur();
    };
    const step = (d) => { if (open >= 0) openCard(mod(open + d, N)); else spinTo(mod(Math.round(p) + d, N)); };
    const toggleIndex = (to = !frame.classList.contains("has-index")) => { frame.classList.toggle("has-index", to); idx.inert = !to; $("[data-ob=index]").setAttribute("aria-expanded", to); };
    const words = () => { const t = dayTo && lock > 0.5 ? "light" : "dark"; if (frame.dataset.theme !== t) frame.dataset.theme = t; };
    const setTheme = () => { dayTo = dayTo ? 0 : 1; words(); const b = $("[data-ob=theme]"); b.innerHTML = dayTo ? ICON.sun : ICON.moon; b.setAttribute("aria-label", dayTo ? "Dark mode" : "Light mode"); };
    const tipOff = () => { hover = -1; tip.classList.remove("on"); frame.style.cursor = ""; };

    /* ---------- mouse, touch, keys ---------- */
    const local = (e) => { const r = frame.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const isUI = (t) => t.closest("a,button,.ob-panel,.ob-index");
    const look = (x, y, ui) => {
      const h = ui || drag || touch ? -1 : pick(x, y); if (h === hover) return; hover = h;
      const good = h >= 0; frame.style.cursor = good ? "pointer" : "";
      if (good) { const m = o.items[h]; tip.style.setProperty("--c", m.color); tip.children[1].textContent = m.name; tip.children[2].textContent = open === h ? m.cta.verb : "View"; }
      tip.classList.toggle("on", good);
    };
    on(frame, "pointermove", (e) => {
      const [x, y] = local(e); ptX = x; ptY = y; if (!touch) { mx = clamp((x / V.W) * 2 - 1, -1, 1); my = clamp((y / V.H) * 2 - 1, -1, 1); }
      if (drag && e.pointerId === drag.id) {
        const dx = x - drag.x, dy = y - drag.y; drag.moved += Math.hypot(dx, dy); drag.x = x; drag.y = y;
        if (drag.moved > 5 && open < 0) {
          let d; const s = project([V.ax, V.ay, G.sun]);
          if (e.pointerType === "touch") d = -dx / (V.W * 0.42);
          else { const rx = x - s[0], ry = y - s[1], r = Math.max(Math.hypot(rx, ry), V.S * 0.2); d = (rx * dy - ry * dx) / (r * r) / G.da; }   // turn it like a wheel
          offset += d; const t = performance.now(); drag.v = mix(drag.v, d / Math.max(0.004, (t - drag.t) / 1000), 0.35); drag.t = t; lastScroll = now; frame.classList.add("dragging"); tipOff();
        }
      } else look(x, y, isUI(e.target));
    });
    on(frame, "pointerdown", (e) => { if (e.button || isUI(e.target)) return; const [x, y] = local(e); drag = { id: e.pointerId, x, y, x0: x, y0: y, moved: 0, v: 0, t: performance.now() }; if (e.pointerType === "mouse") try { frame.setPointerCapture(e.pointerId); } catch (_) {} });
    const release = (e, cancel) => {
      if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; frame.classList.remove("dragging");
      const [x, y] = local(e);
      if (cancel) { lastScroll = -1e9; return; }          // the browser took over: the finger is scrolling the page
      if (d.moved > 5) { if (open >= 0) { if (Math.abs(x - d.x0) > 50) step(x < d.x0 ? 1 : -1); return; } if (performance.now() - d.t < 90) { const far = e.pointerType === "touch" ? 0.9 : 2; offset += clamp(d.v * 0.16, -far, far); } lastScroll = -1e9; return; }
      if (frame.classList.contains("has-index")) return toggleIndex(false);
      const h = pick(x, y);
      if (open >= 0) { if (h === open) pan.querySelector("[data-cta]")?.click(); else close(); } else if (h >= 0) openCard(h);
    };
    on(window, "pointerup", (e) => release(e)); on(window, "pointercancel", (e) => release(e, true));
    on(frame, "pointerleave", () => { tipOff(); mx = my = 0; });
    on(el, "click", (e) => {
      if (performance.now() < shut && e.target.closest(".ob-top")) return e.preventDefault();   // the close button sat right here a moment ago
      const go = e.target.closest("[data-go]"), b = e.target.closest("[data-ob]");
      if (go) { const i = +go.dataset.go; if (open >= 0) openCard(i); else spinTo(i); toggleIndex(false); return; }
      if (b) ({ theme: setTheme, index: () => toggleIndex(), close, prev: () => step(-1), next: () => step(1) }[b.dataset.ob] || (() => {}))();
    });
    on(window, "keydown", (e) => {
      if (!near || document.querySelector(".lb.open, .menu.open") || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      const r = pin.getBoundingClientRect(); if (Math.abs(r.top) > innerHeight * 0.4) return;
      if (e.key === "Escape") { if (frame.classList.contains("has-index")) toggleIndex(false); else close(); }
      else if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Enter" && open < 0 && !document.activeElement?.closest("a,button")) openCard(mod(Math.round(p), N));
    }, { capture: true });
    /* scrolling turns the spiral; with a card open, scrolling closes it first */
    let pull = 0, hold = 0, pinned = false;
    const wheel = (e) => {
      if (open >= 0) { e.preventDefault(); pull += Math.abs(e.deltaY); if (pull > 60) { hold = performance.now() + 550; close(); } }
      else if (performance.now() < hold) e.preventDefault(); else frame.removeEventListener("wheel", wheel);
    };
    const holdWheel = () => { pull = 0; frame.addEventListener("wheel", wheel, { ...sig, passive: false }); };
    const onScroll = () => {
      const r = el.getBoundingClientRect(), q = pin.getBoundingClientRect(), span = r.height - q.height;
      /* full screen or not: the words and the light mode belong to the full screen, on the way in and out they melt into the page */
      const up = Math.max(0, q.top), low = Math.max(0, innerHeight - q.bottom);
      if (up !== edge[0] || low !== edge[1]) { edge = [up, low]; lock = 1 - smooth(0, 0.3, Math.max(up, low) / innerHeight); frame.style.setProperty("--lock", smooth(0.5, 1, lock).toFixed(3)); frame.classList.toggle("is-off", lock < 0.5); words(); }
      whole = r.top > -innerHeight * 0.7 || r.bottom < innerHeight * 1.7;
      const s = clamp(-r.top / Math.max(1, span)) * (N - 1);
      if (Math.abs(s - scrolled) > 1e-4) { if (open >= 0) { offset += scrolled - s; if (Math.abs(scrollY - openY) > innerHeight * 0.12) close(); } scrolled = s; lastScroll = now; }
      pinned = r.top < 2 && r.bottom > innerHeight - 2;
    };
    on(window, "scroll", onScroll, { passive: true });

    /* ---------- every frame ---------- */
    let slow = 0, cnt = 0;
    const tick = (dt) => {
      const g = goal(), w = calm ? 40 : drag ? 26 : 8.6;
      for (let i = 0, h = dt / 4; i < 4; i++) { v += (w * w * (g - p) - 2 * w * v) * h; p += v * h; }
      if (started && intro < 1) intro = Math.min(1, intro + dt / 1.7);
      if (started && glow < 1) glow = Math.min(1, glow + dt / 1.5);
      const P = p - (1 - OUT(intro)) * 3.4;
      cards.forEach((c) => {
        c.u = mod(c.i - P + 1.5, N) - 1.5;
        if (c.k !== c.k1) { const t = clamp((now - c.t0) / (calm ? 1 : c.k1 ? 1050 : 900)); c.k = t >= 1 ? c.k1 : mix(c.k0, c.k1, FLY(t)); }
        const far = open >= 0 && c.i !== open ? 1 : 0; c.gone += (far - c.gone) * (1 - Math.exp(-dt * (far ? 7 : 5))); if (c.gone < 0.002) c.gone = 0;   // everyone but the opened card steps back
        c.hov += ((c.i === hover && open < 0 ? 1 : 0) - c.hov) * (1 - Math.exp(-dt * 12));
      });
      dim += ((open >= 0 ? 1 : 0) - dim) * (1 - Math.exp(-dt * (open >= 0 ? 7 : 5))); if (dim < 0.002) dim = 0;
      day = dayTo > day ? Math.min(dayTo, day + dt / 0.4) : Math.max(dayTo, day - dt / 0.4); lit = day * lock;
      const e = 1 - Math.exp(-dt * 5); cx += (mx - cx) * e; cy += (my - cy) * e;
      const i = mod(Math.round(p), N); if (open < 0 && i !== active) show(i);
      const to = cards[active < 0 ? 0 : active].rgb, f = 1 - Math.exp(-dt * 6); tint = tint.map((x, j) => x + (to[j] - x) * f);
      tipX += (ptX - tipX) * (1 - Math.exp(-dt * 16)); tipY += (ptY - tipY) * (1 - Math.exp(-dt * 16)); if (hover < 0 && !tip.classList.contains("on")) { tipX = ptX; tipY = ptY; }
      tip.style.transform = `translate(${tipX.toFixed(1)}px,${tipY.toFixed(1)}px)`;
      if (!drag && !touch && Math.abs(v) > 0.02 && tip.classList.contains("on")) look(ptX, ptY);
      wave();
      if (jobs.length) jobs.shift()();
      if (++cnt % 8 === 0) videos();
      frames(dt); draw(now / 1000);
    };
    const loop = (t) => {
      raf = 0; if (dead || !near || document.hidden || api.test.hold) return;
      const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t; now = t;
      /* weak machine: draw fewer pixels instead of dropping frames */
      if (dt > 0.024) slow++; else slow = Math.max(0, slow - 0.5);
      if (slow > 45 && quality > 0.6) { quality *= 0.82; slow = 0; size(); }
      tick(dt); raf = requestAnimationFrame(loop);
    };
    const wake = () => { if (!raf && near && !dead && !document.hidden) { last = 0; raf = requestAnimationFrame(loop); } };

    fit(); onScroll(); show(0);
    let loaded = false;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      near = e.isIntersecting;
      if (near && !loaded) { loaded = true; load(); }
      if (near) wake(); else { cards.forEach((c) => c.vid?.pause()); if (open >= 0) close(); }
    }), { rootMargin: "60% 0px" });
    io.observe(el);
    const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { started = true; seen.disconnect(); } }), { threshold: 0.3 });
    seen.observe(pin);
    const ro = new ResizeObserver(() => {
      /* a new width moves everything above: stay on the same card */
      const keep = pinned && Math.abs(frame.clientWidth - V.W) > 2 ? scrolled / (N - 1) : -1;
      fit();
      if (keep >= 0) { scrollTo({ top: pageTop() + keep * (el.offsetHeight - pin.offsetHeight), behavior: "instant" }); openY = scrollY; }
      onScroll(); if (near && now) draw(now / 1000);
    }); ro.observe(frame);
    on(document, "visibilitychange", () => { if (document.hidden) cards.forEach((c) => { c.vid?.pause(); c.big?.pause(); }); else { cards[open]?.big?.play().catch(() => {}); wake(); } });
    on(cv, "webglcontextlost", (e) => { e.preventDefault(); });
    on(cv, "webglcontextrestored", () => { setup(); cards.forEach((c) => { c.bigOk = false; c.hi = 0; drop(c.big); c.big = null; }); load(); if (open >= 0) document.fonts.ready.then(() => open >= 0 && printOpen(cards[open])); });

    const api = {
      destroy() { dead = true; ac.abort(); io.disconnect(); seen.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); cards.forEach((c) => { drop(c.vid); drop(c.big); }); gl.getExtension("WEBGL_lose_context")?.loseContext(); },
      /* for tests: freeze the spiral at a position and draw one frame */
      test: { hold: false, cards, V, G, project, outline, open: openCard, close, step, spinTo, theme: setTheme, state: () => ({ p, v, open, active, hover, dim, day, lit, lock, glow, intro, quality, near, started, jobs: jobs.length }), run(ms, n = 1) { near = started = true; if (!loaded) { loaded = true; load(); } for (let i = 0; i < n; i++) { now += ms; tick(ms / 1000); } }, set(q) { started = true; intro = glow = 1; offset = q - scrolled; p = q; v = 0; lastScroll = -1e9; } },
    };
    el._orbit = api;
    return api;
  };

  window.Orbit = { mount };
})();
