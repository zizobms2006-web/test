// Builds the Athar | أثر company profile: one self-contained HTML (A4 landscape, one section per page),
// then a PDF and a PNG screenshot of every page for review.
// Run: node athr/profile/build.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const OUT = path.join(HERE, 'out');
fs.mkdirSync(OUT, { recursive: true });
const dataUri = f => 'data:image/png;base64,' + fs.readFileSync(path.join(HERE, f)).toString('base64');
const LOGO = dataUri('athar-logo.png');      // gold, transparent
const EMBLEM = dataUri('athar-emblem.png');

// ------------------------------------------------------------------ thin-line gold icons (24 × 24)
const I = (d, extra = '') => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}${extra}</svg>`;
const ICON = {
  social: I('<path d="M4 5.5h11a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 15 14.5H9l-3.5 3v-3H4A1.5 1.5 0 0 1 2.5 13V7A1.5 1.5 0 0 1 4 5.5z"/><path d="M16.5 9.5H20a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 20 17.5h-1v2.5l-3-2.5h-3.5"/>'),
  brand: I('<path d="M12 2.8l6.2 6.2L12 21.2 5.8 9z"/><path d="M5.8 9h12.4M12 2.8v18.4M9 9l3 12.2M15 9l-3 12.2"/>'),
  video: I('<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M10 9.2v5.6l4.8-2.8z"/><path d="M2.5 8h19M6 5l-1.5 3M11 5l-1.5 3M16 5l-1.5 3"/>'),
  ads: I('<circle cx="11" cy="13" r="8.2"/><circle cx="11" cy="13" r="4.8"/><circle cx="11" cy="13" r="1.4"/><path d="M11 13l9-9M16.5 4h3.5v3.5"/>'),
  bot: I('<rect x="4" y="7" width="16" height="11" rx="3"/><path d="M12 7V4M10.5 3.5h3"/><circle cx="9" cy="12.5" r="1.2"/><circle cx="15" cy="12.5" r="1.2"/><path d="M9.5 15.5h5M8 18l-1.5 3"/>'),
  ai: I('<circle cx="12" cy="12" r="2.6"/><circle cx="4.5" cy="6" r="1.8"/><circle cx="19.5" cy="6" r="1.8"/><circle cx="4.5" cy="18" r="1.8"/><circle cx="19.5" cy="18" r="1.8"/><path d="M6 7.2l3.9 3.1M18 7.2l-3.9 3.1M6 16.8l3.9-3.1M18 16.8l-3.9-3.1M6.3 6h11.4M6.3 18h11.4"/>'),
  web: I('<rect x="2.5" y="4" width="15" height="11.5" rx="1.5"/><path d="M2.5 7.5h15"/><circle cx="5" cy="5.8" r=".4"/><circle cx="6.6" cy="5.8" r=".4"/><rect x="15" y="9" width="6.5" height="11" rx="1.5"/><path d="M17.3 18h2M7 15.5V19M5 19h7"/>'),
  training: I('<rect x="3" y="3.5" width="18" height="11" rx="1"/><path d="M12 14.5V18M8.5 21l3.5-3 3.5 3M6.5 11l3-3 2.5 2 4.5-4"/>'),
  team: I('<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="9.5" r="2.2"/><circle cx="19" cy="9.5" r="2.2"/><path d="M6.5 20c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6M1.5 18.5c0-2.5 1.6-4.3 3.5-4.3M22.5 18.5c0-2.5-1.6-4.3-3.5-4.3"/>'),
  results: I('<path d="M3 20.5h18"/><path d="M5.5 20.5v-5M10 20.5v-8M14.5 20.5v-6M19 20.5V7"/><path d="M4 11l5-5 4 3 6.5-6M16 3h3.5v3.5"/>'),
  spark: I('<path d="M12 2.5l1.8 5.7 5.7 1.8-5.7 1.8L12 17.5l-1.8-5.7L4.5 10l5.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'),
  pin: I('<path d="M12 21.5s7-6.6 7-12a7 7 0 0 0-14 0c0 5.4 7 12 7 12z"/><circle cx="12" cy="9.5" r="2.6"/>'),
  report: I('<path d="M6 2.5h9l4 4v15H6z"/><path d="M15 2.5v4h4M9 17v-3M12 17v-5M15 17v-2"/>'),
  sliders: I('<path d="M4 6h10M18 6h2M4 12h3M11 12h9M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
  clinic: I('<path d="M3.5 21V8.5L12 3l8.5 5.5V21z"/><path d="M12 9v7M8.5 12.5h7M3.5 21h17"/>'),
  food: I('<path d="M4 9h12v4a6 6 0 0 1-12 0z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H15.5M3 21h14M8 2.5c-1 1.3 1 2.2 0 3.5M12 2.5c-1 1.3 1 2.2 0 3.5"/>'),
  fashion: I('<path d="M12 7.5a2 2 0 1 0-2-2"/><path d="M12 7.5v1.5L2.5 16.5a1 1 0 0 0 .6 1.8h17.8a1 1 0 0 0 .6-1.8L12 9"/>'),
  estate: I('<path d="M2.5 11L12 3.5l9.5 7.5"/><path d="M5 9.5V20.5h14V9.5M10 20.5v-6h4v6"/>'),
  car: I('<path d="M3 16.5V13l2.2-5a2 2 0 0 1 1.8-1.2h10a2 2 0 0 1 1.8 1.2L21 13v3.5z"/><path d="M3 13h18"/><circle cx="7" cy="16.5" r="2"/><circle cx="17" cy="16.5" r="2"/>'),
  store: I('<path d="M5 8h14l-1 13H6z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>'),
  school: I('<path d="M12 4L1.5 9 12 14l10.5-5z"/><path d="M5.5 11v5c0 1.6 3 3 6.5 3s6.5-1.4 6.5-3v-5M21.5 9v6"/>'),
  more: I('<circle cx="12" cy="12" r="9"/><path d="M12 7.5v9M7.5 12h9"/>'),
  phone: I('<path d="M6.5 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2A17 17 0 0 1 4.5 5a2 2 0 0 1 2-2z"/>'),
  whatsapp: I('<path d="M3.5 20.5l1.3-4.2A9 9 0 1 1 8 19.3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a4.5 4.5 0 0 1-2.7-2.7l.8-1-1-2z"/>'),
  mail: I('<rect x="2.5" y="5" width="19" height="14" rx="1.5"/><path d="M3 6l9 7 9-7"/>'),
  facebook: I('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M15.5 8h-2a2 2 0 0 0-2 2v11M9 13h6"/>'),
  arrow: I('<path d="M20 12H4M10 6l-6 6 6 6"/>'),
};

// ------------------------------------------------------------------ the "athar" motif: a trace of steps + ripples
// Pairs of elongated marks along a curve (a trail of footsteps), ending in a ripple — the mark left behind.
function trail({ w, h, pts, n = 9, size = 1, rings = 4, opacity = 1, dotted = true }) {
  const [a, b, c, d] = pts;
  const bez = t => {
    const u = 1 - t;
    return [0, 1].map(k => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]);
  };
  let marks = '';
  for (let i = 0; i < n; i++) {
    const t = 0.04 + (i / (n - 1)) * 0.78;
    const [x, y] = bez(t), [x2, y2] = bez(t + 0.01);
    const ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
    const side = i % 2 ? 1 : -1, s = size * (0.55 + 0.45 * t);
    const op = (0.25 + 0.75 * t) * opacity;
    marks += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)}) translate(0 ${side * 9 * s})" opacity="${op.toFixed(2)}">
      <ellipse rx="${(7 * s).toFixed(1)}" ry="${(3.2 * s).toFixed(1)}" fill="none" stroke="#C99B45" stroke-width="1"/>
      <ellipse cx="${(9.5 * s).toFixed(1)}" rx="${(2.6 * s).toFixed(1)}" ry="${(2.4 * s).toFixed(1)}" fill="none" stroke="#C99B45" stroke-width="1"/></g>`;
  }
  const [ex, ey] = d;
  let ripples = '';
  for (let r = 1; r <= rings; r++)
    ripples += `<ellipse cx="${ex}" cy="${ey}" rx="${(14 * r * size).toFixed(1)}" ry="${(6 * r * size).toFixed(1)}" fill="none" stroke="#C99B45" stroke-width="${r === 1 ? 1.2 : .7}" opacity="${((1 - r / (rings + 1)) * opacity).toFixed(2)}"/>`;
  const path = `M${a} C${b} ${c} ${d}`;
  return `<svg class="trail" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${dotted ? `<path d="${path}" fill="none" stroke="#C99B45" stroke-width=".6" stroke-dasharray="1 6" opacity="${(.55 * opacity).toFixed(2)}"/>` : ''}
    ${marks}${ripples}<circle cx="${ex}" cy="${ey}" r="${2.6 * size}" fill="#ECD38F" opacity="${opacity}"/></svg>`;
}


