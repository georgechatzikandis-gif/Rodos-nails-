/* ==========================================================
   MAG Nails & Beauty Shop — interactions & animations
   ========================================================== */

/* ---- EDIT YOUR SALON DETAILS HERE ---- */
const CONFIG = {
  treatwell: "https://www.treatwell.gr/katasthma/mag-nails-beauty-shop/", // all bookings go here
  eshop: "http://ritzy-nails-greece.gr",  // online shop for products
  review: "https://search.google.com/local/writereview?placeid=ChIJ-1dP485hlRQRLVePoJoS4gE", // Google "write a review"
  phones: ["+30 22410 69344", "+30 6955 36 9825"], // landline, mobile
  whatsapp: "+30 6955 36 9825",
  email: "",                           // leave empty to hide it
  instagram: "https://www.instagram.com/mag_nails_beautyshop/",
  address: "Alexandrou Papadiamanti 4<br>Rhodes, Greece",
  timeZone: "Europe/Athens",           // the live "open now" status uses the salon's local time
  hours: [ // Monday first; [open, close] in 24h time, or null when closed
    ["Monday",    ["09:00", "20:00"]],
    ["Tuesday",   ["09:00", "20:00"]],
    ["Wednesday", ["09:00", "20:00"]],
    ["Thursday",  ["09:00", "20:00"]],
    ["Friday",    ["09:00", "20:00"]],
    ["Saturday",  ["09:00", "20:00"]],
    ["Sunday",    null],
  ],
};

/* ---- Client reviews (copied from Google & Treatwell) ---- */
const REVIEWS = [
  { name: "Florans Hadzhieva", src: "Google", text: "I want to express how happy I am about my experience with this studio. It has been almost 1.5 months later since I did my gellac manicure and the nails just …" },
  { name: "Treatwell reviewer", src: "Treatwell", text: "Εξαιρετική η Εμιλυ ! Δεν έχω να προσθέσω κάτι , τελειοποιεί και την παραμικρή λεπτομέρεια ! Πολύ ευγενικό κορίτσι επίσης" },
  { name: "Rebeka Elekes", src: "Google", text: "Really happy with my nails, the quality is always so good and they last really well. The girls working there are so lovely and friendly, and they always make …" },
  { name: "Treatwell reviewer", src: "Treatwell", text: "Είχε χαλάσει ένα νύχι μου απ την Αθήνα που είχα πάει και μου το έφτιαξαν πολύ καλά" },
  { name: "Gabriella Somi", src: "Google", text: "Absolutely amazing staff! They are neat and super service oriented. Without a doubt the best pedicure I've ever had...The owner served me coffee and water and is so nice!…" },
  { name: "Treatwell reviewer", src: "Treatwell", text: "Όπως κάθε φορά το αποτέλεσμα ήταν άριστο !Η Ιρίνα είναι καταπληκτική 💕💕" },
  { name: "Eva Tzitzou", src: "Google", text: "Το μαγαζί είναι πραγματικά top! Έκανα manicure με gel σε μεσαίου μήκους νύχια, pedicure και σχήμα φρυδιών σε ένα …" },
  { name: "Anek", src: "Google", text: "Great service and amazing staff! 🥰 I’ve got exactly what I imagined! Thank you Emily for such a great job! Very talented 🌸 I will come back again for sure 🤗" },
  { name: "Christiana Kourtali", src: "Google", text: "Οι κοπέλες ευγενέστατες, τέλεια ατμόσφαιρα. Το καλύτερο Lash lift με διαφορά, τα νύχια ακόμη και σε πολύ κοντό τέλεια. Όλα θετικά γι’αυτο το μαγαζί. Θα το ξανά π…" },
  { name: "Treatwell reviewer", src: "Treatwell", text: "Όλα τέλεια" },
  { name: "Γεωργιαννα Διακοπαναγιωτη", src: "Google", text: "Υπέροχη δουλειά,εξυπηρετικές όλες οι κοπέλες και εδιαθετες με υπέροχο και γαλήνιο κλίμα!!!! 🙏🏼Αξίζειι να πάτε,δεν θα το κετανιώσετε" },
  { name: "Polina Strati", src: "Google", text: "Τα κοριτσια είναι επαγγελματίες και γνωρίζουν πολύ καλά το αντικείμενό τους. Πολύ καθαρό και καλαίσθητο, όλα τα μέτρα τη…" },
  { name: "Thalia Xatzistrati", src: "Google", text: "Πολύ όμορφος και καθαρός χώρος! Η κοπέλα ήταν εξαιρετική, πολύ ευγενική και προσεκτική στη δουλειά της, με …" },
  { name: "fani pokkia", src: "Google", text: "Καλή δουλειά και ευχάριστο περιβάλλον!…" },
  { name: "Svetlana M.", src: "Google", text: "I recently visited this salon for a French manicure and pedicure, and it was the best experience I've ever had! ❤❤❤❤The quality of both the manicure and …" },
  { name: "Popi Pampali", src: "Google", text: "Εξαιρετική εμπειρία! Ο χώρος είναι καθαρός, προσεγμένος και πολύ φιλόξενος. Η εξυπηρέτηση άψογη και το αποτέλεσμα στα νύχια μου πραγματικά εντυπωσιακό – μεγάλη …" },
  { name: "4aHoliday Ltd", src: "Google", text: "⭐️⭐️⭐️⭐️⭐️" },
  { name: "Ivelina Beneva", src: "Google", text: "Adorable, cozy, friendly nails salon with the most calmly and relaxed atmosphere ever. The owner Mariana and her staff treated me as a princess and I really enjoyed the time …" },
  { name: "Kristian Dimitrov", src: "Google", text: "⭐️⭐️⭐️⭐️⭐️" },
  { name: "Frida Lindström", src: "Google", text: "Been trying several different places around Rhodes but this is definitely the best one! …" },
  { name: "Zoi Parsalidou", src: "Google", text: "⭐️⭐️⭐️⭐️⭐️" },
];

