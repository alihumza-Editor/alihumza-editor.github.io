/* Renders every page from js/content.js and runs the animations. */
(() => {
  const S = window.SITE;
  /* window.SPA (set by the single-file build) turns the four pages into hash routes: #work, #p-slug, #contact */
  const SPA = !!window.SPA;
  let page = document.body.dataset.page, arg = "", anchor = "";
  const app = document.getElementById("app");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const href = (u) => (u ? esc(u) : "#");
  const ext = (u) => (u ? ' target="_blank" rel="noopener"' : "");
  const U = {
    home: SPA ? "#home" : "index.html",
    work: SPA ? "#work" : "work.html",
    contact: SPA ? "#contact" : "contact.html",
    proj: (slug) => (SPA ? "#p-" + esc(slug) : "project.html?p=" + esc(slug)),
    filter: (k) => (SPA ? "#work-" + k : "work.html#" + k),
    menu: (h) => (SPA ? { "index.html": "#home", "work.html": "#work", "index.html#about": "#about", "contact.html": "#contact" }[h] || h : h),
  };

  const icon = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>',
    up: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10 10 2M4 2h6v6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="#2bd46b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg>',
    globe: '<svg viewBox="0 0 32 24" fill="none" stroke="#fff" stroke-width="1.500"><ellipse cx="16" cy="12" rx="14" ry="10"/><ellipse cx="16" cy="12" rx="6" ry="10"/><path d="M2 12h28M4.500 6.500h23M4.500 17.500h23M16 2v20"/></svg>',
    badge: '<svg viewBox="0 0 24 24"><path fill="#1d9bf0" d="m12 1.500 2.600 2.100 3.300-.300.900 3.200 2.900 1.700-1.300 3.100 1.300 3.100-2.900 1.700-.900 3.200-3.300-.300L12 21.100l-2.600-2.100-3.300.300-.900-3.200-2.900-1.700 1.300-3.100-1.300-3.100 2.900-1.700.900-3.200 3.300.300z"/><path d="m8 11.600 2.700 2.700L16 9" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    slack: '<svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linecap="round"><path d="M4.500 1.500 3.500 10.500M8.500 1.500l-1 9M1.500 4.200h9.500M1 7.800h9.500"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.600 10.800a15.100 15.100 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.250 11.400 11.400 0 0 0 3.600.570 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.200 2.460.570 3.600a1 1 0 0 1-.250 1z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.300-.200-3 .800.800-2.900-.200-.300A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.200-.100-1.500-.700-1.700-.800s-.400-.100-.600.100l-.800 1c-.100.200-.300.200-.500.100a6.700 6.700 0 0 1-3.300-2.900c-.200-.400.200-.400.700-1.300.100-.200 0-.300 0-.400l-.800-1.900c-.200-.500-.400-.400-.600-.400h-.500a1 1 0 0 0-.700.300 3 3 0 0 0-.900 2.200 5.200 5.200 0 0 0 1.100 2.700 11.800 11.800 0 0 0 4.500 4c1.700.700 2.300.800 3.200.700a2.700 2.700 0 0 0 1.800-1.300 2.200 2.200 0 0 0 .200-1.300c-.100-.100-.200-.200-.400-.300z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  };

  /* coloured product icons for the Toolkit grid (each draws its own tile) */
  const toolIcons = {
    claude: `<svg viewBox="-12 -12 24 24"><g stroke="#d97757" stroke-width="2.400" stroke-linecap="round">${[[0, 10], [33, 8.500], [68, 10], [104, 8], [140, 10], [176, 8.500], [212, 10], [248, 8], [288, 9.500], [324, 8.500]].map(([a, l]) => `<line x1="0" y1="-2.200" x2="0" y2="-${l}" transform="rotate(${a})"/>`).join("")}</g></svg>`,
    remotion: '<svg viewBox="0 0 24 24"><path d="M7.500 4.200c-1.300-.800-3 .200-3 1.700v12.200c0 1.500 1.700 2.500 3 1.700l10.200-6.100a2 2 0 0 0 0-3.400z" fill="#0b84f3"/><path d="M8.500 8.300v7.400l6.100-3.700z" fill="#fff" opacity=".9"/></svg>',
    ae: '<b style="color:#9999ff">Ae</b>',
    pr: '<b style="color:#9999ff">Pr</b>',
    ai: '<b style="color:#ff9a00">Ai</b>',
    ps: '<b style="color:#31a8ff">Ps</b>',
    higgsfield: '<b style="color:#d4ff3a">H</b>',
    figma: '<svg viewBox="0 0 38 57"><path d="M19 28.500a9.500 9.500 0 1 1 19 0 9.500 9.500 0 0 1-19 0z" fill="#1abcfe"/><path d="M0 47.500A9.500 9.500 0 0 1 9.500 38H19v9.500a9.500 9.500 0 1 1-19 0z" fill="#0acf83"/><path d="M19 0v19h9.500a9.500 9.500 0 1 0 0-19H19z" fill="#ff7262"/><path d="M0 9.500A9.500 9.500 0 0 0 9.500 19H19V0H9.500A9.500 9.500 0 0 0 0 9.500z" fill="#f24e1e"/><path d="M0 28.500A9.500 9.500 0 0 0 9.500 38H19V19H9.500A9.500 9.500 0 0 0 0 28.500z" fill="#a259ff"/></svg>',
    midjourney: '<svg viewBox="0 0 24 24"><path d="M12.500 2c.400 3.800 2.900 9.800 6.600 13.700l-6.600.6z" fill="#fff"/><path d="M11.400 5.500c-1.600 3.400-4.400 7.400-7.100 10.400l7.100-.2z" fill="#fff"/><path d="M2.500 17.600h19l-2.200 3.200H5.100z" fill="#fff"/></svg>',
    envato: '<svg viewBox="0 0 24 24"><path d="M17.800 2.600c1.600 5.200-1 12.600-7.400 16.200-2.400 1.300-4.600 1.400-5.800.4C3.300 18 3 15.600 4.300 13.200 7.500 7.200 14 3.300 17.800 2.600z" fill="#82b541"/><path d="M5 20.800c.9-1.400 2-2.300 3.200-2.700" stroke="#82b541" stroke-width="1.600" fill="none" stroke-linecap="round"/></svg>',
  };
  const toolTile = { ae: "#00005b", pr: "#00005b", ai: "#330000", ps: "#001e36", higgsfield: "#0f0f0f", claude: "#f3efe6", remotion: "#e9f3ff", figma: "#1e1e1e", midjourney: "#111", envato: "#1c1c1c" };

  /* ---------- shared pieces ---------- */
  const nav = (inner) => `
    <header class="nav">
      <div class="nav-l"><span class="dim">Local/</span><span ${inner ? "data-date" : "data-clock"}></span></div>
      ${inner
        ? '<button class="close" data-menu-close aria-label="Close menu">&times;</button>'
        : '<button class="dots" data-menu-open aria-label="Open menu"><i></i><i></i><i></i><i></i></button>'}
      <div class="nav-r">
        ${S.links.tel ? `<a class="nav-call" href="tel:${esc(S.links.tel)}" aria-label="Call ${esc(S.links.phone)}">${icon.phone}<span>${esc(S.links.phone)}</span></a>` : ""}
        ${S.links.resume ? `<a class="pill nav-cv" href="${esc(S.links.resume)}" target="_blank" rel="noopener">Resume</a>` : ""}
        <a class="pill solid nav-contact" href="${U.contact}">Contact now</a>
      </div>
    </header>`;

  /* phone, WhatsApp, email and resume as one row of buttons (About, CTA) */
  const reach = (cls = "") => `
      <div class="reach ${cls}">
        ${S.links.tel ? `<a class="reach-btn" href="tel:${esc(S.links.tel)}">${icon.phone}<span>${esc(S.links.phone)}</span></a>` : ""}
        ${S.links.whatsapp ? `<a class="reach-btn" href="${esc(S.links.whatsapp)}" target="_blank" rel="noopener">${icon.wa}<span>WhatsApp</span></a>` : ""}
        ${S.links.resume ? `<a class="reach-btn solid" href="${esc(S.links.resume)}" target="_blank" rel="noopener">${icon.doc}<span>Resume</span></a>` : ""}
      </div>`;

  const menu = () => `
    <div class="menu" id="menu" aria-hidden="true">
      ${nav(true)}
      <nav class="menu-links">${S.menu.map((m) => `<a href="${esc(U.menu(m.href))}">${esc(m.label)}</a>`).join("")}</nav>
    </div>`;

  const media = (m) =>
    m.tile
      ? `<div class="type-tile">${m.tile.map((t, i) => `<span class="${i % 2 ? "out" : ""}">${esc(t)}</span>`).join("")}</div>`
      : m.video
      ? `<video src="${esc(m.video)}" poster="${esc(m.poster || "")}" muted loop playsinline preload="none" aria-label="${esc(m.alt || "")}"></video>`
      : `<img src="${esc(m.image)}" alt="${esc(m.alt || "")}" loading="lazy">`;

  const labelRow = (l) => `<div class="label-row fx"><span>${esc(l[0])}</span><span>//${esc(l[1])}</span><span class="dim">${esc(l[2])}</span></div>`;

  /* where a click on a video goes: YouTube opens in a new tab, a local file plays in the page */
  const isFile = (u) => /\.(mp4|webm|mov)$/i.test(u || "");
  const watchLabel = (u) => (isFile(u) ? "Live preview" : /\/shorts\//.test(u) ? "Watch on YouTube" : "Watch full video");
  const opens = (u, title) =>
    isFile(u)
      ? ` href="${esc(u)}" data-play="${esc(u)}" data-title="${esc(title)}"`
      : ` href="${esc(u)}" target="_blank" rel="noopener"`;
  const tag = (text) => `<span class="clip-tag label">${esc(text)} ${icon.up}</span>`;
  const shapeOf = (p) => p.shape || (/sq-/.test(p.card.video || p.card.image || "") ? "sq" : /logo-(film|showcase)/.test(p.card.video || "") ? "tall" : "");

  /* project card: the video opens the full video, the caption opens the project page */
  const card = (p, i, total, cls = "") => {
    const proj = U.proj(p.slug);
    const m = media({ ...p.card, alt: p.title });
    const dots = total <= 8 ? Array.from({ length: total }, (_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("") : `<b>${String(i + 1).padStart(2, "0")}</b><span class="dim">/${total}</span>`;
    return `
    <article class="card fx ${cls} ${shapeOf(p)}" data-type="${esc(p.type || "")}">
      ${p.link
        ? `<a class="card-media"${opens(p.link, p.title)} data-cursor>${m}${tag(watchLabel(p.link))}</a>`
        : `<a class="card-media" href="${proj}" data-cursor>${m}${tag("View project")}</a>`}
      <a class="card-cap" href="${proj}">
        <div class="pager label">${dots}</div>
        <div><h3>${esc(p.title)}</h3><p class="label dim">${esc(p.category)}</p></div>
        <span class="arrow">${icon.arrow}</span>
      </a>
    </article>`;
  };

  /* cards for the long-form spiral (js/orbit.js): words from content.js longform, facts from the project itself */
  const orbitItems = () => S.longform.items.map((m) => {
    const p = S.projects.find((x) => x.slug === m.p), f = "assets/orbit/" + m.clip, kind = p.category.split("|").pop().trim();
    return {
      ...m, title: p.title, year: p.year, date: p.date, client: p.client, time: p.format.split("·").pop().trim(),
      kind: kind[0] + kind.slice(1).toLowerCase(), src: f + ".mp4", small: f + "-s.mp4", poster: f + ".webp",
      rows: [["Role", "Edit, motion graphics"], ["Client", p.client]],
      more: p.link ? U.proj(p.slug) : "",
      cta: p.link
        ? { label: isFile(p.link) ? "Watch with sound" : "Watch full video", verb: "Watch", attrs: opens(p.link, p.title) }
        : { label: "Open project", verb: "Open", attrs: ` href="${U.proj(p.slug)}"` },
    };
  });

  const lightbox = () => `
    <div class="lb" id="lb" aria-hidden="true">
      <button class="close lb-x" data-lb-close aria-label="Close video">&times;</button>
      <video controls playsinline preload="none"></video>
      <div class="lb-bar label"><span data-lb-title></span>${SPA ? "" : `<a class="dim" data-lb-open target="_blank" rel="noopener">Open in new tab ${icon.up}</a>`}</div>
    </div>`;

  const giant = () => `<div class="giant" data-fit><span>${esc(S.name.big)}</span></div>`;

  const cta = () => `
    <section class="cta">
      <h2 class="h-xl fx">${S.cta.title.map(esc).join("<br>")}</h2>
      <a class="pill solid fx" href="${U.contact}">Contact now</a>
      <div class="cta-row">
        <div class="label fx">Based in ${esc(S.location.city)},<br><span class="dim">${esc(S.location.country)}</span></div>
        <div class="cta-media fx ${S.cta.media.cut ? "poster" : ""}" style="--c:${esc(S.cta.media.color || "#111")}">${S.cta.media.cut ? `<img src="${esc(S.cta.media.cut)}" alt="${esc(S.cta.media.alt || "")}" loading="lazy">` : media(S.cta.media)}</div>
        <div class="label fx">${S.footerRoles.map(esc).join("<br>")}</div>
      </div>
      ${S.cta.line ? `<p class="body fx cta-line">${esc(S.cta.line)}</p>` : ""}
      <div class="fx">${reach("center")}</div>
      <div class="cta-links fx">
        <a class="link-up" href="mailto:${esc(S.links.email)}">${esc(S.links.email)} ${icon.up}</a>
        ${S.links.instagram ? `<a class="link-up" href="${esc(S.links.instagram)}" target="_blank" rel="noopener">Instagram ${icon.up}</a>` : ""}
      </div>
    </section>`;

  const foot = () => `
    <footer class="foot">
      ${giant()}
      <div class="foot-row">
        <a href="${S.links.instagram ? esc(S.links.instagram) : U.contact}"${ext(S.links.instagram)}>${esc(S.handle)}</a>
        <span class="foot-mid">
          ${S.links.tel ? `<a href="tel:${esc(S.links.tel)}">${esc(S.links.phone)}</a>` : ""}
          ${S.links.resume ? `<a href="${esc(S.links.resume)}" target="_blank" rel="noopener">Resume ${icon.up}</a>` : ""}
        </span>
        <a href="#top">Back to top</a>
      </div>
    </footer>`;

  const rows = (items, right) =>
    items
      .map(
        (r) => `
      <div class="row fx">
        <h3 class="h-sm">${esc(r.company || r.name)}</h3>
        <div class="row-meta label"><span>${esc(r.role)}</span><span class="dim">${esc(r[right])}</span></div>
        <p class="body">${esc(r.text)}</p>
      </div>`
      )
      .join("");

  const slackText = (t) => esc(t)
    .replace(/\{me\}/g, `<mark>@${esc(S.slack.me || S.name.full)}</mark>`)
    .replace(/\{@([^}]+)\}/g, (_, n) => `<mark>@${n}</mark>`);
  const slackWho = (name, channel) => {
    const initials = name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
    const where = String(channel || "").startsWith("dm:") ? esc(channel.slice(3)) : `${icon.slack} ${esc(channel)}`;
    const photo = (S.slack.photos || {})[name];
    return `${photo ? `<img class="avatar" src="${esc(photo)}" alt="${esc(name)}" loading="lazy">` : `<span class="avatar">${esc(initials)}</span>`}<div><div class="label">${esc(name)}</div><div class="label dim">${where}</div></div>`;
  };
  const slackCard = (c) => `
      <article class="slack-card ${c.thread ? "thread" : ""} ${c.big ? "big" : ""}">
        <header class="label"><span>${esc(c.topic)}</span><span class="dim">${esc(c.date)}</span></header>
        ${c.thread
          ? `<div class="label thread-tag">${icon.slack} ${esc(c.channel)} · Thread</div>
             <ul class="replies">${c.replies.map((r) => `<li>${slackWho(r.name, "").replace(/<div class="label dim">.*?<\/div>/, "")}<p>${slackText(r.text)}</p></li>`).join("")}</ul>`
          : `<p>${slackText(c.text)}</p><footer>${slackWho(c.name, c.channel)}</footer>`}
      </article>`;

  /* ---------- pages ---------- */
  const home = () => {
    const bySlug = (s) => S.projects.find((p) => p.slug === s);
    const P = ((S.portfolio.home || []).map(bySlug).filter(Boolean).length ? S.portfolio.home.map(bySlug).filter(Boolean) : S.projects).slice(0, 5);
    const layout = P.length === 3 ? ["", "", "full"] : ["full-tablet", "full-tablet", "", "", "full"];
    const year = new Date().getFullYear();
    /* reference layout: thread and milestone cards fill a whole column, short messages stack two per column */
    const wallCols = [];
    let pend = null;
    S.slack.items.forEach((c) => {
      if (c.thread || c.big) wallCols.push([c]);
      else if (pend) { pend.push(c); pend = null; }
      else { pend = [c]; wallCols.push(pend); }
    });
    const colHtml = (col) => `<div class="wcol ${col.length === 1 ? "tall" : ""}">${col.map(slackCard).join("")}</div>`;
    const wallTrack = () => `<div class="track">${[...wallCols, ...wallCols].map(colHtml).join("")}</div>`;
    const clip = (m) =>
      m.link
        ? `<a class="clip ${m.wide ? "wide" : ""}" href="${esc(m.link)}"${/^https?:/.test(m.link) ? ' target="_blank" rel="noopener"' : ""} data-cursor>${media(m)}<span class="clip-tag label">${esc(m.tag || "Watch")} ${icon.up}</span></a>`
        : `<div class="clip ${m.wide ? "wide" : ""}">${media(m)}</div>`;
    const ph = S.about.photos || [];
    const handles = ["tl", "tc", "tr", "ml", "mr", "bl", "bc", "br"].map((h) => `<i class="hd ${h}"></i>`).join("");
    const comp = `
          <div class="comp" data-comp>
            <div class="comp-stage">
              ${ph.map((p, i) => `
              <figure class="layer ${p.cut ? "cut" : "duo"}" data-layer="${i}" style="--pos:${esc(p.pos || "50% 35%")};--c:${esc(p.color || "#c6ff3a")};--n:${(p.word || S.name.big).length}">
                <div class="poster-bg">
                  ${p.cut ? "" : `<img src="${esc(p.src)}" alt="${esc(S.name.full)}, ${esc(p.name)}" loading="lazy">`}
                  <div class="poster-meta label"><span>Poster 0${i + 1}</span><span>${esc(S.location.city)} &copy;${year}</span></div>
                  <div class="poster-word" aria-hidden="true">${Array(3).fill(`<i>${esc(p.word || S.name.big)}</i>`).join("")}</div>
                </div>
                ${p.cut ? `<div class="poster-fig"><img src="${esc(p.cut)}" alt="${esc(S.name.full)}, ${esc(p.name)}" loading="lazy"></div>` : ""}
                <figcaption class="label"><span>L0${i + 1} // ${esc(p.name)}</span><span class="grade"></span></figcaption>
              </figure>`).join("")}
              <div class="comp-ui" aria-hidden="true">${handles}<i class="anchor"></i></div>
            </div>
            <div class="tl" aria-hidden="true">
              <div class="tl-head label"><span data-tc>00:00:00:00</span><span class="dim">Comp 01 // ${esc(S.name.big)}</span><span class="dim">24 fps</span></div>
              <div class="tl-body">
                ${ph.map((p, i) => `
                <div class="tl-row" data-row="${i}" style="--c:${esc(p.color || "#fff")}">
                  <span class="label">0${i + 1} ${esc(p.name)}</span>
                  <div class="tl-lane"><i class="tl-clip" style="left:${(i * 100) / ph.length}%;width:${100 / ph.length}%"><b></b><b></b></i></div>
                </div>`).join("")}
                <div class="tl-over"><i class="tl-play" data-play></i></div>
              </div>
            </div>
          </div>`;
    const brandCard = (b) => `<div class="brand${b.logo ? " has-logo" : ""}${b.wide ? " wide" : ""}" style="--bc:${esc(b.color || "#222")}">${b.logo ? `<span class="lg"><img class="lg-w" src="${esc(b.logo)}" alt="${esc(b.name)}" loading="lazy" draggable="false"><img class="lg-c" src="${esc(b.logo.replace("assets/logos/", "assets/logos/c/"))}" alt="" aria-hidden="true" loading="lazy" draggable="false"></span>` : `<b>${esc(b.name)}</b>`}<span class="label">${esc(b.name)}</span></div>`;
    const brandList = S.brands.map((b) => (typeof b === "string" ? { name: b } : b));
    return `
      <section class="hero">
        <div class="hero-grid"><canvas></canvas></div>
        <div class="hero-copy"><h1>${S.heroLines.map((l) => `<span><b>${esc(l)}</b></span>`).join("")}</h1></div>
        <p class="hero-tag">${esc(S.tagline)}</p>
      </section>

      <section class="name-block">
        ${giant()}
        <div class="facts label">
          <div class="fx">${icon.pin}${esc(S.location.city)},<br><span class="dim">${esc(S.location.country)}</span></div>
          <div class="fx">${icon.globe}${esc(S.availability[0])}<br><span class="dim">${esc(S.availability[1])}</span></div>
          <div class="fx">${icon.badge}${esc(S.roles[0])}<br><span class="dim">${esc(S.roles[1])}</span></div>
        </div>
        ${S.heroPhoto ? `<div class="hero-media hero-photo" data-parallax><img src="${esc(S.heroPhoto)}" alt="${esc(S.name.full)}" loading="eager"></div>` : ""}
      </section>

      <section class="section clients">
        ${labelRow(S.intro.label)}
        <div class="ticker"><div class="track">${[...brandList, ...brandList].map(brandCard).join("")}</div></div>
      </section>

      <section class="section" id="portfolio">
        ${labelRow(S.portfolio.label)}
        <div class="folio-head">
          <h2 class="h-xl fx">${S.portfolio.title.map(esc).join("<br>")}</h2>
          <p class="fx">${esc(S.portfolio.sub)}</p>
        </div>
        <div class="cards">${P.map((p, i) => card(p, i, P.length, layout[i])).join("")}</div>
        <div class="sec-more fx"><a class="link-up" href="${U.work}">All work ${icon.up}</a></div>
      </section>

      ${S.longform && S.longform.items.length ? `<section class="section" id="longform">
        ${labelRow(S.longform.label)}
        <div class="folio-head">
          <h2 class="h-xl fx">${S.longform.title.map(esc).join("<br>")}</h2>
          <p class="fx">${esc(S.longform.sub)}</p>
        </div>
        <div class="orbit" data-orbit></div>
        <div class="sec-more fx"><a class="link-up" href="${U.filter("long")}">All long-form ${icon.up}</a></div>
      </section>` : ""}

      <section class="section" id="shorts">
        ${labelRow(S.shorts.label)}
        <div class="folio-head">
          <h2 class="h-xl fx">${S.shorts.title.map(esc).join("<br>")}</h2>
          <p class="fx">${esc(S.shorts.sub)}</p>
        </div>
        <div class="strips fx" data-strips>
          ${S.shorts.items.map((m, i) => `
          <a class="strip ${i === 0 ? "open" : ""}"${opens(m.link, m.title)} data-cursor>
            <video src="${esc(m.video)}" poster="${esc(m.poster)}" muted loop playsinline preload="none" aria-label="${esc(m.title)}"></video>
            <span class="strip-n label">${String(i + 1).padStart(2, "0")}</span>
            <span class="strip-side">${esc(m.side || m.title)}</span>
            <div class="strip-cap"><h3>${esc(m.title)}</h3>${tag(isFile(m.link) ? "Play Short" : "Watch on YouTube")}</div>
          </a>`).join("")}
        </div>
        <div class="sec-more fx"><a class="link-up" href="${U.filter("ring")}">Spin them in 3D ${icon.up}</a><a class="link-up" href="${U.filter("short")}">All Shorts ${icon.up}</a></div>
      </section>

      ${S.brandReels && S.brandReels.brands.length ? `<section class="section" id="brands">
        ${labelRow(S.brandReels.label)}
        <div class="folio-head">
          <h2 class="h-xl fx">${S.brandReels.title.map(esc).join("<br>")}</h2>
          <p class="fx">${esc(S.brandReels.sub)}</p>
        </div>
        <div class="brand-rows">
          ${S.brandReels.brands.map((b) => ({ ...b, reels: b.reels.filter((r) => !r.more) })).filter((b) => b.reels.length).map((b, i) => `
          <div class="brand-row fx">
            <div class="brand-meta">
              <span class="label dim">${String(i + 1).padStart(2, "0")}</span>
              <h3>${esc(b.name)}</h3>
              <span class="label dim">${esc(b.note || "")} · ${b.reels.length} ${b.reels.every((r) => r.shape === "wide") ? (b.reels.length === 1 ? "film" : "films") : b.reels.length === 1 ? "video" : "videos"}</span>
              <span class="deck-hint label">Hover to fan out the deck</span>
            </div>
            <div class="brand-reels${b.reels.length > 6 && b.reels.every((r) => !r.shape) ? " many" : ""}">
              ${b.reels.map((m) => `
              <a class="breel${m.shape ? " " + m.shape : ""}"${opens(m.full || m.video, b.name + " — " + m.title)} data-cursor>
                ${media({ ...m, alt: m.title })}
                <div class="breel-cap"><span>${esc(m.title)}</span>${tag("Play")}</div>
              </a>`).join("")}
            </div>
          </div>`).join("")}
        </div>
      </section>` : ""}

      <section class="section" id="logos">
        ${labelRow(S.logos.label)}
        <div class="folio-head">
          <h2 class="h-xl fx">${S.logos.title.map(esc).join("<br>")}</h2>
          <p class="fx">${esc(S.logos.sub)}</p>
        </div>
        <div class="logo-wall">
          ${(() => { const n = { wide: 0, tall: 0 }; return S.logos.items.map((m) => {
            const area = (m.shape === "tall" ? "t" : "w") + ++n[m.shape === "tall" ? "tall" : "wide"];
            return `
          <a class="tile fx ${m.shape === "tall" ? "tall" : "wide"}${m.banner ? " banner" : ""}" style="grid-area:${area}"${opens(m.full || m.video, m.title)} data-cursor>
            ${media({ ...m, alt: m.title })}
            <div class="tile-cap label"><span>${esc(m.title)}</span><span>${esc(m.note || "")}</span></div>
            ${tag("Play")}
          </a>`; }).join(""); })()}
        </div>
        <div class="sec-more fx"><a class="link-up" href="${U.filter("logo")}">All logo animation ${icon.up}</a></div>
      </section>

      <section class="section about" id="about">
        ${labelRow(S.about.label)}
        <div class="about-stack">
          <div class="about-title"><h2 class="h-lg">${esc(S.about.title[0])}</h2><h2 class="h-xl">${esc(S.about.title[1])}</h2></div>
          ${ph.length ? comp.trim() : ""}
        </div>
        <div class="about-text">
          <h3 class="h-sm fx">${S.about.heading.map(esc).join("<br>")}</h3>
          ${S.about.reel ? `<div class="about-reel fx" data-about-reel><video src="${esc(S.about.reel.src)}" poster="${esc(S.about.reel.poster)}" muted loop playsinline autoplay preload="metadata"></video><button class="about-sound label" type="button" data-sound>Sound on</button></div>` : ""}
          ${S.about.paragraphs.map((p) => `<p class="body fx">${esc(p)}</p>`).join("")}
          <div class="fx">${reach()}</div>
        </div>
      </section>

      <section class="section" id="experience">
        ${labelRow(S.experience.label)}
        <div class="stats">${S.stats.items.map((s) => `<div class="stat fx"><b data-count="${s.value}" data-suffix="${esc(s.suffix)}">0${esc(s.suffix)}</b><div class="label dim">${esc(s.label)}</div></div>`).join("")}</div>
        <div class="split"><h2 class="h-md fx">${esc(S.experience.title)}</h2><div class="rows">${rows(S.experience.items, "years")}</div></div>
        <div class="split toolkit"><h2 class="h-md fx">${esc(S.tools.title)}</h2>
          <div class="tools-grid">${S.tools.items.map((t, i) => `
            <div class="tool fx" style="--i:${i}">
              <span class="tool-ic" style="--tb:${esc(toolTile[t.icon] || "#1c1c1c")}">${toolIcons[t.icon] || `<b>${esc(t.name[0])}</b>`}</span>
              <span class="tool-t"><b>${esc(t.name)}</b><small class="label dim">${esc(t.role)}</small></span>
            </div>`).join("")}
          </div>
        </div>
      </section>

      ${S.slack.items.length ? `<section class="section">
        ${labelRow(S.slack.label)}
        <h2 class="h-md fx" style="padding-top:40px">${esc(S.slack.title)}</h2>
        <div class="wall">${wallTrack()}</div>
      </section>` : ""}

      ${cta()}${foot()}
      <aside class="rail" aria-hidden="true"><div class="rail-bar"><i class="rail-fill"></i></div><div class="rail-tag label"><b data-rail-n>01</b><span data-rail-name></span></div></aside>
      <i class="rail-line" aria-hidden="true"></i>`;
  };

  /* every 9:16 piece on the site, for the 3D ring */
  const ringItems = () => [
    ...S.shorts.items.map((m) => ({ video: m.video, poster: m.poster, title: m.title, link: m.link })),
    ...((S.brandReels && S.brandReels.brands) || []).flatMap((b) => b.reels.filter((r) => !r.shape).map((r) => ({ video: r.video, poster: r.poster, title: `${b.name} — ${r.title}`, link: r.full || r.video }))),
  ];

  const work = () => {
    const n = (k) => S.projects.filter((p) => p.type === k).length;
    const chip = (k, label, count, on) => `<button class="chip ${on ? "on" : ""}" data-f="${esc(k)}">${esc(label)}<sup>${count}</sup></button>`;
    const R = ringItems();
    const pv = (p) => p.card.poster || p.card.image || "";
    return `
      <section class="section">
        <div class="work-head">
          <h1 class="h-xl fx">All<br>work</h1>
          <div class="work-bar fx">
            <div class="chips" data-filter>${chip("all", "All", S.projects.length, true)}${(S.types || []).filter((t) => n(t.key)).map((t) => chip(t.key, t.label, n(t.key))).join("")}</div>
            <div class="views" data-views>${[["grid", "Grid"], ["list", "List"], ["ring", "3D Ring"]].map(([k, l], i) => `<button class="view ${i ? "" : "on"}" data-v="${k}">${l}</button>`).join("")}<i class="view-pill"></i></div>
          </div>
        </div>
        <div class="wviews" data-view="grid">
          <div class="cards" data-cards>${S.projects.map((p, i) => card(p, i, S.projects.length)).join("")}</div>
          <div class="wlist" data-wlist>
            ${S.projects.map((p, i) => `
            <a class="wrow" href="${U.proj(p.slug)}" data-type="${esc(p.type || "")}" data-i="${i}" data-cursor>
              <span class="wrow-n label">${String(i + 1).padStart(2, "0")}</span>
              <h3 class="wrow-t"><span>${esc(p.title)}</span></h3>
              <span class="wrow-c label">${esc(p.category)}</span>
              <span class="wrow-y label">${esc(p.year || "")}</span>
              <span class="wrow-thumb"><img src="${esc(pv(p))}" alt="" loading="lazy"></span>
            </a>`).join("")}
          </div>
          <div class="ring-wrap" data-ring>
            <div class="ring-stage">
              <div class="ring-modes">${["Ring", "Tilt", "Grid"].map((m, i) => `<button class="${i ? "" : "on"}" data-m="${m.toLowerCase()}">${m}</button>`).join("")}</div>
              <div class="ring-scene"><div class="ring">
                ${R.map((m) => `
                <a class="rcard"${opens(m.link, m.title)} data-cursor>
                  <img src="${esc(m.poster)}" alt="${esc(m.title)}" loading="lazy" draggable="false">
                  <video data-src="${esc(m.video)}" muted loop playsinline preload="none"></video>
                  <span class="rcard-t label">${esc(m.title)}</span>
                </a>`).join("")}
              </div></div>
              <div class="ring-foot label"><span class="dim" data-ring-hint>Scroll or drag to spin · click a card to play</span><span><b data-ring-n>01</b><span class="dim">/${String(R.length).padStart(2, "0")}</span></span></div>
            </div>
          </div>
        </div>
      </section>
      <div class="wprev" aria-hidden="true"><div class="wprev-in"><img alt=""><video muted loop playsinline preload="none"></video></div></div>
      ${cta()}${foot()}`;
  };

  const project = () => {
    const slug = arg || new URLSearchParams(location.search).get("p");
    const i = Math.max(0, S.projects.findIndex((p) => p.slug === slug));
    const p = S.projects[i];
    document.title = `${p.title} — ${S.name.full}`;
    const others = [1, 2].map((k) => S.projects[(i + k) % S.projects.length]);
    const shape = shapeOf(p);
    return `
      <section class="proj-hero">
        <p class="label dim fx">${esc(p.date)}</p>
        <h1 class="h-lg fx">${esc(p.title)}</h1>
        <p class="body fx">${esc(p.subtitle)}</p>
        <div class="proj-actions fx">
          ${p.link ? `<a class="pill solid"${opens(p.link, p.title)}>${watchLabel(p.link)}</a>` : ""}
          <a class="link-up" href="${U.home}">&larr; Back to home</a>
        </div>
      </section>
      <section class="section">
        <div class="meta">
          ${[["Year", p.year], ["Client", p.client], ["Category", p.category], ["Format", p.format]].map(([k, v]) => `<div class="fx"><div class="label dim">${k}</div><div class="h-sm">${esc(v)}</div></div>`).join("")}
        </div>
        ${p.sections.map((s, k) => `
          <div class="proj-sec fx">
            <h2 class="h-sm">${esc(s.h)}</h2>
            ${k === 0 ? (p.link
              ? `<a class="proj-media ${shape}"${opens(p.link, p.title)} data-cursor>${media({ ...p.card, alt: p.title })}${tag(watchLabel(p.link))}</a>`
              : `<div class="proj-media ${shape}">${media({ ...p.card, alt: p.title })}</div>`) : ""}
            <p class="body">${esc(s.p)}</p>
          </div>`).join("")}
        <div class="more"><div class="track">${Array(8).fill("<span>More works</span>").join("")}</div></div>
        <div class="cards">${others.map((o, k) => card(o, k, 2)).join("")}</div>
      </section>
      ${cta()}${foot()}`;
  };

  const contact = () => `
      <section class="page">
        <div class="contact-grid">
          <div>
            <h1 class="h-md fx">${esc(S.contact.title)}</h1>
            <p class="body fx">${esc(S.contact.sub)}</p>
            <form class="form fx" data-form>
              <h2 class="h-sm">${esc(S.contact.formTitle)}</h2>
              <input name="name" placeholder="Name*" required autocomplete="name">
              <input name="email" type="email" placeholder="Email*" required autocomplete="email">
              <textarea name="message" placeholder="Message*" required></textarea>
              <button class="pill solid" type="submit">Submit now</button>
              <p class="label dim" data-form-note hidden>Your mail app should open with the message. If it does not, write to ${esc(S.links.email)}</p>
            </form>
          </div>
          <div class="side">
            <div class="fx"><div class="label dim">Follow me</div>
              ${S.links.instagram ? `<a href="${esc(S.links.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}
              ${S.links.whatsapp ? `<a href="${esc(S.links.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>` : ""}</div>
            <div class="fx"><div class="label dim">Current location</div><p>${esc(S.location.city)}<br>${esc(S.location.country)}</p></div>
            <div class="fx"><div class="label dim">Email me</div><a href="mailto:${esc(S.links.email)}">${esc(S.links.email)}</a></div>
          </div>
        </div>
      </section>
      ${foot()}`;

  const pages = { home, work, project, contact };
  let ac, gen = 0, timers = [], obs = [], orbit = null;
  const watch = (o) => (obs.push(o), o);

  const boot = () => {
  if (ac) ac.abort();
  ac = new AbortController();
  const sig = { signal: ac.signal }, my = ++gen;
  timers.forEach(clearInterval); timers = [];
  if (orbit) { orbit.destroy(); orbit = null; }
  obs.forEach((o) => o.disconnect()); obs = [];
  document.documentElement.style.overflow = "";
  if (page !== "project") document.title = S.title;
  app.innerHTML = `<span id="top"></span>${nav(false)}${(pages[page] || home)()}${menu()}${lightbox()}<div class="cursor"></div>`;

  /* ---------- behaviour ---------- */
  // clock + date
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    const d = new Date();
    $$("[data-clock]").forEach((e) => (e.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`));
    $$("[data-date]").forEach((e) => (e.textContent = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })));
  };
  tick();
  timers.push(setInterval(tick, 1000));

  // menu
  const menuEl = $("#menu");
  const setMenu = (open) => {
    menuEl.classList.toggle("open", open);
    menuEl.setAttribute("aria-hidden", String(!open));
    document.documentElement.style.overflow = open ? "hidden" : "";
  };
  $("[data-menu-open]").addEventListener("click", () => setMenu(true));
  $("[data-menu-close]").addEventListener("click", () => setMenu(false));
  $$(".menu-links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false), sig);

  // giant name: scale to fill the width
  const fit = () =>
    $$("[data-fit]").forEach((box) => {
      const span = box.firstElementChild;
      box.style.fontSize = "200px";
      const target = box.clientWidth - 20;
      box.style.fontSize = (200 * target) / span.offsetWidth + "px";
    });
  fit();
  addEventListener("resize", fit, sig);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  // split headlines into words
  const split = (el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
    return $$(".w", el);
  };
  const wordSets = $$("[data-words]").map((el) => ({ el, words: split(el) }));
  const reel = $("[data-reel]");
  const reelWords = reel ? split($("[data-reel-words]", reel)) : [];
  const parallax = $$("[data-parallax]");
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const light = (words, p) => words.forEach((w, i) => w.classList.toggle("on", i < Math.round(p * words.length)));

  const onScroll = () => {
    const vh = innerHeight;
    wordSets.forEach(({ el, words }) => {
      const r = el.getBoundingClientRect();
      light(words, clamp((vh * 0.92 - r.top) / (vh * 0.55)));
    });
    if (reel) {
      const r = reel.getBoundingClientRect();
      light(reelWords, clamp((vh * 0.75 - r.top) / (vh * 0.9)));
    }
    parallax.forEach((box) => {
      const r = box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / (vh + r.height);
      box.firstElementChild.style.transform = `translateY(${(p * 12).toFixed(2)}%)`;
    });
  };
  let queued = false;
  addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; onScroll(); });
  }, { passive: true, signal: ac.signal });
  addEventListener("resize", onScroll, sig);
  onScroll();

  // reveal on enter, count-up, play videos only while visible
  const count = (el) => {
    const end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const p = clamp((t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US") + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const seen = watch(new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$("[data-count]", e.target).forEach(count);
      seen.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }));
  $$(".fx").forEach((el) => seen.observe(el));

  const player = watch(new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.15 }));
  $$("video").filter((v) => !v.closest("[data-strips], .lb, .rcard, .wprev")).forEach((v) => player.observe(v));

  // long-form spiral: scroll, drag or tick to spin, click a card to open it big
  const orbitEl = $("[data-orbit]");
  if (orbitEl && window.Orbit) orbit = Orbit.mount(orbitEl, { items: orbitItems(), brand: S.longform.brand, contact: U.contact });

  // in-page player for local full videos; Ctrl/Cmd-click still opens the file in a new tab
  const lb = $("#lb"), lbv = $("video", lb);
  const closeLb = () => {
    if (!lb.classList.contains("open")) return;
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
    lbv.pause();
    lbv.removeAttribute("src");
    lbv.load();
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-play]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    lbv.src = a.dataset.play;
    lbv.loop = /assets\/media\//.test(a.dataset.play);
    $("[data-lb-title]", lb).textContent = a.dataset.title || "";
    if ($("[data-lb-open]", lb)) $("[data-lb-open]", lb).href = a.dataset.play;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
    lbv.play().catch(() => {});
  }, sig);
  lb.addEventListener("click", (e) => (e.target === lb || e.target.closest("[data-lb-close]")) && closeLb());
  addEventListener("keydown", (e) => e.key === "Escape" && closeLb(), sig);

  // Shorts strips: hover opens a strip, only the open one plays. On phones they become a swipe row.
  const strips = $("[data-strips]");
  if (strips) {
    const items = $$(".strip", strips);
    const canHover = matchMedia("(hover: hover)").matches, phone = matchMedia("(max-width: 809px)");
    const sync = () => items.forEach((s) => {
      const v = $("video", s);
      if (s._vis && (phone.matches || s.classList.contains("open"))) v.play().catch(() => {});
      else v.pause();
    });
    const setOpen = (el) => { items.forEach((s) => s.classList.toggle("open", s === el)); sync(); };
    items.forEach((s) => {
      s.addEventListener("mouseenter", () => canHover && setOpen(s));
      s.addEventListener("focus", () => setOpen(s));
      s.addEventListener("click", (e) => {
        if (!canHover && !phone.matches && !s.classList.contains("open")) { e.preventDefault(); setOpen(s); }
      });
    });
    const io = watch(new IntersectionObserver((es) => { es.forEach((e) => (e.target._vis = e.isIntersecting)); sync(); }, { threshold: 0.2 }));
    items.forEach((s) => io.observe(s));
    phone.addEventListener("change", sync, sig);
  }

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;
  const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
  /* frame-rate independent smoothing: share of the gap closed per second */
  const damp = (rate, dt) => (reduce ? 1 : 1 - Math.pow(rate, dt));

  // ---------- 3D ring of every 9:16 piece (work page, "3D Ring" view) ----------
  const ringEl = $("[data-ring]");
  let ringApi = null;
  if (ringEl) {
    const stage = $(".ring-stage", ringEl), ring = $(".ring", ringEl), cards = $$(".rcard", ringEl), N = cards.length;
    const nEl = $("[data-ring-n]", ringEl), step = 360 / N;
    let mode = "ring", ang = 0, cur = 0, snapA = 0, R = 400, raf = 0, last = 0, vis = false, front = -1;
    let drag = null, moved = false, vel = 0, lastY = scrollY, morphUntil = 0, morphT = 0;
    cards.forEach((c, i) => { c.draggable = false; c.style.setProperty("--i", i); });
    const ringT = (z, rx, ry, rz) => `translateZ(${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
    const place = () => {
      const cw = cards[0].offsetWidth || 150, ch = cards[0].offsetHeight || 267, gap = 14;
      R = Math.max((cw * 1.16 * N) / (2 * Math.PI), 260);
      const W = stage.clientWidth * 0.92, H = stage.clientHeight - 260;
      let cols = 1, best = 0;
      for (let c = 1; c <= N; c++) {
        const rows = Math.ceil(N / c), w = Math.min(W / c - gap, ((H / rows) - gap) * 9 / 16);
        if (w > best) { best = w; cols = c; }
      }
      const rows = Math.ceil(N / cols), s = best / cw, tcols = Math.ceil(N / 3);
      cards.forEach((c, i) => {
        let t;
        if (mode === "ring") t = `rotateY(${i * step}deg) translateZ(${R}px)`;
        else if (mode === "grid") t = `translate3d(${(i % cols - (cols - 1) / 2) * (best + gap)}px, ${(Math.floor(i / cols) - (rows - 1) / 2) * (best * 16 / 9 + gap) + 22}px, 0) scale(${s})`;
        else { const k = i % tcols, r = Math.floor(i / tcols); t = `translate3d(${(k - (tcols - 1) / 2) * (cw * 0.74 + 16)}px, ${(r - 1) * (ch * 0.74 + 16) - 20}px, ${(Math.sin(k * 0.8 + r * 1.7) * 70).toFixed(1)}px) scale(0.74)`; }
        c.style.transform = t;
      });
      if (mode === "ring" && performance.now() > morphUntil) ring.style.transform = ringT(-R, -4, cur, 0);
    };
    const setFront = (i) => {
      if (i === front) return;
      if (front >= 0) { cards[front].classList.remove("front"); $("video", cards[front]).pause(); }
      front = i;
      if (i < 0) return;
      const c = cards[i], v = $("video", c);
      c.classList.add("front");
      if (!v.src) v.src = v.dataset.src;
      v.play().catch(() => {});
      nEl.textContent = String(i + 1).padStart(2, "0");
    };
    const loop = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (t > morphUntil) {
        if (mode === "ring") {
          if (!drag && !reduce) ang += dt * 6 + vel * dt * 60;
          vel *= Math.pow(0.04, dt);
          cur += (ang - cur) * damp(0.0015, dt);
          ring.style.transform = ringT(-R, -4, cur, 0);
          let bi = 0, bc = -2;
          cards.forEach((c, i) => {
            const f = Math.cos(((i * step + cur) * Math.PI) / 180);
            c.style.setProperty("--f", f.toFixed(3));
            if (f > bc) { bc = f; bi = i; }
          });
          setFront(bi);
        } else if (mode === "tilt" && !reduce) {
          ring.style.transform = ringT(-340, 30 + Math.sin(t / 2300) * 3, snapA + Math.sin(t / 1700) * 7, -9);
        }
      }
      raf = vis && my === gen ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => { if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    const setMode = (m) => {
      if (m === mode) return;
      snapA = Math.round(cur / 360) * 360;
      mode = m;
      ringEl.dataset.mode = m;
      $("[data-ring-hint]", ringEl).textContent = m === "ring" ? "Scroll or drag to spin · click a card to play" : "Hover a card to preview · click to play";
      $$(".ring-modes button", ringEl).forEach((b) => b.classList.toggle("on", b.dataset.m === m));
      ring.classList.add("morph");
      morphUntil = performance.now() + 1200;
      ang = cur = snapA; vel = 0;
      if (m === "ring") ring.style.transform = ringT(-R, -4, snapA, 0);
      else {
        cards.forEach((c) => c.style.setProperty("--f", 1));
        ring.style.transform = m === "tilt" ? ringT(-340, 30, snapA, -9) : ringT(0, 0, snapA, 0);
      }
      place();
      clearTimeout(morphT);
      morphT = setTimeout(() => ring.classList.remove("morph"), 1200);
    };
    $$(".ring-modes button", ringEl).forEach((b) => b.addEventListener("click", () => setMode(b.dataset.m)));
    cards.forEach((c, i) => c.addEventListener("pointerenter", () => mode !== "ring" && setFront(i)));
    stage.addEventListener("pointerdown", (e) => {
      if (e.button || e.target.closest(".ring-modes")) return;
      drag = { x: e.clientX, a: ang, t: performance.now(), lx: e.clientX };
      moved = false; vel = 0;
    });
    addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5) moved = true;
      if (mode === "ring") { vel = (e.clientX - drag.lx) * 0.09; drag.lx = e.clientX; ang = drag.a + dx * 0.28; }
    }, sig);
    addEventListener("pointerup", () => { drag = null; }, sig);
    addEventListener("pointercancel", () => { drag = null; }, sig);
    ring.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    addEventListener("scroll", () => {
      if (mode === "ring" && vis) ang += (scrollY - lastY) * 0.2;
      lastY = scrollY;
    }, { passive: true, signal: ac.signal });
    addEventListener("resize", place, sig);
    watch(new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) { place(); wake(); } else setFront(-1); })).observe(ringEl);
    ringApi = { refresh: () => { place(); wake(); } };
  }

  // ---------- Work page: filters + Grid / List / 3D Ring (work.html#short, #list, #ring) ----------
  const filter = $("[data-filter]");
  if (filter) {
    const chips = $$(".chip", filter), cardsEl = $$("[data-cards] .card"), rowsL = $$("[data-wlist] .wrow");
    const wv = $("[data-view]"), vbtns = $$("[data-views] .view"), vpill = $(".view-pill");
    let view = "grid";
    const movePill = () => {
      const b = vbtns.find((x) => x.dataset.v === view);
      vpill.style.width = b.offsetWidth + "px";
      vpill.style.transform = `translateX(${b.offsetLeft}px)`;
    };
    const setView = (v, save = true) => {
      if (v === view && wv.dataset.view === v) return movePill();
      view = v;
      vbtns.forEach((b) => b.classList.toggle("on", b.dataset.v === v));
      movePill();
      wv.dataset.view = v;
      $("[data-wlist]").dispatchEvent(new Event("pointerleave"));
      $(".work-bar").classList.toggle("ringing", v === "ring");
      if (!reduce) wv.animate([{ opacity: 0, transform: "translateY(30px)" }, { opacity: 1, transform: "none" }], { duration: 750, easing: EASE });
      if (v === "list" && !reduce) rowsL.filter((r) => !r.hidden).forEach((r, i) => r.animate([{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "none" }], { duration: 800, delay: 60 + i * 45, easing: EASE, fill: "backwards" }));
      if (v === "ring" && ringApi) requestAnimationFrame(ringApi.refresh);
      if (save) try { localStorage.setItem("pf-view", v); } catch (_) {}
    };
    const apply = (k) => {
      chips.forEach((c) => c.classList.toggle("on", c.dataset.f === k));
      cardsEl.forEach((c) => (c.hidden = k !== "all" && c.dataset.type !== k));
      rowsL.forEach((c) => (c.hidden = k !== "all" && c.dataset.type !== k));
    };
    chips.forEach((c) => c.addEventListener("click", () => { apply(c.dataset.f); if (!SPA) history.replaceState(null, "", c.dataset.f === "all" ? location.pathname : "#" + c.dataset.f); }));
    vbtns.forEach((b) => b.addEventListener("click", () => setView(b.dataset.v)));
    addEventListener("resize", movePill, sig);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
    const start = SPA ? arg : location.hash.slice(1);
    let saved = "";
    try { saved = localStorage.getItem("pf-view") || ""; } catch (_) {}
    if (chips.some((c) => c.dataset.f === start)) apply(start);
    setView(["list", "ring"].includes(start) ? start : ["list", "ring"].includes(saved) ? saved : "grid", false);

    // List view: the hovered row's clip follows the cursor, leaning into the movement
    const prev = $(".wprev"), list = $("[data-wlist]");
    if (prev && canHover) {
      const pin = $(".wprev-in", prev), pimg = $("img", prev), pvid = $("video", prev);
      let x = 0, y = 0, tx = 0, ty = 0, lean = 0, on = false, curI = -1, raf = 0, last = 0;
      const loop = (t) => {
        const dt = Math.min(0.05, (t - last) / 1000);
        last = t;
        const k = damp(0.0009, dt), nx = x + (tx - x) * k;
        lean += (Math.max(-14, Math.min(14, (nx - x) * 0.9)) - lean) * damp(0.002, dt);
        x = nx; y += (ty - y) * k;
        prev.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${lean.toFixed(2)}deg)`;
        raf = (on || Math.abs(lean) > 0.05 || Math.abs(tx - x) > 0.5) && my === gen ? requestAnimationFrame(loop) : 0;
      };
      const show = (i) => {
        if (!on) { x = tx; y = ty; }
        on = true;
        prev.classList.add("on");
        list.classList.add("hovering");
        if (i === curI) return;
        curI = i;
        rowsL.forEach((r) => r.classList.toggle("on", +r.dataset.i === i));
        const p = S.projects[i];
        prev.dataset.shape = shapeOf(p);
        pimg.src = p.card.poster || p.card.image || "";
        if (p.card.video) { pvid.hidden = false; pvid.src = p.card.video; pvid.play().catch(() => {}); }
        else { pvid.hidden = true; pvid.removeAttribute("src"); }
        if (!reduce) pin.animate([{ transform: "scale(0.9)", filter: "blur(6px)" }, { transform: "scale(1)", filter: "blur(0px)" }], { duration: 520, easing: EASE });
      };
      list.addEventListener("pointermove", (e) => {
        tx = e.clientX; ty = e.clientY;
        const row = e.target.closest(".wrow");
        if (row) show(+row.dataset.i);
        if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
      });
      list.addEventListener("pointerleave", () => {
        on = false; curI = -1;
        prev.classList.remove("on");
        list.classList.remove("hovering");
        rowsL.forEach((r) => r.classList.remove("on"));
        pvid.pause();
      });
    }
  }

  // ---------- Brand reels: each brand with 3+ vertical reels becomes a deck that fans out on hover ----------
  const deckMQ = matchMedia("(hover: hover) and (min-width: 810px)");
  const decks = $$(".brand-row").map((row) => ({ row, box: $(".brand-reels", row), cs: $$(".breel", row) }))
    .filter((d) => d.cs.length >= 3 && d.cs.every((c) => !c.classList.contains("wide") && !c.classList.contains("square")));
  const layDecks = () => decks.forEach(({ row, box, cs }) => {
    const on = deckMQ.matches;
    row.classList.toggle("is-deck", on);
    box.classList.toggle("deck", on);
    if (!on) { cs.forEach((c) => c.removeAttribute("style")); box.removeAttribute("style"); return; }
    const n = cs.length, mid = (n - 1) / 2, W = box.clientWidth;
    const cw = Math.min(230, Math.max(170, innerWidth * 0.15)), ch = (cw * 16) / 9;
    const stepX = Math.min(cw * 0.92, (W - cw - 80) / (n - 1));
    box.style.setProperty("--cw", cw + "px");
    box.style.height = ch + 70 + "px";
    cs.forEach((c, i) => {
      const k = i - mid, d = Math.min(i, 4);
      c.style.setProperty("--z", n - i);
      c.style.setProperty("--sx", `${(d * 9).toFixed(1)}px`);
      c.style.setProperty("--sy", `${(-d * 6).toFixed(1)}px`);
      c.style.setProperty("--sr", `${(i ? (i % 2 ? 1 : -1) * (1.5 + d * 1.2) : 0).toFixed(2)}deg`);
      c.style.setProperty("--ss", (1 - d * 0.02).toFixed(3));
      c.style.setProperty("--fx", `${(k * stepX).toFixed(1)}px`);
      c.style.setProperty("--fy", `${(k * k * 2.4).toFixed(1)}px`);
      c.style.setProperty("--fr", `${(k * 1.9).toFixed(2)}deg`);
      c.style.setProperty("--d", `${Math.round(Math.abs(k) * 28)}ms`);
    });
  });
  layDecks();
  addEventListener("resize", layDecks, sig);

  // ---------- "Let's work together": a trail of work stills follows the cursor ----------
  const ctaEl = $(".cta");
  if (ctaEl && canHover && !reduce) {
    const pool = ringItems().map((m) => m.poster).filter(Boolean);
    let k = 0, lx = -999, ly = -999, warmed = false, live = 0;
    ctaEl.classList.add("trail");
    ctaEl.addEventListener("pointerenter", () => { if (!warmed) { warmed = true; pool.forEach((s) => (new Image().src = s)); } });
    ctaEl.addEventListener("pointermove", (e) => {
      if (e.target.closest(".cta-media, .pill, .link-up")) return;
      const r = ctaEl.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (Math.hypot(x - lx, y - ly) < 95 || live > 12) return;
      lx = x; ly = y; live++;
      const im = document.createElement("img");
      im.className = "trail-img"; im.alt = ""; im.src = pool[k++ % pool.length];
      im.style.left = x + "px"; im.style.top = y + "px";
      ctaEl.appendChild(im);
      const rot = (Math.random() * 2 - 1) * 9;
      im.animate([
        { transform: `translate(-50%, -50%) scale(0.35) rotate(${rot * 2.2}deg)`, opacity: 0, easing: EASE },
        { transform: `translate(-50%, -50%) scale(1) rotate(${rot}deg)`, opacity: 1, offset: 0.22, easing: "ease-in" },
        { transform: `translate(-50%, -50%) scale(0.98) rotate(${rot}deg)`, opacity: 1, offset: 0.55, easing: "ease-in" },
        { transform: `translate(-50%, -20%) scale(0.82) rotate(${rot * 0.6}deg)`, opacity: 0 },
      ], { duration: 1500, fill: "forwards" }).onfinish = () => { im.remove(); live--; };
    });
  }

  // ---------- scroll rail: progress + the section you are in (home) ----------
  const railEl = $(".rail");
  if (railEl) {
    const secs = $$(".section").filter((s) => $(".label-row", s)).map((s) => {
      const sp = $$(".label-row span", s);
      return { s, n: sp[0].textContent.trim(), name: sp[1].textContent.replace(/^\/\//, "").trim() };
    });
    const fill = $(".rail-fill"), tagEl = $(".rail-tag"), rn = $("[data-rail-n]"), rname = $("[data-rail-name]"), line = $(".rail-line");
    let act = -1, q = false;
    const railUpd = () => {
      q = false;
      const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? clamp(scrollY / max) : 0;
      fill.style.transform = `scaleY(${p.toFixed(4)})`;
      line.style.transform = `scaleX(${p.toFixed(4)})`;
      tagEl.style.top = (p * 100).toFixed(2) + "%";
      let a = -1;
      secs.forEach((x, i) => { if (x.s.getBoundingClientRect().top < innerHeight * 0.55) a = i; });
      const c = $(".cta");
      railEl.classList.toggle("on", a >= 0 && (!c || c.getBoundingClientRect().top > innerHeight * 0.35));
      if (a !== act && a >= 0) {
        act = a;
        rn.textContent = secs[a].n;
        rname.textContent = secs[a].name;
        if (!reduce) tagEl.animate([{ opacity: 0, filter: "blur(4px)", translate: "0 10px" }, { opacity: 1, filter: "blur(0px)", translate: "0 0" }], { duration: 500, easing: EASE });
      }
    };
    addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(railUpd); } }, { passive: true, signal: ac.signal });
    addEventListener("resize", railUpd, sig);
    railUpd();
  }

  // hero grid: cells light up under the pointer and fade out
  const gridBox = $(".hero-grid");
  if (gridBox) {
    const cv = $("canvas", gridBox), ctx = cv.getContext("2d"), CELL = 40, live = new Map();
    let raf = 0;
    const size = () => { cv.width = gridBox.clientWidth; cv.height = gridBox.clientHeight; };
    size();
    addEventListener("resize", size, sig);
    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      const now = performance.now(), ox = (cv.width / 2) % CELL;
      live.forEach((t, key) => {
        const a = 1 - (now - t) / 900;
        if (a <= 0) return live.delete(key);
        const [cx, cy] = key.split(",").map(Number);
        ctx.fillStyle = `rgba(255,255,255,${(a * 0.85).toFixed(3)})`;
        ctx.fillRect(ox + cx * CELL + 2, cy * CELL + 2, CELL - 2, CELL - 2);
      });
      raf = live.size && my === gen ? requestAnimationFrame(draw) : 0;
    };
    gridBox.addEventListener("pointermove", (e) => {
      const r = gridBox.getBoundingClientRect(), ox = (cv.width / 2) % CELL;
      live.set(`${Math.floor((e.clientX - r.left - ox) / CELL)},${Math.floor((e.clientY - r.top) / CELL)}`, performance.now());
      if (!raf) raf = requestAnimationFrame(draw);
    });
  }

  // cursor dot that grows over project cards
  const cur = $(".cursor");
  if (matchMedia("(hover: hover)").matches) {
    addEventListener("pointermove", (e) => {
      cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      const over = e.target.closest && e.target.closest("[data-cursor]");
      cur.classList.toggle("show", !!over);
      cur.classList.toggle("big", !!over);
    }, sig);
  }

  // About "composition": three photo layers on a small timeline. The playhead picks the front layer.
  /* clients logo strip: drifts on its own; drag / swipe with a thumb to take control, momentum, then the drift resumes */
  $$(".clients .ticker").forEach((tk) => {
    const tr = tk.querySelector(".track");
    if (!tr) return;
    tr.style.animation = "none";
    tk.classList.add("js-drag");
    const SPEED = reduce ? 0 : 28; // px per second, about the old 55 s loop
    let x = 0, vel = 0, glide = null, drag = null, hover = false, held = 0, raf = 0, last = 0, vis = true;
    const half = () => tr.scrollWidth / 2 || 1;
    const wrap = () => { const h = half(); x = ((x % h) + h) % h; };
    const loop = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (glide) {
        const p = Math.min(1, (t - glide.t0) / glide.dur), e = 1 - Math.pow(1 - p, 3);
        x = glide.from + (glide.to - glide.from) * e;
        if (p >= 1) glide = null;
      } else if (!drag && !hover && t >= held) x += SPEED * dt;
      wrap();
      tr.style.transform = `translate3d(${(-x).toFixed(2)}px,0,0)`;
      raf = vis && my === gen ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => { if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    tk.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x0: x, lx: e.clientX, lt: e.timeStamp, on: false };
      vel = 0; glide = null;
    }, sig);
    tk.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.on) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) return;
        drag.on = true;
        tk.classList.add("dragging");
        try { tk.setPointerCapture(e.pointerId); } catch (_) {}
      }
      x = drag.x0 - dx;
      const dt = Math.max(1, e.timeStamp - drag.lt);
      vel = vel * 0.6 + (-(e.clientX - drag.lx) / dt) * 1000 * 0.4;
      drag.lx = e.clientX; drag.lt = e.timeStamp;
    }, sig);
    const end = (e) => {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      const was = drag.on, moved = x - drag.x0;
      drag = null;
      tk.classList.remove("dragging");
      const now = performance.now();
      if (was) {
        // one swipe = move about 2-3 logos further in the swipe direction
        const c = tr.children[0], stepW = c ? c.getBoundingClientRect().width + 10 : 160;
        const dir = Math.sign(moved || vel) || 1;
        const extra = dir * Math.max(stepW * 2.5 - Math.abs(moved), stepW * 0.5) + Math.max(-stepW * 0.5, Math.min(stepW * 0.5, vel * 0.05));
        glide = { from: x, to: x + extra, t0: now, dur: 700 };
      }
      vel = 0;
      held = now + (was ? 700 : 0) + 1200; // brief pause before the drift picks up again
    };
    tk.addEventListener("pointerup", end, sig);
    tk.addEventListener("pointercancel", end, sig);
    tk.addEventListener("lostpointercapture", end, sig);
    // a drag must not count as a click on a logo card
    tk.addEventListener("click", (e) => { if (tk._moved) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: ac.signal });
    tk.addEventListener("pointerdown", () => (tk._moved = false), sig);
    tk.addEventListener("pointermove", () => { if (drag && drag.on) tk._moved = true; }, sig);
    if (canHover) {
      tk.addEventListener("mouseenter", () => (hover = true), sig);
      tk.addEventListener("mouseleave", () => (hover = false), sig);
    }
    watch(new IntersectionObserver(([e]) => { vis = e.isIntersecting; wake(); })).observe(tk);
    wake();
  });

  /* about reel: tap for sound */
  $$("[data-about-reel]").forEach((box) => {
    const v = box.querySelector("video"), b = box.querySelector("[data-sound]");
    const sync = () => { b.textContent = v.muted ? "Sound on" : "Sound off"; box.classList.toggle("loud", !v.muted); };
    box.addEventListener("click", () => { v.muted = !v.muted; if (!v.muted) { v.currentTime = 0; v.play(); } sync(); });
  });

  const compEl = $("[data-comp]");
  if (compEl) {
    const layers = $$(".layer", compEl), rowsEl = $$(".tl-row", compEl), n = layers.length;
    const tc = $("[data-tc]", compEl), play = $("[data-play]", compEl);
    const SEG = 3.6, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0, last = 0, active = -1, visible = false, raf = 0;
    const show = () => {
      const a = Math.min(n - 1, Math.floor(t / SEG));
      if (a !== active) {
        active = a;
        layers.forEach((l, i) => (l.dataset.state = i === a ? "front" : (i - a + n) % n === 1 ? "right" : (i - a + n) % n === n - 1 ? "left" : "back"));
        rowsEl.forEach((r, i) => r.classList.toggle("on", i === a));
        compEl.classList.remove("pick");
        void compEl.offsetWidth;
        compEl.classList.add("pick");
      }
      play.style.left = ((t / (SEG * n)) * 100).toFixed(2) + "%";
      const f = Math.floor(t * 24);
      tc.textContent = `00:00:${pad(Math.floor(f / 24))}:${pad(f % 24)}`;
    };
    const loop = (now) => {
      t = (t + Math.min(0.1, (now - last) / 1000)) % (SEG * n);
      last = now;
      show();
      raf = visible && my === gen ? requestAnimationFrame(loop) : 0;
    };
    const jump = (i) => { t = i * SEG + 0.01; show(); };
    layers.forEach((l, i) => l.addEventListener("click", () => jump(i)));
    rowsEl.forEach((r, i) => r.addEventListener("click", () => jump(i)));
    show();
    if (!still) {
      watch(new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
      }, { threshold: 0.2 })).observe(compEl);
    }
  }

  // contact form opens the visitor's mail app with the message filled in
  const form = $("[data-form]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`;
      $("[data-form-note]", form).hidden = false;
      location.href = `mailto:${S.links.email}?subject=${encodeURIComponent("Portfolio enquiry from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
    });
  }

  // "Back to top" and in-page anchors
  $$('a[href="#top"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); }));
  const target = SPA ? anchor : filter ? "" : location.hash.slice(1);
  if (target && target !== "top") setTimeout(() => document.getElementById(target)?.scrollIntoView(), 80);
  };

  // single-file build: read the route from the hash and re-render when it changes
  const read = () => {
    const h = location.hash.slice(1);
    if (h === "work" || h.startsWith("work-")) return ["work", h.slice(5), ""];
    if (h.startsWith("p-")) return ["project", h.slice(2), ""];
    if (h === "contact") return ["contact", "", ""];
    return ["home", "", ["about", "shorts", "brands", "logos", "portfolio", "longform"].includes(h) ? h : ""];
  };
  if (SPA) {
    [page, arg, anchor] = read();
    addEventListener("hashchange", () => {
      if (location.hash === "#top") return;
      const [p, a, an] = read();
      const same = p === page && a === arg;
      [page, arg, anchor] = [p, a, an];
      if (!same) { boot(); if (!anchor) scrollTo(0, 0); }
      else if (anchor) document.getElementById(anchor)?.scrollIntoView();
      else scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  boot();
})();