// cover artwork: real footprints walking in from the corner and landing as a glowing mark
function footsteps() {
  const W = 1123, H = 794;                       // page in CSS px (96 dpi)
  const P = [[30, 800], [250, 720], [330, 470], [600, 330]];
  const bez = t => { const u = 1 - t; return [0, 1].map(k => u ** 3 * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t ** 3 * P[3][k]); };
  const SOLE = 'M0 -38 C14 -40 20 -24 17 -8 C15 6 10 14 11 26 C12 38 6 46 -2 46 C-10 46 -14 38 -12 28 C-10 16 -16 4 -16 -12 C-16 -28 -12 -37 0 -38 Z';
  const TOES = [[-8, -50, 6.2, 8], [2, -53, 4.3, 5], [9, -50, 3.6, 4.3], [14.5, -45, 3, 3.6], [18.5, -38, 2.5, 3]];
  const foot = (mirror, style) => `<g transform="scale(${mirror ? -1 : 1} 1)" ${style}>
      <path d="${SOLE}"/>${TOES.map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join('')}</g>`;
  const N = 9;
  let steps = '', dust = '';
  for (let i = 0; i < N; i++) {
    const t = 0.06 + (i / (N - 1)) * 0.9;
    const [x, y] = bez(t), [x2, y2] = bez(Math.min(1, t + .01));
    const ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI + 90;
    const k = i / (N - 1);                       // 0 = oldest, 1 = newest
    const side = i % 2 ? 1 : -1;
    const sc = 0.5 + 0.42 * k;
    const ox = Math.cos((ang) * Math.PI / 180) * 22 * side, oy = Math.sin((ang) * Math.PI / 180) * 22 * side;
    // old steps: faint outlines like prints in sand; new steps: solid gold
    const fillOp = Math.max(0, (k - .25) / .75) ** 1.2;
    const style = `fill="url(#fpGold)" fill-opacity="${fillOp.toFixed(2)}" stroke="#ECD38F" stroke-width="${(1.3 / sc).toFixed(2)}" stroke-opacity="${(.35 + .5 * (1 - fillOp)).toFixed(2)}" stroke-dasharray="${k < .35 ? '2 3' : 'none'}"`;
    const op = (.35 + .65 * k).toFixed(2);
    steps += `<g transform="translate(${(x + ox).toFixed(1)} ${(y + oy).toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${sc.toFixed(2)})" opacity="${op}">
      ${i === N - 1 ? `<g filter="url(#fpGlow)">${foot(side > 0, 'fill="#ECD38F" opacity=".7"')}</g>` : ''}
      ${foot(side > 0, style)}</g>`;
  }
  // gold dust drifting off the trail
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 70; i++) {
    const t = rnd(); const [x, y] = bez(t);
    const r = 40 + 90 * rnd();
    const a = rnd() * Math.PI * 2;
    dust += `<circle cx="${(x + Math.cos(a) * r * (0.3 + t)).toFixed(1)}" cy="${(y + Math.sin(a) * r * (0.3 + t)).toFixed(1)}" r="${(0.6 + 1.6 * rnd() * t).toFixed(2)}" fill="#ECD38F" opacity="${(0.15 + 0.6 * rnd() * t).toFixed(2)}"/>`;
  }
  // the landing mark: ripples around the last step
  const [ex, ey] = bez(.96);
  let rings = '';
  for (let r = 1; r <= 6; r++)
    rings += `<ellipse cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" rx="${(34 * r).toFixed(1)}" ry="${(15 * r).toFixed(1)}" transform="rotate(-18 ${ex.toFixed(1)} ${ey.toFixed(1)})" fill="none" stroke="#C99B45" stroke-width="${r === 1 ? 1.4 : .8}" opacity="${(0.75 - r * .11).toFixed(2)}"/>`;
  const path = `M${P[0]} C${P[1]} ${P[2]} ${P[3]}`;
  return `<svg class="fp" viewBox="0 0 ${W} ${H}" aria-hidden="true">
    <defs>
      <linearGradient id="fpGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ECD38F"/><stop offset=".55" stop-color="#C99B45"/><stop offset="1" stop-color="#9C7430"/></linearGradient>
      <radialGradient id="fpHalo"><stop offset="0" stop-color="#C99B45" stop-opacity=".28"/><stop offset="1" stop-color="#C99B45" stop-opacity="0"/></radialGradient>
      <filter id="fpGlow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    <ellipse cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" rx="260" ry="170" fill="url(#fpHalo)"/>
    ${rings}
    <path d="${path}" fill="none" stroke="#C99B45" stroke-width=".8" stroke-dasharray="1 7" stroke-linecap="round" opacity=".45"/>
    ${dust}${steps}
  </svg>`;
}

