{
const S = window.SITE;
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fine = matchMedia("(pointer:fine)").matches, reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const wa = t => `https://wa.me/${S.wa}${t ? "?text=" + encodeURIComponent(t) : ""}`;
const page = document.body.dataset.page || "home";
const EN = document.documentElement.lang === "en", B = EN ? "../" : "", t = (ar, en) => EN ? en : ar;
const altHref = () => (EN ? "../" : "en/") + (location.pathname.split("/").pop() || "index.html") + location.hash;

const ICON = {
  chat: '<path d="M4 5h16v11H8l-4 4z"/>',
  brand: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16M4 12h16"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  ads: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  web: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 21h8"/>',
  crm: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M17 11h4M19 9v4"/>',
  bot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M2 13h3M19 13h3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
  mk: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14"/>',
  ai: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z"/>',
  ss: '<path d="M12 21s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',
  mg: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  arrow: '<path d="M17 7 7 17M8 7h9v9"/>',
  back: '<path d="M19 12H5m6-6-6 6 6 6"/>'
};
const svg = (k, w = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" aria-hidden="true">${ICON[k]}</svg>`;
const WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.2.5.2.6.4 0 .1 0 .7-.2 1.2z"/></svg>';

/* ---------- shell: nav, mobile menu, footer, whatsapp ---------- */
const LINKS = [
  ["home", "index.html", t("الرئيسية", "Home")], ["about", "about.html", t("مين إحنا", "About")], ["services", "services.html", t("الخدمات", "Services")],
  ["academy", "academy.html", t("الأكاديمية", "Academy")], ["projects", "projects.html", t("مشاريعنا", "Work")], ["clients", "clients.html", t("عملاؤنا", "Clients")], ["contact", "contact.html", t("تواصل معنا", "Contact")]
];
const cur = page === "project" ? "projects" : page;
document.body.insertAdjacentHTML("afterbegin", `
<header class="nav" id="nav"><div class="nav-in">
  <a class="brand" href="index.html"><img src="${B}assets/img/logo.webp" alt="${t("المسوق المطحون", "El Mat7oon")}"><span>${t("المسوق المطحون", "El Mat7oon")}</span></a>
  <nav class="nav-links">${LINKS.slice(1).map(([k, h, t]) => `<a href="${h}" class="${k === cur ? "on" : ""} ${k === "academy" ? "new" : ""}">${t}</a>`).join("")}</nav>
  <a class="btn btn-p mag nav-cta" href="${wa()}" target="_blank" rel="noopener">${t("ابدأ مشروعك", "Start a project")}</a>
  <a class="lang" href="${altHref()}" hreflang="${EN ? "ar" : "en"}" lang="${EN ? "ar" : "en"}" aria-label="${EN ? "النسخة العربية" : "English version"}">${EN ? "عربي" : "EN"}</a>
  <button class="burger" id="burger" aria-label="${t("القائمة", "Menu")}" aria-expanded="false"><i></i><i></i></button>
</div></header>
<div class="mnav" id="mnav" aria-hidden="true"><nav>${LINKS.map(([k, h, t], i) => `<a href="${h}" class="${k === cur ? "on" : ""}" style="--i:${i}"><span>0${i + 1}</span>${t}</a>`).join("")}</nav>
  <a class="btn btn-p" href="${wa()}" target="_blank" rel="noopener">${WA_SVG} ${t("كلّمنا واتساب", "Chat on WhatsApp")}</a>
  <a class="lang m" href="${altHref()}" hreflang="${EN ? "ar" : "en"}">${EN ? "النسخة العربية" : "English version"}</a></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer><div class="wrap">
  <div class="foot-grid">
    <div><a class="brand" href="index.html"><img src="${B}assets/img/logo.webp" alt=""><span>${t("المسوق المطحون", "El Mat7oon")}</span></a>
      <p class="foot-about">${t("وكالة تسويق متكاملة وأكاديمية تدريب بقيادة د. محمد حسين — بنبني أنظمة نمو، مش بوستات.", "A full-service marketing agency and training academy led by Dr. Mohamed Hussein — we build growth systems, not posts.")}</p></div>
    <div><b>${t("الصفحات", "Pages")}</b>${LINKS.slice(1).map(([, h, t]) => `<a href="${h}">${t}</a>`).join("")}</div>
    <div><b>${t("تواصل", "Contact")}</b><a href="${wa()}" target="_blank" rel="noopener" dir="ltr">${S.phoneIntl}</a><span dir="ltr">${S.phone}</span><span>${S.email}</span><span>${t("مصر · ليبيا · السعودية والخليج", "Egypt · Libya · KSA & the Gulf")}</span></div>
  </div>
  <div class="foot"><span>© ${new Date().getFullYear()} ${t("المسوق المطحون. جميع الحقوق محفوظة.", "El Mat7oon. All rights reserved.")}</span></div>
  <div class="big-word">${t("المطحون", "MAT7OON")}</div>
</div></footer>
<a class="wa" href="${wa()}" target="_blank" rel="noopener" aria-label="WhatsApp">${WA_SVG}</a>`);

addEventListener("hashchange", () => $$(".lang").forEach(a => a.href = altHref()));
const burger = $("#burger"), mnav = $("#mnav");
burger.onclick = () => { const o = document.body.classList.toggle("menu-open"); burger.setAttribute("aria-expanded", o); mnav.setAttribute("aria-hidden", !o); };
addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) burger.click(); });

