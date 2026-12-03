/* ==========================================================
   Background music: loops on every page, speaker button bottom-left.
   - Browsers only allow sound after the visitor's first tap/click/key,
     so it starts on that first interaction (unless they muted it).
   - Pauses when the tab is hidden, resumes when the visitor comes back.
   - The mute choice is remembered for the next pages/visits.
   ========================================================== */
(() => {
  const BASE = document.documentElement.dataset.base || "";
  const LANG = document.documentElement.lang || "en";
  const L = {
    en: ["Mute music", "Play music"], el: ["Σίγαση μουσικής", "Αναπαραγωγή μουσικής"], ru: ["Выключить музыку", "Включить музыку"],
    tr: ["Müziği kapat", "Müziği aç"], de: ["Musik stumm", "Musik abspielen"], it: ["Disattiva musica", "Riproduci musica"],
    fr: ["Couper la musique", "Lancer la musique"], nl: ["Muziek dempen", "Muziek afspelen"], fi: ["Mykistä musiikki", "Toista musiikki"],
    bg: ["Изключи музиката", "Пусни музиката"],
  }[LANG] || ["Mute music", "Play music"];
  const VOLUME = 0.45;
  const KEY = "mag-music-muted";
  const store = { get: () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
                  set: v => { try { localStorage.setItem(KEY, v); } catch (e) {} } };

  const audio = new Audio(BASE + "assets/music.mp3");
  audio.loop = true; audio.preload = "auto"; audio.volume = 0;

  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "music";
  btn.innerHTML = `
    <svg class="music__on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    <svg class="music__off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    <span class="music__bars" aria-hidden="true"><i></i><i></i><i></i></span>`;
  document.body.appendChild(btn);

  let muted = store.get() === "1";   // visitor's choice
  let playing = false, fadeT = null;

  const render = () => {
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", playing ? L[0] : L[1]);
    btn.title = playing ? L[0] : L[1];
  };
  const fade = (to, ms, done) => {
    clearInterval(fadeT);
    const from = audio.volume, t0 = performance.now();
    fadeT = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      audio.volume = from + (to - from) * k;
      if (k === 1) { clearInterval(fadeT); done && done(); }
    }, 30);
  };
  const start = () => {
    if (muted || document.hidden) return;
    audio.play().then(() => { playing = true; render(); fade(VOLUME, 1200); }).catch(() => { playing = false; render(); });
  };
  const stop = () => { playing = false; render(); fade(0, 300, () => audio.pause()); };

  btn.addEventListener("click", e => {
    e.stopPropagation();
    if (playing) { muted = true; store.set("1"); stop(); }
    else { muted = false; store.set("0"); start(); }
  });

  // first interaction anywhere starts the music (browser autoplay rule)
  const firstTouch = () => { if (!playing) start(); ["pointerdown", "keydown", "touchend"].forEach(t => removeEventListener(t, firstTouch, true)); };
  ["pointerdown", "keydown", "touchend"].forEach(t => addEventListener(t, firstTouch, true));

  // stop when the visitor leaves the tab / app, continue when they return
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (playing) { audio.pause(); playing = false; btn.dataset.resume = "1"; render(); } }
    else if (btn.dataset.resume === "1") { delete btn.dataset.resume; start(); }
  });
  addEventListener("pagehide", () => audio.pause());

  render();
  start(); // works right away only where the browser already allows sound
})();
