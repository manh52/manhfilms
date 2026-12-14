{
  const S = window.SECTIONS, C = window.CONTACT;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const thumb = v => v.thumb || `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`;
  const embed = v => v.type === "yt"
    ? `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`
    : `https://drive.google.com/file/d/${v.id}/preview`;
  // MP4s play in the browser's own clean player; YouTube/Drive use their embeds.
  const playerHTML = v => v.type === "mp4"
    ? `<video src="${esc(v.src)}" poster="${esc(thumb(v))}" controls autoplay playsinline preload="auto" title="${esc(v.title)}"></video>`
    : `<iframe src="${esc(embed(v))}" title="${esc(v.title)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- sections ----
  const work = document.getElementById("work");
  work.innerHTML = S.map((s, si) => `
    <section class="sec">
      <h2 class="rv" data-rv="right">${esc(s.title)}</h2>
      <div class="grid ${s.layout === "four" ? "four" : ""}">
        ${s.videos.map((v, vi) => `
          <div class="item rv" data-rv="up" style="--d:${(vi % (s.layout === "four" ? 4 : 2)) * 0.1}s">
            <div class="frame" role="button" tabindex="0" data-s="${si}" data-v="${vi}" aria-label="Play ${esc(v.title)}">
              <img src="${esc(thumb(v))}" alt="${esc(v.title)}" loading="lazy">
            </div>
            <p class="cap">${esc(v.title)}</p>
          </div>`).join("")}
      </div>
    </section>`).join("");

  // Play in place, like the Carrd page: the thumbnail is swapped for the player.
  // After a video ends (or another one starts) the tile goes back to its thumbnail.
  const thumbHTML = v => `<img src="${esc(thumb(v))}" alt="${esc(v.title)}">`;
  let current = null;
  const reset = f => {
    if (!f || !f.isConnected) return;
    const v = S[f.dataset.s].videos[f.dataset.v];
    f.closest(".item").classList.remove("playing");
    f.setAttribute("role", "button"); f.setAttribute("tabindex", "0");
    f.innerHTML = thumbHTML(v);
    fixImg(f.querySelector("img"));
    if (current === f) current = null;
  };
  const play = f => {
    if (current && current !== f) reset(current);
    const v = S[f.dataset.s].videos[f.dataset.v];
    f.closest(".item").classList.add("playing");
    f.removeAttribute("role"); f.removeAttribute("tabindex");
    f.innerHTML = playerHTML(v);
    current = f;
    watchEnd(f.firstElementChild, () => reset(f));
  };
  // MP4: the "ended" event. YouTube: its player reports state 0 (ended) by postMessage.
  // Google Drive gives no signal, so those reset when another video starts.
  const watchEnd = (el, done) => {
    if (el.tagName === "VIDEO") { el.addEventListener("ended", done, { once: true }); return; }
    if (!/youtube/.test(el.src)) return;
    el.addEventListener("load", () => el.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1 }), "*"));
    el._done = done;
  };
  addEventListener("message", e => {
    if (!/youtube/.test(e.origin)) return;
    let d; try { d = JSON.parse(e.data); } catch (err) { return; }
    const st = d.info && d.info.playerState;
    if (st !== 0) return;
    document.querySelectorAll("iframe").forEach(f => { if (f.contentWindow === e.source && f._done) f._done(); });
  });
  // Vertical shorts open in a large lightbox; wide videos play in place.
  const modal = document.getElementById("modal"), player = document.getElementById("player");
  let opener = null;
  const openBox = f => {
    const v = S[f.dataset.s].videos[f.dataset.v];
    opener = f;
    if (current) reset(current);
    player.innerHTML = playerHTML(v);
    watchEnd(player.firstElementChild, closeBox);
    modal.hidden = false; document.body.style.overflow = "hidden";
    document.getElementById("close").focus();
  };
  const closeBox = () => {
    modal.hidden = true; player.innerHTML = ""; document.body.style.overflow = "";
    if (opener) opener.focus();
  };
  document.getElementById("close").addEventListener("click", closeBox);
  modal.addEventListener("click", e => { if (e.target === modal) closeBox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeBox(); });
  const activate = f => f.closest(".four") ? openBox(f) : play(f);

  work.addEventListener("click", e => { const f = e.target.closest(".frame[role=button]"); if (f) activate(f); });
  work.addEventListener("keydown", e => {
    const f = e.target.closest(".frame[role=button]");
    if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); activate(f); }
  });

  // Until the old Carrd images are copied into assets/, load them from the Carrd site.
  // (also covers images that already failed before this script ran, e.g. the portrait on phones)
  const toCarrd = img => {
    const p = img.getAttribute("src");
    if (p && p.startsWith("assets/")) img.src = "https://manhfilms.carrd.co/" + p;
  };
  function fixImg(img) {
    if (img.complete && img.naturalWidth === 0) toCarrd(img);
    else img.addEventListener("error", () => toCarrd(img), { once: true });
  }
  document.querySelectorAll("img").forEach(fixImg);

  // ---- contact ----
  const ICON = {
    mail: '<path d="M3 6h18v12H3z" fill="none" stroke="#fff" stroke-width="2"/><path d="M3 7l9 6 9-6" fill="none" stroke="#fff" stroke-width="2"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3"/>',
    yt: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/>'
  };
  const icons = document.getElementById("icons");
  // Email icon shows the address (with Copy); Instagram and YouTube open in a new tab.
  icons.innerHTML =
    `<li style="--i:0"><button type="button" id="mailBtn" aria-label="Show email" aria-expanded="false"><svg viewBox="0 0 24 24">${ICON.mail}</svg></button></li>` +
    [["ig", C.instagram, "Instagram"], ["yt", C.youtube, "YouTube"]]
      .map(([k, h, l], i) => `<li style="--i:${i + 1}"><a href="${esc(h)}" target="_blank" rel="noopener" aria-label="${l}"><svg viewBox="0 0 24 24">${ICON[k]}</svg></a></li>`).join("");
  const bubble = document.getElementById("bubble"), mailLink = document.getElementById("mailLink"), copy = document.getElementById("copy");
  mailLink.href = `mailto:${C.email}`; mailLink.textContent = C.email;
  document.getElementById("mailBtn").addEventListener("click", e => {
    bubble.hidden = !bubble.hidden;
    e.currentTarget.setAttribute("aria-expanded", !bubble.hidden);
  });
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(C.email); copy.textContent = "Copied"; }
    catch (err) { copy.textContent = "Select"; getSelection().selectAllChildren(mailLink); }
    setTimeout(() => (copy.textContent = "Copy"), 1800);
  });
  document.getElementById("yr").textContent = new Date().getFullYear();

  // ---- scroll reveal ----
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.15 }) : null;
  document.querySelectorAll(".rv,.icons").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  // ---- warp background: white streaks flying out from the centre ----
  const cv = document.getElementById("warp"), ctx = cv.getContext("2d");
  const N = 36;
  let W = 0, H = 0, R = 0, dpr = 1;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; R = Math.hypot(W, H) / 2;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const spawn = (s, anywhere) => {
    s.a = Math.random() * Math.PI * 2;
    s.d = R * (anywhere ? Math.random() : 0.04 + Math.random() * 0.12);
    s.k = 0.9 + Math.random() * 0.9;   // speed factor
    return s;
  };
  size(); addEventListener("resize", size);
  const stars = Array.from({ length: N }, () => spawn({}, true));
  let last = performance.now();
  const draw = now => {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.lineCap = "round";
    const cx = W / 2, cy = H / 2;
    for (const s of stars) {
      const v = (s.d + R * 0.06) * 0.75 * s.k;     // accelerates as it moves out (lower = slower)
      s.d += v * dt;
      if (s.d > R * 1.05) spawn(s, false);
      const len = Math.min(v * 0.1, 45);
      const c = Math.cos(s.a), n = Math.sin(s.a);
      ctx.globalAlpha = Math.max(0, Math.min(1, (s.d - R * 0.2) / (R * 0.25)));  // invisible near the centre, like Carrd
      ctx.beginPath();
      ctx.moveTo(cx + c * s.d, cy + n * s.d);
      ctx.lineTo(cx + c * (s.d + len), cy + n * (s.d + len));
      ctx.stroke();
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}