// grain as an SVG noise tile
const GRAIN = `url("${dataUri('grain-dark.png')}")`;
const GRAIN_LIGHT = `url("${dataUri('grain-light.png')}")`;

const TOTAL = 10;
const en = (t, cls = '') => `<span class="en ${cls}" dir="ltr" lang="en">${t}</span>`;
const ltr = t => `<bdi dir="ltr" class="ltr">${t}</bdi>`;

const head = (num, ar, enLabel, theme) => `
  <header class="head">
    <div class="num">${num}</div>
    <div class="ttl">
      ${en(enLabel, 'kicker')}
      <h2>${ar}</h2>
    </div>
  </header>`;
const foot = (n) => `
  <footer class="foot">
    <span class="fl">${en('ATHAR')} <i>|</i> أثر</span>
    <span class="fm">${en('Company Profile 2027')}</span>
    <span class="fr">${en(String(n).padStart(2, '0') + ' / ' + String(TOTAL).padStart(2, '0'))}</span>
  </footer>`;
const page = (cls, n, inner) => `<section class="page ${cls}" data-n="${n}">${inner}${n > 1 ? foot(n) : ''}</section>`;

// ------------------------------------------------------------------ pages
const P = [];

// 1 · cover
P.push(page('navy cover', 1, `
  <div class="cv-trail">${footsteps()}</div>
  <div class="cv-frame"></div>
  <div class="cv-top">
    ${en('Company Profile 2027', 'kicker')}
    ${en('Benghazi · Libya', 'kicker dim')}
  </div>
  <div class="cv-main">
    <img class="cv-logo" src="${LOGO}" alt="Athar">
    <div class="cv-words">
      <h1>أثر</h1>
      ${en('Athar', 'cv-en')}
      <div class="rule"></div>
      <p class="tagline">حلول تسويقية متكاملة تصنع أثرًا لا يُنسى</p>
      ${en('Integrated marketing solutions that leave a lasting mark', 'tag-en')}
    </div>
  </div>
  <div class="cv-bottom">
    ${en('Marketing · Creative · Advertising · Technology', 'kicker dim')}
  </div>`));

// 2 · about
P.push(page('paper about', 2, `
  ${head('01', 'من نحن', 'About Athar')}
  <div class="ab-grid">
    <div class="ab-lead">
      <p class="lead">أثر وكالة تسويق ليبية من بنغازي، نخدموا المشاريع في ليبيا كلها.</p>
      <p class="body">نجمعوا <b>الإبداع</b> و<b>الإعلانات</b> و<b>التقنية</b> تحت سقف واحد: من الفكرة والتصميم، للحملة الممولة، للبوت اللي يرد على زباينك، للموقع والتطبيق.</p>
      <p class="body">هدفنا بسيط: كل خطوة نديروها لعلامتك تخلّي أثر واضح… ويبان في النتائج.</p>
      ${en('A Libyan, full-service marketing agency from Benghazi — creativity, advertising and technology under one roof.', 'sub')}
    </div>
    <div class="ab-pillars">
      ${[['إبداع', 'Creativity', 'هوية، محتوى، تصوير وفيديو يشدّ العين.', ICON.brand],
         ['إعلانات', 'Advertising', 'حملات ممولة مستهدفة، تجيب زبون مش مشاهدة.', ICON.ads],
         ['تقنية', 'Technology', 'بوتات، ذكاء اصطناعي، مواقع وتطبيقات.', ICON.ai]]
        .map(([a, e, t, ic], i) => `<div class="pillar"><div class="pi-ic">${ic}</div><div class="pi-tx"><h3>${a}</h3>${en(e, 'mini')}<p>${t}</p></div><span class="pi-n">${en('0' + (i + 1))}</span></div>`).join('')}
    </div>
  </div>
  <blockquote class="ab-quote"><span>مش مجرد بوستات… نبنوا حضور يفرق.</span>${en('Not just posts — a presence that makes a difference.', 'sub')}</blockquote>
  <div class="ab-trail">${trail({ w: 600, h: 200, pts: [[20, 175], [190, 195], [300, 70], [540, 60]], n: 9, size: 1.5, rings: 4, opacity: .8 })}</div>`));