/* ---- Our work: photos and videos from the studio (files in assets/work) ---- */
const WORK = [
  { img: "assets/work/p07.jpg", w: 1000, h: 1776, alt: "Deep red cat-eye gel nails" },
  { video: "assets/work/v10.mp4", poster: "assets/work/v10.jpg", w: 720, h: 1280, alt: "Soft pink short nails" },
  { img: "assets/work/p09.jpg", w: 1000, h: 1776, alt: "Milky almond French manicure" },
  { video: "assets/work/v11.mp4", poster: "assets/work/v11.jpg", w: 720, h: 1280, alt: "Burgundy almond nails" },
  { img: "assets/work/p08.jpg", w: 1000, h: 1192, alt: "Red cat-eye nails on both hands" },
  { img: "assets/work/p01.jpg", w: 1000, h: 1086, alt: "Nude almond gel nails" },
  { video: "assets/work/v01.mp4", poster: "assets/work/v01.jpg", w: 720, h: 1280, alt: "Manicure in progress at the studio" },
  { img: "assets/work/p02.jpg", w: 1000, h: 1777, alt: "Hand-painted cartoon nail art" },
  { video: "assets/work/v05.mp4", poster: "assets/work/v05.jpg", w: 720, h: 1280, alt: "Nude almond nails with gold details" },
  { img: "assets/work/p03.jpg", w: 1000, h: 1777, alt: "Almond French manicure" },
  { video: "assets/work/v06.mp4", poster: "assets/work/v06.jpg", w: 720, h: 1280, alt: "Green holographic nails" },
  { img: "assets/work/p04.jpg", w: 1000, h: 1333, alt: "Ivory nails with gold starfish nail art" },
  { video: "assets/work/v02.mp4", poster: "assets/work/v02.jpg", w: 720, h: 1280, alt: "Shaping long almond nails" },
  { img: "assets/work/p05.jpg", w: 1000, h: 1777, alt: "Natural, clean manicure" },
  { video: "assets/work/v04.mp4", poster: "assets/work/v04.jpg", w: 720, h: 1280, alt: "Black glitter and nude nails" },
  { img: "assets/work/p06.jpg", w: 1000, h: 1508, alt: "Purple chrome nails" },
  { video: "assets/work/v08.mp4", poster: "assets/work/v08.jpg", w: 720, h: 1280, alt: "Glitter gel colours" },
  { video: "assets/work/v03.mp4", poster: "assets/work/v03.jpg", w: 720, h: 1280, alt: "Dark chrome nails" },
  { video: "assets/work/v07.mp4", poster: "assets/work/v07.jpg", w: 720, h: 1280, alt: "Applying gel colour" },
  { video: "assets/work/v09.mp4", poster: "assets/work/v09.jpg", w: 720, h: 1280, alt: "Nail preparation with an e-file" },
];

/* ---- Brows & lashes results (files in assets/brows)
   tags: "tattoo" = permanent brows, "ba" = before & after, "lash" = lash lift / lamination ---- */
const BROWS = [
  { img: "assets/brows/b19.jpg", w: 1000, h: 1250, tags: ["tattoo", "ba"], alt: "Powder brows, before and after" },
  { video: "assets/brows/v02.mp4", poster: "assets/brows/v02.jpg", w: 720, h: 1280, tags: ["tattoo"], alt: "Powder brows close-up" },
  { img: "assets/brows/b17.jpg", w: 1000, h: 1000, tags: ["ba"], alt: "Brow lamination, before and after" },
  { img: "assets/brows/b18.jpg", w: 1000, h: 1250, tags: ["tattoo"], alt: "Healed powder brows, close-up" },
  { video: "assets/brows/v01.mp4", poster: "assets/brows/v01.jpg", w: 720, h: 1280, tags: ["ba"], alt: "Lash lift and brow lamination, before and after" },
  { img: "assets/brows/b16.jpg", w: 1000, h: 1000, tags: ["ba"], alt: "Lash lift and brow lamination, before and after" },
  { img: "assets/brows/b01.jpg", w: 1000, h: 1248, tags: ["tattoo"], alt: "Powder brows, close-up" },
  { img: "assets/brows/b05.jpg", w: 1000, h: 1250, tags: ["tattoo", "ba"], alt: "Brow mapping before, permanent brows after" },
  { img: "assets/brows/b07.jpg", w: 1000, h: 1000, tags: ["tattoo"], alt: "Collection of permanent brow results" },
  { img: "assets/brows/b12.jpg", w: 1000, h: 1250, tags: ["tattoo", "ba"], alt: "Cover-up of an old brow tattoo, before and after" },
  { img: "assets/brows/b08.jpg", w: 1000, h: 1250, tags: ["tattoo", "ba"], alt: "Permanent brows, before and after" },
  { img: "assets/brows/b06.jpg", w: 1000, h: 1250, tags: ["tattoo", "ba"], alt: "Permanent brows, before and after" },
  { img: "assets/brows/b09.jpg", w: 1000, h: 1250, tags: ["tattoo", "ba"], alt: "Before and healed result before touch-up" },
];