/* ---------- shared renderers ---------- */
const workCard = (p, i = 0) => `
<a class="work reveal" href="project.html#${p.id}" style="transition-delay:${(i % 3) * .1}s">
  <div class="imgs"><img loading="lazy" src="${B}assets/work/${p.imgs[0]}.webp" alt="">${p.imgs[1] ? `<img loading="lazy" src="${B}assets/work/${p.imgs[1]}.webp" alt="">` : ""}</div>
  <div class="ov">
    <div class="cl">${p.logo ? `<img src="${B}assets/clients/${p.logo}.webp" alt="">` : `<span class="mono">${esc(p.name.split(" ").map(w => w[0]).join(""))}</span>`}${esc(p.name)} · ${esc(p.sector)}</div>
    <h3>${esc(p.title)}</h3>
    <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
  </div>
  <span class="go">${svg("arrow", 2)}</span>
</a>`;

function marquee() {
  const t = $("#track"); if (!t) return;
  const h = S.clients.map(c => `<img src="${B}assets/clients/${c.f}.webp" alt="${esc(c.n)}" title="${esc(c.n)}" loading="lazy">`).join("");
  t.innerHTML = h + h;
}

function academyTabs() {
  const tabs = $("#tabs"), panel = $("#panel"), pill = $("#pill"); if (!tabs) return;
  S.tracks.forEach((t, i) => {
    const b = document.createElement("button");
    b.className = "tab"; b.setAttribute("role", "tab"); b.innerHTML = svg(t.id) + t.name;
    b.onclick = () => { select(i); clearInterval(timer); };
    tabs.appendChild(b);
  });
  const move = () => { const on = $(".tab.on", tabs); if (on) { pill.style.left = on.offsetLeft + "px"; pill.style.width = on.offsetWidth + "px"; pill.style.top = on.offsetTop + "px"; pill.style.height = on.offsetHeight + "px"; } };
  let c = -1, timer;
  function select(i) {
    if (i === c) return; c = i; const t = S.tracks[i];
    $$(".tab", tabs).forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
    move();
    panel.innerHTML = `
     <div class="tp-main swap">
       <svg class="big-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">${ICON[t.id]}</svg>
       <span class="k">${t.en} · 0${i + 1}</span>
       <h3>${t.title}</h3><p>${t.desc}</p>
       <div class="who">${t.who.map(w => `<span>${w}</span>`).join("")}</div>
       <a class="btn btn-a mag" target="_blank" rel="noopener" href="${wa(EN ? `Hi, I'd like details on the ${t.name} track at El Mat7oon Academy` : "أهلاً، عايز أعرف تفاصيل مسار " + t.name + " في أكاديمية المطحون")}">${EN ? "Book your seat" : "احجز مكانك في المسار"}</a>
     </div>
     <div class="mods">${t.mods.map((m, k) => `<div class="mod swap" style="animation-delay:${.08 * (k + 1)}s"><span class="i">0${k + 1}</span><div><h4>${m[0]}</h4><p>${m[1]}</p></div></div>`).join("")}</div>`;
    bindMag(panel);
  }
  const start = Math.max(0, S.tracks.findIndex(t => t.id === location.hash.slice(1)));
  select(start);
  addEventListener("resize", move); document.fonts && document.fonts.ready.then(move);
  if (!reduce && !location.hash) timer = setInterval(() => select((c + 1) % S.tracks.length), 7000);
  panel.addEventListener("pointerenter", () => clearInterval(timer));
  addEventListener("hashchange", () => { const k = S.tracks.findIndex(t => t.id === location.hash.slice(1)); if (k > -1) { clearInterval(timer); select(k); } });
}

function faq() {
  const el = $("#faq"); if (!el) return;
  el.innerHTML = S.faq.map((f, i) => `<details class="qa reveal" ${i ? "" : "open"}><summary>${esc(f.q)}<i></i></summary><p>${esc(f.a)}</p></details>`).join("");
}

function demoChat() {
  const box = $("#demo"); if (!box) return;
  let i = 0, started = false;
  const step = () => {
    if (i >= S.demoChat.length) { setTimeout(() => { box.innerHTML = ""; i = 0; step(); }, 4000); return; }
    const m = S.demoChat[i++];
    const typing = document.createElement("span"); typing.className = "bub typing" + (m.me ? " me" : ""); typing.innerHTML = "<i></i><i></i><i></i>";
    box.appendChild(typing); box.scrollTop = box.scrollHeight;
    setTimeout(() => { typing.className = "bub" + (m.me ? " me" : ""); typing.textContent = m.m; box.scrollTop = box.scrollHeight; setTimeout(step, 1100); }, reduce ? 0 : 900);
  };
  new IntersectionObserver(([e], o) => { if (e.isIntersecting && !started) { started = true; o.disconnect(); step(); } }).observe(box);
}

/* ---------- pages ---------- */
const P = {
  services() {
    $("#svc-list").innerHTML = S.services.map((s, i) => `
      <article class="svc reveal${s.isNew ? " svc-new" : ""}" id="svc-${i + 1}">
        <span class="svc-n">${String(i + 1).padStart(2, "0")}</span>
        <div class="ic">${svg(s.ic)}</div>
        <div class="svc-b"><h3>${esc(s.t)}${s.isNew ? ` <em class="newtag">${t("جديد", "New")}</em>` : ""}</h3><p>${esc(s.d)}</p>
          <div class="tags">${s.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div></div>
        <div class="svc-c">
          <a class="btn ${s.isNew ? "btn-a" : "btn-p"} mag" ${s.href ? `href="${s.href}"` : `href="${wa(t("أهلاً، عايز أطلب خدمة ", "Hi, I'd like to request: ") + s.t)}" target="_blank" rel="noopener"`}>${s.href ? t("استكشف الأكاديمية", "Explore the academy") : t("اطلب الخدمة", "Request this service")}</a>
        </div>
      </article>`).join("");
  },
  projects() {
    const f = $("#filters"), g = $("#grid");
    f.innerHTML = S.projectCats.map((c, i) => `<button class="${i ? "" : "on"}" data-k="${c.k}">${c.n}</button>`).join("");
    const draw = k => { g.innerHTML = S.projects.filter(p => k === "all" || p.c === k).map(workCard).join("") || `<p class="empty">${t("مفيش مشاريع في القسم ده لسه.", "No projects in this category yet.")}</p>`; observe(g); };
    f.onclick = e => { const b = e.target.closest("button"); if (!b) return; $$("button", f).forEach(x => x.classList.toggle("on", x === b)); draw(b.dataset.k); };
    draw("all");
  },
  project() {
    const render = () => {
      const id = location.hash.slice(1), p = S.projects.find(x => x.id === id) || S.projects[0];
      document.title = `${p.name} — ${p.title} | ${t("المسوق المطحون", "El Mat7oon")}`;
      $("#pj").innerHTML = `
      <section class="phero pj-hero">
        <div class="wrap">
          <nav class="crumbs reveal"><a href="index.html">${t("الرئيسية", "Home")}</a><span>/</span><a href="projects.html">${t("مشاريعنا", "Work")}</a><span>/</span><b>${esc(p.name)}</b></nav>
          <div class="pj-top">
            <div class="reveal">
              <div class="cl big">${p.logo ? `<img src="${B}assets/clients/${p.logo}.webp" alt="">` : `<span class="mono">WM</span>`}<div><b>${esc(p.name)}</b><span>${esc(p.sector)}</span></div></div>
              <h1 class="ph1">${esc(p.title)}</h1>
              <p class="sub">${esc(p.desc)}</p>
              <div class="meta"><div><small>${t("القطاع", "Sector")}</small><b>${esc(p.sector)}</b></div><div><small>${t("اللي اتعمل", "What we did")}</small><div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div></div></div>
            </div>
            <div class="pj-cover reveal"><img src="${B}assets/work/${p.imgs[0]}.webp" alt="${esc(p.name)}"></div>
          </div>
        </div>
      </section>
      <section class="sec" style="padding-top:20px">
        <div class="wrap">
          <div class="head reveal"><div><span class="eyebrow">${t("من المشروع", "From the project")}</span><h2>${t("الشغل اللي اتنفذ", "The work")}</h2></div></div>
          <div class="gallery">${p.imgs.map((m, i) => `<button class="gi reveal" data-src="${B}assets/work/${m}.webp" style="transition-delay:${i * .08}s"><img loading="lazy" src="${B}assets/work/${m}.webp" alt="${esc(p.name)} ${i + 1}"></button>`).join("")}</div>
        </div>
      </section>
      <section class="sec" style="padding-top:20px">
        <div class="wrap">
          <div class="head reveal"><div><span class="eyebrow">${t("مشاريع تانية", "More projects")}</span><h2>${t("شوف كمان", "Keep exploring")}</h2></div><a class="btn btn-g mag" href="projects.html">${t("كل المشاريع", "All projects")}</a></div>
          <div class="works">${S.projects.filter(x => x.id !== p.id).slice(0, 3).map(workCard).join("")}</div>
        </div>
      </section>`;
      observe($("#pj")); bindMag($("#pj")); scrollTo(0, 0);
    };
    render(); addEventListener("hashchange", render);
    const lb = document.createElement("div"); lb.className = "lb"; lb.innerHTML = `<img alt=""><button aria-label="${t("إغلاق", "Close")}">×</button>`; document.body.appendChild(lb);
    document.addEventListener("click", e => { const g = e.target.closest(".gi"); if (g) { $("img", lb).src = g.dataset.src; lb.classList.add("open"); } else if (e.target.closest(".lb")) lb.classList.remove("open"); });
    addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("open"); });
  },
  clients() {
    const f = $("#ind"), g = $("#cgrid");
    const count = k => S.clients.filter(c => c.i === k).length;
    f.innerHTML = `<button class="on" data-k="all">${t("الكل", "All")} <i>${S.clients.length}</i></button>` + S.industries.map(n => `<button data-k="${n.k}">${n.n} <i>${count(n.k)}</i></button>`).join("");
    const draw = k => {
      g.innerHTML = S.clients.filter(c => k === "all" || c.i === k).map((c, i) => `
        <${c.p ? `a href="project.html#${c.p}"` : "div"} class="ctile reveal" style="transition-delay:${(i % 4) * .05}s">
          <img loading="lazy" src="${B}assets/clients/${c.f}.webp" alt="${esc(c.n)}"><b>${esc(c.n)}</b><span>${esc(c.s)}</span>${c.p ? `<em>${t("شوف المشروع", "View project")} ${svg("arrow", 2)}</em>` : ""}
        </${c.p ? "a" : "div"}>`).join("");
      observe(g);
    };
    f.onclick = e => { const b = e.target.closest("button"); if (!b) return; $$("button", f).forEach(x => x.classList.toggle("on", x === b)); draw(b.dataset.k); };
    const q = new URLSearchParams(location.search).get("ind") || location.hash.slice(1);
    const start = S.industries.some(n => n.k === q) ? q : "all";
    $$("button", f).forEach(x => x.classList.toggle("on", x.dataset.k === start));
    draw(start);
  }
};
function results() {
  const el = $("#results"); if (!el) return;
  el.innerHTML = S.results.map((r, i) => `
    <${r.p ? `a href="project.html#${r.p}"` : "div"} class="res reveal" style="transition-delay:${i * .1}s">
      <div class="res-top"><img src="${B}assets/clients/${r.f}.webp" alt=""><b>${esc(r.n)}</b></div>
      <div class="res-big">${esc(r.big)}</div><p>${esc(r.d)}</p>
    </${r.p ? "a" : "div"}>`).join("");
}
function homeWork() { const el = $("#homeWork"); if (el) el.innerHTML = S.projects.slice(0, 3).map(workCard).join(""); }
function servicesBrief() {
  const el = $("#svcBrief"); if (!el) return;
  el.innerHTML = S.services.map((s, i) => `<a class="srow reveal" href="services.html#svc-${i + 1}"><span>${String(i + 1).padStart(2, "0")}</span>${svg(s.ic)}<b>${esc(s.t)}</b>${s.isNew ? `<em class="newtag">${t("جديد", "New")}</em>` : ""}${svg("arrow", 2)}</a>`).join("");
}

/* ---------- motion ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; e.target.classList.add("in"); io.unobserve(e.target);
  $$(".cnt", e.target).forEach(c => {
    const to = +c.dataset.to, t0 = performance.now(), d = 1800;
    const f = t => { const p = Math.min((t - t0) / d, 1); c.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  });
}), { threshold: .14 });
function observe(root = document) { $$(".reveal:not(.in)", root).forEach(el => io.observe(el)); $$(".card", root).forEach(spot); }
function spot(c) { if (c._s) return; c._s = 1; c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }); }
function bindMag(root) {
  if (!fine || reduce) return;
  $$(".mag", root).forEach(b => {
    b.onpointermove = e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; };
    b.onpointerleave = () => b.style.transform = "";
  });
}
let ly = 0; const nav = $("#nav");
addEventListener("scroll", () => { const y = scrollY; nav.classList.toggle("hide", y > ly && y > 300 && !document.body.classList.contains("menu-open")); nav.classList.toggle("solid", y > 40); ly = y; }, { passive: true });

function orb() {
  const cv = $("#orb"); if (!cv) return;
  const ctx = cv.getContext("2d"); let W, H, R;
  const small = cv.dataset.size === "s", N = innerWidth < 700 ? 700 : (small ? 1100 : 1700), pts = [];
  for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i; pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r, n: Math.random() }); }
  const anchor = $("#orbAnchor"); let AX = null, AY = null;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); R = Math.min(W, H) * (W < 700 ? .42 : small ? .42 : .36);
    if (anchor) { const a = anchor.getBoundingClientRect(), c = cv.getBoundingClientRect(); AX = a.left - c.left + a.width / 2; AY = a.top - c.top + a.height / 2; R = a.width * .6; } };
  document.fonts && document.fonts.ready.then(size); setTimeout(size, 600);
  size(); addEventListener("resize", size);
  let mx = 0, my = 0, tx = 0, ty = 0, rot = 0, vis = true;
  addEventListener("pointermove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
  new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(cv);
  const cxr = +(cv.dataset.x || .5);
  const frame = t => {
    requestAnimationFrame(frame); if (!vis) return;
    mx += (tx - mx) * .04; my += (ty - my) * .04; rot += reduce ? 0 : .0018;
    ctx.clearRect(0, 0, W, H);
    const cx = AX ?? W * (W < 700 ? .5 : cxr), cy = AY ?? H * .47, ay = rot + mx * .8, ax = .35 + my * .5, ca = Math.cos(ay), sa = Math.sin(ay), cb = Math.cos(ax), sb = Math.sin(ax), tm = t * .001;
    for (const p of pts) {
      const wob = 1 + .06 * Math.sin(tm * 1.4 + p.y * 6 + p.n * 6);
      let x = p.x * ca - p.z * sa, z = p.x * sa + p.z * ca, y = p.y * cb - z * sb; z = p.y * sb + z * cb;
      const s = 2.8 / (2.8 - z), px = cx + x * R * wob * s, py = cy + y * R * wob * s, a = (z + 1.2) / 2.2, warm = p.n > .93;
      ctx.fillStyle = warm ? `rgba(255,181,71,${a * .95})` : `rgba(${92 + a * 80 | 0},242,${196 + a * 30 | 0},${a * .85})`;
      const sz = (warm ? 2.1 : 1.4) * s * (.6 + a * .6); ctx.fillRect(px, py, sz, sz);
    }
  };
  requestAnimationFrame(frame);
}

/* ---------- boot ---------- */
marquee(); homeWork(); servicesBrief(); results(); faq(); demoChat();
P[page] && P[page]();
academyTabs();
$$("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
observe(); bindMag(document); orb();
$$("h1 .w").forEach((w, i) => w.style.transitionDelay = (.12 + i * .09) + "s");
requestAnimationFrame(() => setTimeout(() => document.body.classList.add("ready"), 80));
}