// 3 · vision, mission, values
P.push(page('navy vmv', 3, `
  ${head('02', 'رؤيتنا، رسالتنا وقيمنا', 'Vision · Mission · Values')}
  <div class="vm-grid">
    <div class="vm-card">
      ${en('Vision', 'kicker')}<h3>رؤيتنا</h3>
      <p>نكونوا الاسم الأول في ليبيا لما مشروع يبي يكبر ويوصل لناسه.</p>
    </div>
    <div class="vm-card">
      ${en('Mission', 'kicker')}<h3>رسالتنا</h3>
      <p>نعطوا كل مشروع ليبي، صغير ولا كبير، تسويق متكامل يجيب نتيجة حقيقية، بأدوات العصر وفهم للسوق المحلي.</p>
    </div>
  </div>
  <div class="values">
    ${en('Our values', 'kicker')}
    <div class="val-row">
      ${[['الوضوح', 'Transparency', 'نقولولك الصح، بالأرقام.'],
         ['الإتقان', 'Craft', 'تفاصيل مدروسة في كل شغلة.'],
         ['النتيجة', 'Results', 'نقيسوا كل شي ونحسّنوا عليه.'],
         ['الالتزام', 'Commitment', 'مواعيدنا كلمة.'],
         ['التجديد', 'Innovation', 'دايمًا مع الجديد في الذكاء الاصطناعي والأتمتة.']]
        .map(([a, e, t], i) => `<div class="val"><span class="val-n">${en('0' + (i + 1))}</span><h4>${a}</h4>${en(e, 'mini')}<p>${t}</p></div>`).join('')}
    </div>
  </div>`));

// 4 · why athar
const WHY = [
  ['فريق واحد لكل شي', 'One team for everything', 'من التصميم للإعلان للبرمجة، بدون ما تلف على أكثر من جهة.', ICON.team],
  ['عينّا على النتيجة', 'Results-focused', 'نشتغلوا على رسايل ومبيعات وحجوزات، مش لايكات وبس.', ICON.results],
  ['ذكاء اصطناعي وأتمتة', 'AI & automation', 'بوتات ووكلاء أذكياء يردوا ويتابعوا زباينك على مدار الساعة.', ICON.spark],
  ['نفهموا السوق الليبي', 'We know the Libyan market', 'اللهجة، الذوق، ومواسم السوق… نعرفوها من جوّا.', ICON.pin],
  ['تقارير واضحة', 'Clear reporting', 'تقرير دوري يوريك فلوسك وين مشت وشن جابت.', ICON.report],
  ['مرونة في الباقات', 'Flexible packages', 'نفصّلوا الخدمة على قد احتياجك وميزانيتك.', ICON.sliders],
];
P.push(page('paper why', 4, `
  ${head('03', 'ليش أثر؟', 'Why Athar')}
  <div class="why-grid">
    ${WHY.map(([a, e, t, ic], i) => `<div class="wy"><div class="why-top">${ic}<span class="why-n">${en('0' + (i + 1))}</span></div><h3>${a}</h3>${en(e, 'mini')}<p>${t}</p></div>`).join('')}
  </div>`));

// 5–6 · services
const SERV = [
  ['إدارة السوشيال ميديا والمحتوى', 'Social Media Management & Content', 'خطة محتوى، تصميم، كتابة ونشر منتظم… وصفحتك دايمًا حيّة.', ICON.social],
  ['الهوية البصرية والبراندنق', 'Branding & Visual Identity', 'شعار وهوية تعبّر عليك وتنحفظ من أول نظرة.', ICON.brand],
  ['ريلز، تصوير وفيديو', 'Reels, Photo & Video', 'تصوير وإنتاج ومونتاج يوقّف السكرول.', ICON.video],
  ['الإعلانات الممولة', 'Paid Ads · Facebook & Instagram', 'حملات مستهدفة تجيبلك زباين حقيقيين، مش مشاهدات وبس.', ICON.ads],
  ['بوتات واتساب وماسنجر والأتمتة', 'WhatsApp & Messenger Bots · Automation', 'رد آلي سريع، طلبات وحجوزات… حتى وانت راقد.', ICON.bot],
  ['وكلاء ذكاء اصطناعي وأنظمة CRM', 'AI Agents & CRM', 'نظام يتابع كل زبون من أول رسالة لآخر بيعة.', ICON.ai],
  ['مواقع، متاجر وتطبيقات', 'Websites, E-stores & Mobile Apps', 'موقع ولا متجر ولا تطبيق سريع وسهل، يبيع عنك.', ICON.web],
  ['تدريب الشركات', 'Corporate Training', 'ورش عملية لفريقك في التسويق والذكاء الاصطناعي.', ICON.training],
];
const servPage = (n, num, items, offset, theme) => page(`${theme} serv`, n, `
  ${head(num, 'خدماتنا', `Our services · ${offset === 0 ? '1 / 2' : '2 / 2'}`)}
  <div class="sv-grid">
    ${items.map(([a, e, t, ic], i) => `<article class="sv">
      <div class="sv-top"><span class="sv-n">${en(String(offset + i + 1).padStart(2, '0'))}</span>${ic}</div>
      ${en(e, 'sv-en')}
      <h3>${a}</h3>
      <p>${t}</p>
    </article>`).join('')}
  </div>`);
P.push(servPage(5, '04', SERV.slice(0, 4), 0, 'navy'));
P.push(servPage(6, '04', SERV.slice(4), 4, 'navy'));