/* ---- Lashes & brow care: lash lift, tint, brow lamination (files in assets/lashes, some in assets/brows)
   tags: "ba" = before & after, "lift" = lash lift, "lam" = brow lamination ---- */
const LASHES = [
  { img: "assets/lashes/p04.jpg", w: 1772, h: 1000, wide: true, tags: ["ba", "lift", "lam"], alt: "Lash lift and brow lamination, before and after" },
  { img: "assets/lashes/p02.jpg", w: 1000, h: 1000, tags: ["ba", "lift"], alt: "Lash lift, before and after" },
  { img: "assets/lashes/p01.jpg", w: 1000, h: 1334, tags: ["lift"], alt: "Lifted natural lashes, close-up" },
  { img: "assets/lashes/p03.jpg", w: 1000, h: 1000, tags: ["ba", "lift"], alt: "Lash lift and tint, before and after" },
  { video: "assets/lashes/w01.mp4", poster: "assets/lashes/w01.jpg", w: 720, h: 1280, tags: ["lift"], alt: "Lifted lashes on blue eyes" },
  { img: "assets/brows/b10.jpg", w: 1000, h: 1000, tags: ["ba", "lift", "lam"], alt: "Brow lamination and lash lift, before and after" },
  { img: "assets/brows/b02.jpg", w: 1000, h: 1248, tags: ["ba", "lift"], alt: "Lash lift, brow shaping and tint, before and after" },
  { img: "assets/brows/b13.jpg", w: 1000, h: 1250, tags: ["ba", "lift"], alt: "Lash lift and tint, before and after" },
  { img: "assets/brows/b14.jpg", w: 1000, h: 1250, tags: ["lift", "lam"], alt: "Lash lift, brow lamination, powder brows and lip colour" },
  { img: "assets/brows/b03.jpg", w: 1000, h: 1776, tags: ["lift", "lam"], alt: "Laminated brows and lifted lashes" },
  { img: "assets/brows/b04.jpg", w: 1000, h: 1776, tags: ["lift", "lam"], alt: "Brow lamination and lash lift result" },
];
/* ---- Semi-permanent lip make-up results (files in assets/lips)
   tags: "ba" = before & after, "healed" = healed result / refresh ---- */
const LIPS = [
  { img: "assets/lips/l03.jpg", w: 1000, h: 1000, tags: ["ba", "healed"], alt: "Natural lips before, healed lip blush four months later" },
  { img: "assets/lips/l08.jpg", w: 1000, h: 1334, tags: [], alt: "Semi-permanent lip colour, front view" },
  { img: "assets/lips/l06.jpg", w: 1000, h: 1250, tags: ["ba"], alt: "Lips before and after semi-permanent make-up" },
  { img: "assets/lips/l04.jpg", w: 1000, h: 1250, tags: ["healed"], alt: "Healed aquarelle lips" },
  { img: "assets/lips/l01.jpg", w: 1000, h: 1000, tags: [], alt: "Red semi-permanent lip colour" },
  { img: "assets/lips/l07.jpg", w: 1000, h: 1248, tags: ["ba", "healed"], alt: "Lip blush refresh two and a half years later" },
  { img: "assets/lips/l09.jpg", w: 1000, h: 1334, tags: [], alt: "Semi-permanent lip colour, side view" },
  { img: "assets/lips/l05.jpg", w: 1000, h: 1248, tags: [], alt: "Defined red lips, side view" },
  { img: "assets/lips/l02.jpg", w: 922, h: 1152, tags: [], alt: "Soft red lip colour" },
];

/* ---- Language: translated pages (el/, ru/, de/ ...) set <html lang="xx" data-base="../">
   and inject window.I18N.ui with the strings below (tools/i18n/<lang>.json) ---- */
const LANG = document.documentElement.lang || "en";
const BASE = document.documentElement.dataset.base || ""; // prefix for asset paths built in JS
const EN_UI = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  daysOn: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  closed: "Closed", openNow: "Open now", closingSoon: "Closing soon", closedNow: "Closed now",
  todayUntil: "Today until {t}", closesIn: "Closes in {d}", opens: "Opens {when} at {t}",
  today: "today", tomorrow: "tomorrow", inDur: "in {d}", todayBadge: "Today",
  d: "d", h: "h", min: "min", lessMin: "less than a minute", view: "View +", viewLarger: "view larger", hello: "Hello!",
};
const UI = Object.assign({}, EN_UI, (window.I18N && window.I18N.ui) || {});
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const T = {
  ...UI,
  on: d => UI.daysOn[UI.days.indexOf(d)] || d,
  todayUntil: t => fill(UI.todayUntil, { t }), closesIn: d => fill(UI.closesIn, { d }),
  opens: (when, t) => fill(UI.opens, { when, t }), inDur: d => fill(UI.inDur, { d }),
};

