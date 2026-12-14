{
  const V = window.VIDEOS, C = window.CONTACT;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CATS = [["all", "All"], ["wedding", "Wedding"], ["commercial", "Commercial"], ["shorts", "Shorts"], ["youtube", "YouTube"], ["personal", "Personal"]];
  const thumb = v => v.thumb || `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`;
  const embed = v => v.type === "yt"
    ? `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    : `https://drive.google.com/file/d/${v.id}/preview`;
  const isV = v => v.cat === "shorts";

  const grid = document.getElementById("grid"), filters = document.getElementById("filters");
  let cur = "all";
  try { const h = location.hash.slice(1); if (CATS.some(c => c[0] === h)) cur = h; } catch (e) {}

  filters.innerHTML = CATS.filter(([k]) => k === "all" || V.some(v => v.cat === k))
    .map(([k, l]) => `<button role="tab" data-cat="${k}" aria-selected="${k === cur}">${l}</button>`).join("");

  function render() {
    const list = cur === "all" ? V : V.filter(v => v.cat === cur);
    grid.className = "grid" + (cur === "shorts" ? " vert" : "");
    let n = 0;
    grid.innerHTML = list.map(v => {
      const i = V.indexOf(v);
      const cls = "card" + (isV(v) && cur === "shorts" ? " v" : "") + (v.featured && cur === "all" ? " feat" : "");
      const d = (n++ % 6) * 0.08;
      return `<button class="${cls} rv" data-rv="up" style="--d:${d}s" data-i="${i}" aria-label="Play ${esc(v.title)}">
        <div class="th"><img src="${esc(thumb(v))}" alt="" loading="lazy" data-fb><div class="play"><span></span></div></div>
        <div class="meta"><span class="t">${esc(v.title)}</span><span class="c">${esc(v.cat)}</span></div></button>`;
    }).join("");
  }
  render();

  filters.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    cur = b.dataset.cat;
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x === b));
    render(); revealCards();
  });

  // modal player
  const modal = document.getElementById("modal"), player = document.getElementById("player");
  let last = null;
  function open(v) {
    last = document.activeElement;
    player.className = "player" + (isV(v) ? " v" : "");
    player.innerHTML = `<iframe src="${esc(embed(v))}" title="${esc(v.title)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    modal.hidden = false; document.body.style.overflow = "hidden";
    document.getElementById("close").focus();
  }
  function close() {
    modal.hidden = true; player.innerHTML = ""; document.body.style.overflow = "";
    if (last) last.focus();
  }
  grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) open(V[+c.dataset.i]); });
  document.querySelectorAll("[data-play]").forEach(b => b.addEventListener("click", () => open(V.find(v => v.id === b.dataset.play))));
  document.getElementById("close").addEventListener("click", close);
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) close(); });

  // contact links
  document.getElementById("links").innerHTML = [
    [`mailto:${C.email}`, C.email],
    [C.instagram, "Instagram"],
    [C.youtube, "YouTube"]
  ].map(([h, t]) => `<li><a href="${esc(h)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")
    + (C.location ? `<li style="font-weight:500">${esc(C.location)}</li>` : "");

  // contact form: opens the visitor's email app with the message filled in.
  // To receive messages without an email app, point the form at Formspree/Netlify Forms later.
  const form = document.getElementById("form"), note = document.getElementById("formNote");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nProject: ${d.get("type")}\nDate & location: ${d.get("when")}\n\n${d.get("msg")}`;
    location.href = `mailto:${C.email}?subject=${encodeURIComponent("Project enquiry: " + d.get("type"))}&body=${encodeURIComponent(body)}`;
    note.hidden = false;
    note.textContent = `Your email app should open now. If it doesn't, write to ${C.email}.`;
  });

  // nav background after scrolling past the top
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("solid", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Until the old Carrd images are copied into assets/, load them from the Carrd site.
  const fb = img => img.addEventListener("error", () => {
    const p = img.getAttribute("src");
    if (p && p.startsWith("assets/")) img.src = "https://manhfilms.carrd.co/" + p;
  }, { once: true });
  document.querySelectorAll("img").forEach(fb);
  new MutationObserver(() => grid.querySelectorAll("img[data-fb]").forEach(i => { i.removeAttribute("data-fb"); fb(i); }))
    .observe(grid, { childList: true });
  grid.querySelectorAll("img[data-fb]").forEach(i => { i.removeAttribute("data-fb"); fb(i); });

  // scroll reveal (like Carrd's onvisible effects). Elements show once, when 10% is on screen.
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }) : null;
  const reveal = els => els.forEach(el => io ? io.observe(el) : el.classList.add("in"));
  document.querySelectorAll(".stagger").forEach(u => [...u.children].forEach((li, i) => li.style.setProperty("--i", i)));
  reveal(document.querySelectorAll(".rv,.stagger"));
  window.revealCards = () => reveal(grid.querySelectorAll(".card"));
  revealCards();

  // hero: crossfade stills; switch to the MP4 reel once it actually plays
  const slides = [...document.querySelectorAll(".slides img")];
  let si = 0; slides[0].classList.add("on");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timer = still ? 0 : setInterval(() => {
    slides[si].classList.remove("on"); si = (si + 1) % slides.length; slides[si].classList.add("on");
  }, 6000);
  const hv = document.getElementById("heroVideo");
  hv.addEventListener("playing", () => { hv.classList.add("on"); clearInterval(timer); });

  document.getElementById("yr").textContent = new Date().getFullYear();
}