// 7 · process
const STEPS = [
  ['نفهموك', 'Discovery', 'نسمعوا منك، وندرسوا مشروعك وجمهورك ومنافسينك.'],
  ['نخططوا', 'Strategy', 'خطة واضحة: أهداف، رسايل، قنوات وميزانية.'],
  ['نصمموا وننتجوا', 'Creation', 'محتوى وتصاميم وفيديوهات على مستوى.'],
  ['نطلقوا', 'Launch', 'ننشروا، ونشغّلوا الحملات والأنظمة.'],
  ['نطوّروا', 'Optimize', 'نقيسوا ونحللوا ونحسّنوا كل شهر.'],
];
P.push(page('paper proc', 7, `
  ${head('05', 'كيف نشتغلوا', 'How we work')}
  <div class="pr-wrap">
    <svg class="pr-line" viewBox="0 0 257 60" aria-hidden="true">
      <path d="M257 12 L245.0 14 C218.7 14 218.7 30 192.4 30 C166.1 30 166.1 14 139.8 14 C113.5 14 113.5 30 87.2 30 C60.9 30 60.9 14 34.6 14 L0 18" fill="none" stroke="#C99B45" stroke-width=".3" stroke-dasharray=".6 2.2" stroke-linecap="round"/>
    </svg>
    <div class="pr-steps">
      ${STEPS.map(([a, e, t], i) => `<div class="st">
        <div class="st-dot"><span>${en('0' + (i + 1))}</span></div>
        ${en(e, 'st-en')}
        <h3>${a}</h3>
        <p>${t}</p>
      </div>`).join('')}
    </div>
  </div>
  <p class="pr-note">خطوات واضحة، وانت معانا في كل مرحلة. ${en('Clear steps — and you are with us at every stage.', 'sub inline')}</p>`));

// 8 · industries
const IND = [
  ['العيادات والمراكز الطبية', 'Clinics & medical centers', ICON.clinic],
  ['المطاعم والكافيهات', 'Restaurants & cafés', ICON.food],
  ['الأزياء والتجميل', 'Fashion & beauty', ICON.fashion],
  ['العقارات', 'Real estate', ICON.estate],
  ['معارض السيارات', 'Car showrooms', ICON.car],
  ['المتاجر الإلكترونية', 'Online stores', ICON.store],
  ['مراكز التدريب', 'Training centers', ICON.school],
];
P.push(page('navy ind', 8, `
  ${head('06', 'القطاعات اللي نخدموها', 'Industries we serve')}
  <div class="in-grid">
    ${IND.map(([a, e, ic]) => `<div class="in">${ic}<h3>${a}</h3>${en(e, 'mini')}</div>`).join('')}
    <div class="in in-more">${ICON.more}<h3>ومجالك أنت؟</h3>${en('Your industry? Let’s talk.', 'mini')}</div>
  </div>`));

// 10 · packages
const PKG = [
  ['انطلاقة', 'Start', 'لمشروع يبي يبدا صح.', ['إدارة فيسبوك وانستقرام', 'تصاميم ومحتوى شهري', 'تقرير شهري مختصر']],
  ['نمو', 'Growth', 'لمشروع يبي يوسّع ويبيع أكثر.', ['كل اللي في «انطلاقة»', 'ريلز وتصوير فيديو', 'إدارة الإعلانات الممولة', 'رد آلي أساسي على الرسايل']],
  ['أثر برو', 'Athar Pro', 'حل متكامل لعلامة تبي تتصدّر.', ['كل اللي في «نمو»', 'هوية بصرية أو تطويرها', 'بوت ذكي ونظام CRM', 'موقع أو متجر إلكتروني', 'مدير حساب مخصص']],
  ['على مقاسك', 'Custom', 'اختار الخدمات اللي تبيها بس.', ['أي خدمة من خدماتنا', 'تدريب لفريقك', 'مشاريع لمرة وحدة']],
];
P.push(page('navy pkg', 9, `
  ${head('07', 'الباقات', 'Packages')}
  <div class="pk-grid">
    ${PKG.map(([a, e, t, li], i) => `<div class="pk ${i === 2 ? 'pk-hi' : ''}">
      ${en(e, 'pk-en')}
      <h3>${a}</h3>
      <p class="pk-t">${t}</p>
      <ul>${li.map(x => `<li>${x}</li>`).join('')}</ul>
    </div>`).join('')}
  </div>
  <div class="pk-cta">
    <div><b>تواصل معنا لعرض سعر مخصص</b>${en('Contact us for a tailored quote', 'sub inline')}</div>
    <div class="pk-ph">${ICON.whatsapp}${ltr('+218 91 555 1207')}</div>
  </div>`));

// 11 · contact / back cover
P.push(page('navy back', 10, `
  <div class="bk-trail">${trail({ w: 900, h: 400, pts: [[890, 380], [640, 390], [560, 140], [260, 120]], n: 10, size: 1.6, rings: 5, opacity: .75 })}</div>
  <div class="bk-grid">
    <div class="bk-cta">
      ${en('Let’s talk', 'kicker')}
      <h2>خلّي أثرك يبان.</h2>
      ${en('Let’s leave a mark — together.', 'bk-en')}
      <p>كلمنا، ونبداو بجلسة نفهموا فيها مشروعك.</p>
    </div>
    <div class="bk-info">
      <div class="ci">${ICON.whatsapp}<div><small>واتساب واتصال ${en('WhatsApp & calls', 'cl')}</small>${ltr('+218 91 555 1207')}</div></div>
      <div class="ci">${ICON.mail}<div><small>البريد ${en('Email', 'cl')}</small>${ltr('info@athar-media.com.ly')}</div></div>
      <div class="ci">${ICON.facebook}<div><small>فيسبوك ${en('Facebook', 'cl')}</small>${ltr('facebook.com/athrmedia.ly')}</div></div>
      <div class="ci">${ICON.pin}<div><small>العنوان ${en('Address', 'cl')}</small><span>بنغازي، الدقادوستا، خلف مصحة بنغازي التخصصي</span>${en('Dakadosta, behind Benghazi Specialized Clinic, Benghazi, Libya', 'addr-en')}</div></div>
    </div>
  </div>
  <div class="bk-logo"><img src="${LOGO}" alt="Athar"><p class="tagline sm">حلول تسويقية متكاملة تصنع أثرًا لا يُنسى</p></div>`));