(() => {
  const $ =(s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Fill contact details ---------- */
  $$('[data-config="phones"]').forEach(el => { el.innerHTML = CONFIG.phones.map(n => `<a href="tel:${n.replace(/[^\d+]/g, "")}">${n}</a>`).join("<br>"); });
  if (CONFIG.email) $$('[data-config="email"]').forEach(a => { a.textContent = CONFIG.email; a.href = "mailto:" + CONFIG.email; });
  else $$('[data-optional="email"]').forEach(el => el.remove());
  $$('[data-config="instagram"]').forEach(a => { a.href = CONFIG.instagram; });
  $$('[data-config="treatwell"]').forEach(a => { a.href = CONFIG.treatwell; });
  $$('[data-config="eshop"]').forEach(a => { a.href = CONFIG.eshop; });
  $$('[data-config="review"]').forEach(a => { a.href = CONFIG.review; });
  $$('[data-config="whatsapp"]').forEach(a => { a.href = `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(T.hello)}`; });
  $$('[data-config="address"]').forEach(p => { p.innerHTML = CONFIG.address; });
  $("#year").textContent = new Date().getFullYear();
  const todayIdx = (new Date().getDay() + 6) % 7;
  $$('[data-config="hours-compact"]').forEach(ul => {
    ul.innerHTML = CONFIG.hours.map(([d, h], i) => `<li class="${i === todayIdx ? "is-today" : ""}"><span>${T.days[i].slice(0, 3)}</span><span>${h ? h.join(" – ") : T.closed}</span></li>`).join("");
  });

  /* ---------- Reviews: two rows of cards scrolling in opposite directions ---------- */
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const card = r => `
    <figure class="rv">
      <div class="rv__top"><span class="rv__stars" aria-label="5 out of 5 stars">★★★★★</span><span class="rv__src rv__src--${r.src.toLowerCase()}">${r.src}</span></div>
      <blockquote class="rv__text">${esc(r.text)}</blockquote>
      <figcaption class="rv__name"><span class="rv__avatar" aria-hidden="true">${esc([...r.name][0].toUpperCase())}</span>${esc(r.name)}</figcaption>
    </figure>`;
  $$(".rv-track").forEach((track, row) => {
    const items = REVIEWS.filter((_, i) => i % 2 === row).map(card).join("");
    // second copy makes the loop seamless; hidden from screen readers
    track.innerHTML = `<div class="rv-group">${items}</div><div class="rv-group" aria-hidden="true">${items}</div>`;
    track.style.setProperty("--dur", `${REVIEWS.length * 6}s`);
  });
  const countIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const b = $("[data-count]", e.target), end = +b.dataset.count, t0 = performance.now();
    if (reduceMotion) return;
    const tick = t => {
      const k = Math.min(1, (t - t0) / 1800);
      b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  $$(".rating").forEach(el => countIO.observe(el));

  /* ---------- Galleries (Our work + Brows & lashes): masonry grid + shared lightbox ---------- */
  const lb = $(".lightbox"), stage = $(".lightbox__stage"), lbCount = $(".lightbox__count");
  let lbList = [], lbIndex = 0, lastFocus = null;
  const showItem = i => {
    lbIndex = (i + lbList.length) % lbList.length;
    const w = lbList[lbIndex];
    stage.innerHTML = w.video
      ? `<video src="${BASE}${w.video}" poster="${BASE}${w.poster}" muted loop playsinline autoplay aria-label="${w.alt}"></video>`
      : `<img src="${BASE}${w.img}" alt="${w.alt}">`;
    lbCount.textContent = `${lbIndex + 1} / ${lbList.length}`;
  };
  const openLb = (list, i) => {
    lastFocus = document.activeElement;
    lbList = list;
    showItem(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $(".lightbox__close").focus();
  };
  const closeLb = () => {
    lb.hidden = true; stage.innerHTML = "";
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus();
  };
  $(".lightbox__close").addEventListener("click", closeLb);
  $(".lightbox__nav--prev").addEventListener("click", () => showItem(lbIndex - 1));
  $(".lightbox__nav--next").addEventListener("click", () => showItem(lbIndex + 1));
  lb.addEventListener("click", e => { if (e.target === lb || e.target === stage) closeLb(); });
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showItem(lbIndex - 1);
    if (e.key === "ArrowRight") showItem(lbIndex + 1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 50) showItem(lbIndex + (dx < 0 ? 1 : -1));
  });

  // play grid videos only while they are on screen
  const vidIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting && !reduceMotion) e.target.play().catch(() => {});
    else e.target.pause();
  }), { threshold: 0.25 });

  const makeGallery = (root, list) => {
    root.innerHTML = list.map((w, i) => `
      <button class="work reveal" style="--d:${i % 3}" data-i="${i}" aria-label="${w.alt} — ${T.viewLarger}">
        ${w.video
          ? `<video muted loop playsinline preload="none" poster="${BASE}${w.poster}" width="${w.w}" height="${w.h}" aria-hidden="true"><source src="${BASE}${w.video}" type="video/mp4"></video><span class="work__badge" aria-hidden="true">▶</span>`
          : `<img src="${BASE}${w.img}" alt="" width="${w.w}" height="${w.h}" loading="lazy" decoding="async">`}
        <span class="work__zoom" aria-hidden="true">${T.view}</span>
      </button>`).join("");
    const items = $$(".work", root);
    let shown = list.map((_, i) => i);
    let colCount = 0;
    // masonry that keeps the list order row by row: each item goes into the shortest column
    const layout = force => {
      const n = innerWidth <= 900 ? 2 : 3;
      if (n === colCount && !force) return;
      colCount = n;
      const cols = Array.from({ length: n }, () => { const c = document.createElement("div"); c.className = "works__col"; return c; });
      const heights = new Array(n).fill(0);
      const wide = []; // landscape items marked `wide` get a full-width row above the columns
      shown.forEach(i => {
        if (list[i].wide) { items[i].classList.add("work--wide"); wide.push(items[i]); return; }
        const k = heights.indexOf(Math.min(...heights));
        cols[k].appendChild(items[i]);
        heights[k] += list[i].h / list[i].w;
      });
      root.replaceChildren(...wide, ...cols);
    };
    layout();
    addEventListener("resize", () => layout());
    $$("video", root).forEach(v => vidIO.observe(v));
    root.addEventListener("click", e => {
      const b = e.target.closest(".work");
      if (b) openLb(shown.map(i => list[i]), shown.indexOf(+b.dataset.i));
    });
    return {
      filter(test) {
        root.classList.add("is-filtering");
        setTimeout(() => {
          shown = list.map((_, i) => i).filter(i => test(list[i]));
          layout(true);
          shown.forEach(i => items[i].classList.add("is-in"));
          root.classList.remove("is-filtering");
        }, reduceMotion ? 0 : 280);
      },
    };
  };

  makeGallery($(".works"), WORK);

  /* ---------- Brows & lashes / Lips: feature video + filterable results ---------- */
  const PMU_LISTS = { brows: BROWS, lashes: LASHES, lips: LIPS };
  $$(".pmu").forEach(section => {
    const list = PMU_LISTS[section.dataset.list];
    const gallery = makeGallery($(".pmu-grid", section), list);
    const chips = $$(".chip", section);
    chips.forEach(chip => {
      const f = chip.dataset.filter;
      $(".chip__n", chip).textContent = f === "all" ? list.length : list.filter(b => b.tags.includes(f)).length;
      chip.addEventListener("click", () => {
        chips.forEach(c => c.setAttribute("aria-pressed", c === chip));
        gallery.filter(b => f === "all" || b.tags.includes(f));
      });
    });
    const video = $(".brows__video video", section);
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduceMotion) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.3 }).observe(video);
  });

  /* ---------- Section backgrounds: slow parallax + play video only on screen ---------- */
  const bgSections = $$(".has-bg");
  const updateBgs = () => {
    if (reduceMotion) return;
    bgSections.forEach(s => {
      const r = s.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight + r.height); // -0.5 … 0.5
      s.style.setProperty("--py", (p * -0.2 * r.height).toFixed(1) + "px");
    });
  };
  addEventListener("scroll", () => requestAnimationFrame(updateBgs), { passive: true });
  addEventListener("resize", updateBgs);
  updateBgs();
  $$(".sec-bg video").forEach(v => new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !reduceMotion) v.play().catch(() => {});
    else v.pause();
  }, { threshold: 0.05 }).observe(v));

  /* ---------- Before / after slider (pedicure) ---------- */
  $$(".ba").forEach(ba => {
    const range = $(".ba__range", ba);
    const set = v => {
      ba.style.setProperty("--pos", v + "%");
      ba.dataset.side = v < 8 ? "after" : v > 92 ? "before" : "";
    };
    range.addEventListener("input", () => set(+range.value)); // keyboard (arrow keys)

    // drag anywhere on the photo with finger, mouse or touchpad
    let dragging = false, startX = 0, startY = 0, decided = false;
    const fromEvent = e => {
      const r = ba.getBoundingClientRect();
      return Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
    };
    const move = e => { const v = fromEvent(e); range.value = v; set(v); };
    ba.addEventListener("pointerdown", e => {
      if (e.button > 0) return;
      dragging = true; decided = e.pointerType !== "touch"; startX = e.clientX; startY = e.clientY;
      ba.classList.add("is-dragging");
      if (decided) { ba.setPointerCapture(e.pointerId); move(e); e.preventDefault(); }
    });
    ba.addEventListener("pointermove", e => {
      if (!dragging) return;
      if (!decided) { // on touch: a sideways swipe moves the bar, an up/down swipe scrolls the page
        const dx = Math.abs(e.clientX - startX), dy = Math.abs(e.clientY - startY);
        if (dx < 6 && dy < 6) return;
        if (dy > dx) { dragging = false; ba.classList.remove("is-dragging"); return; }
        decided = true; ba.setPointerCapture(e.pointerId);
      }
      move(e);
    });
    const end = e => {
      if (dragging && !decided && e.type === "pointerup") move(e); // a quick tap jumps the bar there
      dragging = false; ba.classList.remove("is-dragging");
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(t => ba.addEventListener(t, end));
    // when it first appears, sweep the bar once so people see it can move
    if (!reduceMotion) {
      new IntersectionObserver(([e], obs) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        const keys = [[0, 50], [700, 18], [1500, 82], [2200, 50]];
        let t0 = 0;
        const step = t => {
          if (ba.classList.contains("is-dragging")) return;
          const dt = t - t0;
          let i = keys.findIndex(k => k[0] > dt);
          if (i === -1) { range.value = 50; set(50); return; }
          const [ta, va] = keys[i - 1], [tb, vb] = keys[i];
          const k = (dt - ta) / (tb - ta), ease = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          const v = va + (vb - va) * ease;
          range.value = v; set(v);
          requestAnimationFrame(step);
        };
        setTimeout(() => { t0 = performance.now(); requestAnimationFrame(step); }, 400);
      }, { threshold: 0.6 }).observe(ba);
    }
  });

  /* ---------- Language menu ---------- */
  $$("[data-lang-menu]").forEach(m => {
    const btn = $(".lang__btn", m);
    const set = open => { m.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open); };
    btn.addEventListener("click", e => { e.stopPropagation(); set(!m.classList.contains("is-open")); });
    document.addEventListener("click", e => { if (!m.contains(e.target)) set(false); });
    addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  });

  /* ---------- Live opening hours ---------- */
  const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fmtDur = m => {
    const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), min = m % 60;
    return [d && `${d} ${T.d}`, h && `${h} ${T.h}`, !d && min && `${min} ${T.min}`].filter(Boolean).join(" ") || T.lessMin;
  };
  const salonNow = () => {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: CONFIG.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const get = t => parts.find(p => p.type === t).value;
    return { day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday")), mins: +get("hour") * 60 + +get("minute"), hhmm: `${get("hour")}:${get("minute")}` };
  };

  // build the weekly timeline once
  const openDays = CONFIG.hours.filter(([, h]) => h);
  const axisStart = Math.floor(Math.min(...openDays.map(([, h]) => toMin(h[0]))) / 60) - 1;
  const axisEnd = Math.ceil(Math.max(...openDays.map(([, h]) => toMin(h[1]))) / 60) + 1;
  const span = (axisEnd - axisStart) * 60;
  const pos = m => ((m - axisStart * 60) / span) * 100;
  const week = $(".week");
  week.style.setProperty("--hours", axisEnd - axisStart);
  $(".week__axis").innerHTML = Array.from({ length: axisEnd - axisStart + 1 }, (_, i) => axisStart + i)
    .filter(h => (h - axisStart) % 2 === 0)
    .map(h => `<span style="left:${pos(h * 60)}%">${String(h).padStart(2, "0")}:00</span>`).join("");
  $(".week__days").innerHTML = CONFIG.hours.map(([name, h], i) => `
    <div class="day${h ? "" : " is-closed"}" style="--i:${i}">
      <span class="day__name" data-today="${T.todayBadge}"><span class="day__full">${T.days[i]}</span><span class="day__short">${T.days[i].slice(0, 3)}</span></span>
      <div class="day__track">${h ? `<span class="day__bar" style="left:${pos(toMin(h[0]))}%;width:${pos(toMin(h[1])) - pos(toMin(h[0]))}%"></span>` : ""}<span class="day__now"></span></div>
      <span class="day__time">${h ? `${h[0]} – ${h[1]}` : T.closed}</span>
    </div>`).join("");
  const dayRows = $$(".day");
  const statusEl = $(".status");
  const ringFill = $(".status__fill");
  const ringLen = 2 * Math.PI * 100;
  ringFill.style.strokeDasharray = ringLen;

  const updateHours = () => {
    const now = salonNow();
    const today = CONFIG.hours[now.day][1];
    let state, label, detail, count, progress = 0;
    if (today && now.mins >= toMin(today[0]) && now.mins < toMin(today[1])) {
      const o = toMin(today[0]), c = toMin(today[1]), left = c - now.mins;
      state = left <= 60 ? "closing" : "open";
      label = left <= 60 ? T.closingSoon : T.openNow;
      detail = T.todayUntil(today[1]);
      count = T.closesIn(fmtDur(left));
      progress = (now.mins - o) / (c - o);
    } else {
      state = "closed"; label = T.closedNow;
      for (let k = 0; k <= 7; k++) {
        const d = (now.day + k) % 7, h = CONFIG.hours[d][1];
        if (!h || (k === 0 && now.mins >= toMin(h[0]))) continue;
        detail = T.opens(k === 0 ? T.today : k === 1 ? T.tomorrow : T.on(T.days[d]), h[0]);
        count = T.inDur(fmtDur(k * 1440 + toMin(h[0]) - now.mins));
        break;
      }
    }
    statusEl.dataset.state = state;
    $$(".hours-pill").forEach(p => { p.dataset.state = state; });
    $(".status__text").textContent = label;
    $(".status__detail").textContent = detail;
    $(".status__count").textContent = count;
    $(".status__clock b").textContent = now.hhmm;
    ringFill.style.strokeDashoffset = ringLen * (1 - progress);
    dayRows.forEach((row, i) => {
      row.classList.toggle("is-today", i === now.day);
      const marker = $(".day__now", row);
      const p = pos(now.mins);
      marker.hidden = i !== now.day || p < 0 || p > 100;
      marker.style.left = p + "%";
    });
  };
  updateHours();
  setInterval(updateHours, 20000);

  /* ---------- Inline the logo into each SVG so every copy animates on its own ---------- */
  const symbol = $("#logo");
  $$("svg use[href='#logo']").forEach(use => {
    const svg = use.ownerSVGElement;
    symbol.childNodes.forEach(n => svg.appendChild(n.cloneNode(true)));
    use.remove();
  });
  const measureLogo = svg => $$(".lg-strike, .lg-tail, .lg-box", svg).forEach(p => {
    try { p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 2); } catch (e) {}
  });
  $$(".logo-anim").forEach(measureLogo);

  /* ---------- Split headings into words ---------- */
  $$(".split").forEach(el => {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            const inner = document.createElement("span"); inner.textContent = part; inner.style.setProperty("--i", i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) walk(child);
      });
    };
    walk(el);
  });

  /* ---------- Preloader ---------- */
  const loader = $(".loader");
  requestAnimationFrame(() => $(".logo-anim", loader).classList.add("is-drawn"));
  const start = performance.now();
  const finishLoading = () => {
    const wait = reduceMotion ? 0 : Math.max(0, 2300 - (performance.now() - start));
    setTimeout(() => {
      loader.classList.add("is-done");
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-loaded");
      introIO.observe(intro);
      setTimeout(() => $(".video-hero__logo").classList.add("is-drawn"), reduceMotion ? 0 : 500);
      setTimeout(() => loader.remove(), 1300);
    }, wait);
  };

  /* ---------- Hero video ---------- */
  const video = $(".video-hero__video");
  // phones get their own vertical video + poster (the <source media> attribute is not honoured by every browser)
  if (matchMedia("(max-width: 767px)").matches) {
    video.poster = BASE + "assets/hero-poster-mobile.jpg";
    if (!/hero-mobile/.test(video.currentSrc || "")) { video.src = BASE + "assets/hero-mobile-v2.mp4"; video.load(); }
  }
  if (reduceMotion) { video.autoplay = false; video.pause(); }
  else video.play().catch(() => {}); // some browsers need a nudge even when muted

  /* ---------- Keep videos playing after the page comes back (iPhone) ----------
     iOS Safari pauses every video when you switch app/tab or lock the phone, and
     does not resume them when you return (also when the page is restored from the
     back/forward cache). Here every autoplaying video is tracked while on screen
     and restarted on return; a video that is stuck is reloaded from the start. */
  const onScreen = new Set();
  const autoVideos = $$("video").filter(v => v.muted && v.loop && !v.closest(".lightbox"));
  const visIO = new IntersectionObserver(entries => entries.forEach(e => {
    e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target);
  }), { threshold: 0.05 });
  autoVideos.forEach(v => {
    visIO.observe(v);
    v.loop = true;
    // some iOS versions ignore `loop` after a background pause: restart by hand
    v.addEventListener("ended", () => { v.currentTime = 0; v.play().catch(() => {}); });
  });
  const kick = (v, attempt = 0) => {
    if (reduceMotion || document.hidden) return;
    const stuck = v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE || (v.readyState < 2 && attempt > 0);
    if (stuck) { const t = v.currentTime; v.load(); try { v.currentTime = t; } catch (e) {} }
    v.play().then(() => {
      // played but frozen on the same frame? reload once more
      const t0 = v.currentTime;
      setTimeout(() => { if (!document.hidden && v.currentTime === t0 && attempt < 2) kick(v, attempt + 1); }, 1200);
    }).catch(() => { if (attempt < 2) setTimeout(() => kick(v, attempt + 1), 400); });
  };
  const resumeVideos = () => {
    if (document.hidden) return;
    const list = new Set(onScreen);
    if (video.getBoundingClientRect().bottom > 0) list.add(video); // hero is the one people see on return
    list.forEach(v => kick(v));
  };
  document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(resumeVideos, 150); });
  addEventListener("pageshow", e => { if (e.persisted) setTimeout(resumeVideos, 150); });
  addEventListener("focus", () => setTimeout(resumeVideos, 150));
  video.addEventListener("stalled", () => { if (!video.paused) return; kick(video, 1); });

  /* ---------- Intro (logo + headline) plays when scrolled into view ---------- */
  const intro = $(".hero");
  const introIO = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    intro.classList.add("is-ready");
    introIO.disconnect();
  }, { threshold: 0.3 });

  if (document.readyState === "complete") finishLoading();
  else window.addEventListener("load", finishLoading);
  setTimeout(() => !document.body.classList.contains("is-loaded") && finishLoading(), 5000); // safety

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      if (e.target.classList.contains("logo-anim")) e.target.classList.add("is-drawn");
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal, .split, .logo-anim--scroll").forEach(el => io.observe(el));

  /* ---------- Service tabs ---------- */
  const tabs = $$(".tab");
  const indicator = $(".tabs__indicator");
  const moveIndicator = tab => {
    indicator.style.width = tab.offsetWidth + "px";
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  };
  const showPanel = name => {
    $$(".menu").forEach(m => {
      const on = m.dataset.panel === name;
      m.classList.toggle("is-active", on);
      m.classList.remove("is-shown");
      if (on) {
        $$(".menu__item", m).forEach((it, i) => it.style.setProperty("--i", i));
        void m.offsetWidth; // restart animation
        m.classList.add("is-shown");
      }
    });
  };
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(t => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", t === tab); });
    moveIndicator(tab);
    showPanel(tab.dataset.tab);
  }));
  const menuIO = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { showPanel($(".tab.is-active").dataset.tab); menuIO.disconnect(); }
  }, { threshold: 0.1 });
  menuIO.observe($(".services"));
  const syncIndicator = () => moveIndicator($(".tab.is-active"));
  window.addEventListener("resize", syncIndicator);
  document.fonts?.ready.then(() => { syncIndicator(); $$(".logo-anim").forEach(measureLogo); });
  syncIndicator();

  /* ---------- Nav: scrolled state, hide on scroll down, mobile menu ---------- */
  const nav = $(".nav");
  const toggle = $(".nav__toggle");
  const setMenu = open => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$(".nav__links a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

  /* ---------- Scroll-driven effects ---------- */
  const progress = $(".scroll-progress");
  const blobs = $$(".blob");
  const videoHero = $(".video-hero");
  const waFloat = $(".wa-float");
  const scrollCue = $(".scroll-down");
  // floating contact button opens a small menu: WhatsApp or Treatwell
  const fabToggle = $(".fab__toggle");
  const toTop = $(".to-top");
  const setFab = open => {
    waFloat.classList.toggle("is-open", open);
    toTop.classList.toggle("is-hidden-by-menu", open);
    fabToggle.setAttribute("aria-expanded", open);
  };
  fabToggle.addEventListener("click", e => { e.stopPropagation(); setFab(!waFloat.classList.contains("is-open")); });
  $$(".fab__item").forEach(a => a.addEventListener("click", () => setFab(false)));
  document.addEventListener("click", e => { if (!waFloat.contains(e.target)) setFab(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && waFloat.classList.contains("is-open")) { setFab(false); fabToggle.focus(); } });
  const bookCard = $(".book__card");
  const steps = $(".steps");
  const stepLine = $(".steps__line");
  const stepItems = $$(".step");
  let lastY = scrollY, ticking = false;

  const onScroll = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    nav.classList.toggle("is-scrolled", y > 40);
    // keep the nav off the video; after it, hide on scroll down and show on scroll up
    const vh = videoHero.offsetHeight;
    if (!nav.classList.contains("is-open")) nav.classList.toggle("is-hidden", y < vh - 80 || (y > lastY && y > vh + 400));
    const fr = bookCard.getBoundingClientRect(); // keep the Treatwell button clear
    scrollCue.classList.toggle("is-gone", y > 60);
    const showFab =y > vh - 80 && !(fr.top < innerHeight && fr.bottom > 0);
    waFloat.classList.toggle("is-visible", showFab);
    // back-to-top: after the first screen; the ring fills with scroll progress
    toTop.classList.toggle("is-visible", y > innerHeight * 1.2);
    toTop.classList.toggle("is-stacked", showFab); // sit above the WhatsApp button only while it is shown
    toTop.style.setProperty("--p", max > 0 ? y / max : 0);
    if (!showFab) setFab(false);
    lastY = y;

    if (!reduceMotion) blobs.forEach(b => b.style.transform = `translate3d(0, ${(y - intro.offsetTop) * b.dataset.depth}px, 0)`);

    // process line fills as you scroll through it
    const r = steps.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height));
    stepLine.style.setProperty("--p", p);
    stepItems.forEach((s, i) => s.classList.toggle("is-lit", p >= (i / (stepItems.length - 1)) * 0.95));
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- Custom cursor & magnetic buttons ---------- */
  if (finePointer && !reduceMotion) {
    const dot = $(".cursor"), ring = $(".cursor-ring");
    let mx = -100, my = -100, rx = -100, ry = -100;
    dot.style.visibility = ring.style.visibility = "hidden";
    addEventListener("mousemove", () => { dot.style.visibility = ring.style.visibility = ""; }, { once: true });
    addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px, ${my}px)`; });
    const loop = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    $$("a, button, .nail, .menu__item, select, input, textarea").forEach(el => {
      el.addEventListener("mouseenter", () => ring.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => ring.classList.remove("is-hover"));
    });

    $$(".magnetic").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      el.addEventListener("mouseleave", () => el.style.transform = "");
    });

    // spotlight inside the about frame
    const frame = $(".about__frame");
    frame.addEventListener("mousemove", e => {
      const r = frame.getBoundingClientRect();
      frame.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      frame.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    });
  }

})();