// ------------------------------------------------------------------ styles
const CSS = `
@page { size: 297mm 210mm; margin: 0 }
:root{
  --gold:#C99B45; --gold-l:#ECD38F; --navy:#0E1121; --navy-2:#1A1F38; --paper:#F7F3EA;
  --ink:#0E1121; --mute-d:#A7A9B8; --mute-l:#6E6A60; --line-d:rgba(201,155,69,.35); --line-l:rgba(14,17,33,.14);
  --ar:"Cairo",Tahoma,sans-serif; --serif:"Playfair Display",Georgia,serif; --sans:"Manrope","Helvetica Neue",Arial,sans-serif;
  --mx:20mm; --my:16mm;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#555;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:var(--ar);direction:rtl}
.page{width:297mm;height:210mm;position:relative;overflow:hidden;break-after:page;padding:var(--my) var(--mx) 24mm}
.page:last-child{break-after:auto}
@media screen{ .page{margin:0 auto 10mm;box-shadow:0 10px 40px rgba(0,0,0,.4)} body{padding:10mm 0} }
.navy{background:radial-gradient(120% 90% at 85% 10%, var(--navy-2) 0%, var(--navy) 60%) ,var(--navy);color:#F2EFE8}
.navy::before{content:"";position:absolute;inset:0;background-image:${GRAIN};background-size:256px 256px;image-rendering:pixelated;pointer-events:none}
.paper{background:var(--paper);color:var(--ink)}
.paper::before{content:"";position:absolute;inset:0;background-image:${GRAIN_LIGHT};background-size:256px 256px;image-rendering:pixelated;pointer-events:none}
.page > *{position:relative;z-index:1}
.en{font-family:var(--sans);direction:ltr;unicode-bidi:isolate;display:block}
.en.inline,.mini.inline{display:inline}
.ltr{font-family:var(--sans);direction:ltr;unicode-bidi:isolate;letter-spacing:.02em}
.kicker{font-size:8.5pt;letter-spacing:.32em;text-transform:uppercase;color:var(--gold);font-weight:600;text-align:right}
.kicker.dim{color:var(--mute-d);font-weight:500}
.mini{font-size:8pt;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);font-weight:600;text-align:right;margin-top:1.2mm}
.paper .mini{color:#9A7430}
.sub{font-size:9.5pt;color:var(--mute-d);text-align:right;margin-top:3mm;font-style:italic;font-family:var(--serif)}
.paper .sub{color:var(--mute-l)}
.ic{width:9mm;height:9mm;fill:none;stroke:var(--gold);stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round;flex:none}
.rule{width:28mm;height:.35mm;background:var(--gold)}

/* section header: big outlined number + titles */
.head{display:flex;align-items:flex-end;justify-content:space-between;gap:10mm;padding-bottom:5mm;border-bottom:.3mm solid var(--line-d);margin-bottom:9mm;direction:rtl}
.paper .head{border-bottom-color:var(--line-l)}
.head .ttl h2{font-weight:800;font-size:30pt;line-height:1.15;margin-top:1.5mm}
.head .num{order:2;font-family:var(--serif);font-style:italic;font-weight:400;font-size:66pt;line-height:.8;color:transparent;-webkit-text-stroke:.35mm var(--gold);direction:ltr}

/* footer */
.foot{position:absolute;right:var(--mx);left:var(--mx);bottom:9mm;display:flex;justify-content:space-between;align-items:center;border-top:.25mm solid var(--line-d);padding-top:3mm;font-size:8pt;z-index:2}
.paper .foot{border-top-color:var(--line-l)}
.foot .en{display:inline;letter-spacing:.24em;font-size:7.5pt;color:var(--gold);font-weight:600}
.foot .fl{font-weight:700;color:var(--gold)} .foot i{font-style:normal;opacity:.5;margin:0 1.5mm}
.foot .fm .en{color:var(--mute-d);font-weight:500} .paper .foot .fm .en{color:var(--mute-l)}

/* ---------- cover */
.cover{padding:0}
.cv-frame{position:absolute;inset:10mm;border:.3mm solid var(--line-d)}
.cv-trail{position:absolute;inset:0;z-index:0}
.cv-trail .fp{position:absolute;inset:0;width:100%;height:100%}
.cv-trail svg,.ab-trail svg,.bk-trail svg{width:100%;height:100%}
.cv-top{position:absolute;top:18mm;right:22mm;left:22mm;display:flex;justify-content:space-between}
.cv-top .en{display:inline}
.cv-main{position:absolute;top:44mm;right:22mm;width:150mm;display:flex;flex-direction:column;align-items:flex-start}
.cv-logo{width:64mm;height:auto;margin-bottom:10mm}
.cv-words h1{font-weight:900;font-size:86pt;line-height:.95;color:var(--gold-l)}
.cv-en{font-family:var(--serif);font-style:italic;font-size:30pt;color:var(--gold);text-align:right;margin:2mm 0 7mm}
.cv-words .rule{margin-bottom:6mm}
.tagline{font-weight:600;font-size:17pt;line-height:1.5;color:#F2EFE8}
.tag-en{font-family:var(--serif);font-style:italic;font-size:11pt;color:var(--mute-d);text-align:right;margin-top:2mm}
.cv-bottom{position:absolute;bottom:18mm;right:22mm;left:22mm;display:flex;justify-content:space-between;align-items:flex-end}
.cv-bottom .en{display:inline}
.cv-year .en{font-family:var(--serif);font-size:44pt;color:transparent;-webkit-text-stroke:.3mm var(--gold);line-height:.8}

/* ---------- about */
.ab-grid{display:grid;grid-template-columns:1.15fr 1fr;gap:16mm}
.lead{font-weight:800;font-size:21pt;line-height:1.45;margin-bottom:6mm}
.body{font-size:12pt;line-height:1.9;color:#2b2e40;margin-bottom:3mm}
.body b{color:#9A7430;font-weight:700}
.ab-pillars{display:grid;gap:4mm;align-content:start}
.pillar{display:flex;gap:5mm;align-items:flex-start;padding:5mm 0;border-bottom:.25mm solid var(--line-l);position:relative}
.pillar:first-child{border-top:.25mm solid var(--line-l)}
.pi-ic .ic{width:11mm;height:11mm}
.pi-tx h3{font-size:15pt;font-weight:800;line-height:1.2}
.pi-tx p{font-size:10.5pt;color:#3c3f52;margin-top:1.5mm;line-height:1.6}
.pi-n{position:absolute;left:0;top:5mm}
.pi-n .en{font-family:var(--serif);font-style:italic;font-size:14pt;color:#B9A27A}
.ab-quote{position:absolute;right:var(--mx);bottom:30mm;width:150mm;border-right:.6mm solid var(--gold);padding-right:6mm}
.ab-quote span{font-weight:800;font-size:16pt;color:var(--ink)}
.ab-quote .sub{margin-top:1mm}
.ab-trail{position:absolute;left:14mm;bottom:22mm;width:105mm;height:36mm;opacity:.9}

/* ---------- vision / mission / values */
.vm-grid{display:grid;grid-template-columns:1fr 1fr;gap:10mm;margin-bottom:10mm}
.vm-card{padding:7mm 8mm;border:.3mm solid var(--line-d);background:linear-gradient(160deg,rgba(201,155,69,.08),rgba(201,155,69,0) 60%)}
.vm-card h3{font-size:19pt;font-weight:800;color:var(--gold-l);margin:1.5mm 0 2.5mm}
.vm-card p{font-size:13pt;line-height:1.75}
.val-row{display:grid;grid-template-columns:repeat(5,1fr);gap:0;margin-top:4mm;border-top:.3mm solid var(--line-d)}
.val{padding:5mm 4mm 0 4mm;border-left:.3mm solid var(--line-d)}
.val:last-child{border-left:0}
.val-n .en{font-family:var(--serif);font-style:italic;font-size:13pt;color:var(--gold);text-align:right}
.val h4{font-size:14pt;font-weight:800;margin-top:2mm}
.val p{font-size:10pt;line-height:1.65;color:#D6D4DE;margin-top:2mm}

/* ---------- why */
.why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:.3mm solid var(--line-l)}
.wy{padding:6mm 6mm 6mm 6mm;border-bottom:.3mm solid var(--line-l);border-left:.3mm solid var(--line-l);min-height:63mm}
.wy:nth-child(3n){border-left:0}
.why-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:4mm}
.why-top .ic{width:10mm;height:10mm}
.why-n .en{font-family:var(--serif);font-style:italic;font-size:16pt;color:#B9A27A}
.wy h3{font-size:16pt;font-weight:800;line-height:1.3}
.wy p{font-size:11pt;line-height:1.75;color:#3c3f52;margin-top:2.5mm}

/* ---------- services */
.sv-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6mm}
.sv{border:.3mm solid var(--line-d);padding:8mm 7mm 8mm;height:121mm;display:flex;flex-direction:column;position:relative;background:linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,0))}
.sv::after{content:"";position:absolute;top:-.3mm;right:-.3mm;width:14mm;height:.6mm;background:var(--gold)}
.sv-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:auto}
.sv-top .ic{width:14mm;height:14mm}
.sv-n .en{font-family:var(--serif);font-style:italic;font-size:40pt;line-height:.8;color:transparent;-webkit-text-stroke:.25mm var(--gold)}
.sv-en{font-size:8pt;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);font-weight:600;text-align:right;margin-top:10mm;line-height:1.6;padding-top:5mm;border-top:.25mm solid var(--line-d)}
.sv h3{font-size:16pt;font-weight:800;line-height:1.35;margin-top:2mm;color:#fff}
.sv p{font-size:11pt;line-height:1.75;color:#C9C8D3;margin-top:3.5mm}

/* ---------- process */
.pr-wrap{position:relative;margin-top:20mm}
.pr-line{position:absolute;top:0;right:0;width:257mm;height:60mm}
.pr-steps{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:6mm}
.st{text-align:right;padding-top:2mm}
.st:nth-child(odd){margin-top:0}.st:nth-child(even){margin-top:16mm}
.st-dot{width:24mm;height:24mm;border-radius:50%;border:.3mm solid var(--gold);display:grid;place-items:center;background:var(--paper);margin-bottom:6mm;box-shadow:0 0 0 1.6mm var(--paper),0 0 0 1.9mm rgba(201,155,69,.35);margin-right:2mm}
.st-dot .en{font-family:var(--serif);font-style:italic;font-size:17pt;color:#9A7430}
.st-en{font-size:8pt;letter-spacing:.22em;text-transform:uppercase;color:#9A7430;font-weight:700;text-align:right}
.st h3{font-size:17pt;font-weight:800;margin-top:1mm}
.st p{font-size:11pt;line-height:1.7;color:#3c3f52;margin-top:2mm}
.pr-note{position:absolute;right:var(--mx);bottom:28mm;font-size:12pt;font-weight:700}
.pr-note .sub{margin-right:3mm;font-weight:400}

/* ---------- industries */
.in-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5mm}
.in{border:.3mm solid var(--line-d);padding:7mm 6mm;min-height:50mm;display:flex;flex-direction:column;justify-content:flex-end;gap:1mm;position:relative}
.in .ic{position:absolute;top:6mm;right:6mm;width:12mm;height:12mm}
.in h3{font-size:14pt;font-weight:800;line-height:1.35}
.in-more{background:var(--gold);border-color:var(--gold);color:var(--navy)}
.in-more .ic{stroke:var(--navy)} .in-more .mini{color:var(--navy)}

/* ---------- portfolio placeholder */
.pf-flag{position:absolute;bottom:27mm;left:var(--mx);font-size:9pt;color:#9A7430;border:.3mm dashed #9A7430;padding:1.5mm 4mm;border-radius:10mm}
.pf-flag .en{display:inline;font-weight:800;letter-spacing:.2em;font-size:8pt}
.pf-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;grid-template-rows:52mm 52mm;gap:5mm}
.pf1{grid-row:1 / span 2}
.pf2{grid-column:span 2}
.pf{display:flex;flex-direction:column;gap:2mm}
.pf-in{flex:1;border:.35mm dashed #B9A27A;background:repeating-linear-gradient(135deg,rgba(201,155,69,.06) 0 4mm,rgba(201,155,69,0) 4mm 8mm);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.5mm;color:#9A7430;font-weight:700;font-size:11pt}
.pf-in .ic{stroke:#B9A27A;width:10mm;height:10mm}
.pf-in .mini{text-align:center;margin:0}
.pf figcaption .mini{color:var(--mute-l);font-weight:500;margin:0}

/* ---------- packages */
.pk-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5mm}
.pk{border:.3mm solid var(--line-d);padding:8mm 7mm;height:100mm}
.pk-hi{background:linear-gradient(170deg,rgba(201,155,69,.18),rgba(201,155,69,.04));border-color:var(--gold)}
.pk-en{font-family:var(--serif);font-style:italic;font-size:15pt;color:var(--gold);text-align:right}
.pk h3{font-size:21pt;font-weight:900;color:var(--gold-l);line-height:1.2;margin-top:1mm}
.pk-t{font-size:10.5pt;color:#D6D4DE;margin:2mm 0 5mm;padding-bottom:4mm;border-bottom:.25mm solid var(--line-d)}
.pk ul{list-style:none;display:grid;gap:2.4mm}
.pk li{font-size:11pt;padding-right:5mm;position:relative;line-height:1.5}
.pk li::before{content:"";position:absolute;right:0;top:2.3mm;width:2.2mm;height:.3mm;background:var(--gold)}
.pk-cta{position:absolute;right:var(--mx);left:var(--mx);bottom:27mm;display:flex;justify-content:space-between;align-items:center;background:var(--gold);color:var(--navy);padding:5mm 8mm}
.pk-cta b{font-size:15pt;font-weight:800}
.pk-cta .sub{color:var(--navy);margin-right:4mm;font-size:10pt}
.pk-ph{display:flex;align-items:center;gap:3mm;font-size:14pt;font-weight:700}
.pk-ph .ic{stroke:var(--navy);width:8mm;height:8mm}

/* ---------- back cover */
.back{padding:0}
.bk-trail{position:absolute;right:6mm;top:84mm;width:48%;height:52mm;opacity:.85}
.bk-grid{position:absolute;top:26mm;right:22mm;left:22mm;display:grid;grid-template-columns:1fr 1fr;gap:16mm}
.bk-cta h2{font-weight:900;font-size:44pt;line-height:1.15;color:var(--gold-l);margin-top:3mm}
.bk-en{font-family:var(--serif);font-style:italic;font-size:17pt;color:var(--gold);text-align:right;margin-top:2mm}
.bk-cta p{font-size:13pt;margin-top:8mm;color:#E2E0E8}
.bk-info{display:grid;gap:5mm;align-content:start;padding-top:6mm}
.ci{display:flex;gap:5mm;align-items:flex-start;padding-bottom:4.5mm;border-bottom:.25mm solid var(--line-d)}
.ci .ic{width:9mm;height:9mm;margin-top:1mm}
.ci small{display:block;font-size:9.5pt;color:var(--gold-l);margin-bottom:1.2mm;font-weight:600}
.ci small .cl{display:inline;font-size:7.5pt;letter-spacing:.2em;text-transform:uppercase;color:var(--mute-d);font-weight:500;margin-right:2.5mm}
.ci .ltr{font-size:15pt;font-weight:600;color:#fff;display:inline-block}
.ci span{font-size:12pt;font-weight:600}
.addr-en{font-size:9pt;color:var(--mute-d);text-align:right;margin-top:1mm}
.bk-logo{position:absolute;right:22mm;left:22mm;bottom:28mm;display:flex;align-items:flex-end;justify-content:space-between;border-top:.3mm solid var(--line-d);padding-top:7mm}
.bk-logo img{width:46mm}
.tagline.sm{font-size:12pt;color:var(--gold-l)}
`;

const HTML = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>Athar | أثر — Company Profile 2027</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,500&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>
${P.join('\n')}
</body>
</html>`;

fs.writeFileSync(path.join(OUT, 'athar-company-profile.html'), HTML);

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1123, height: 794 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(OUT, 'athar-company-profile.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.emulateMedia({ media: 'print' });
  await p.pdf({ path: path.join(OUT, 'Athar-Company-Profile-2027.pdf'), width: '297mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
  // overflow audit: anything spilling past its page, or text clipped in its box
  const issues = await p.evaluate(() => {
    const out = [];
    document.querySelectorAll('.page').forEach(pg => {
      const R = pg.getBoundingClientRect();
      pg.querySelectorAll('h1,h2,h3,h4,p,li,.en,.ltr,span,small,b,figcaption').forEach(el => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        if (r.right > R.right + 1 || r.left < R.left - 1 || r.bottom > R.bottom + 1) out.push(`p${pg.dataset.n}: ${el.tagName}.${el.className} "${el.textContent.trim().slice(0, 30)}" outside page`);
        if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible') out.push(`p${pg.dataset.n}: clipped "${el.textContent.trim().slice(0, 30)}"`);
      });
      const foot = pg.querySelector('.foot');
      if (foot) {
        const fr = foot.getBoundingClientRect();
        pg.querySelectorAll(':scope > *:not(.foot):not(.cv-trail):not(.bk-trail):not(.ab-trail)').forEach(el => {
          const r = el.getBoundingClientRect();
          if (r.height && r.bottom > fr.top + 1) out.push(`p${pg.dataset.n}: ${el.className} overlaps footer by ${(r.bottom - fr.top).toFixed(1)}px`);
        });
      }
    });
    return out;
  });
  console.log(issues.length ? issues.join('\n') : 'no overflow found');
  await b.close();
})();
