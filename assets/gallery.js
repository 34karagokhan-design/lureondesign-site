/* Lureon Design .Co — koleksiyon galerisi ve yakından inceleme */
(() => {
  const ITEMS = window.PAGE_ITEMS || [];
  const IG = "https://ig.me/m/lureondesignco";
  const lb = document.getElementById("lb"); if (!lb) return;
  const $ = id => document.getElementById(id);
  const lbImg = $("lbImg"), lbF = $("lbF"), buy = $("lbBuy");
  let cur = 0, view = 0, lastFocus = null;
  function show(){
    const a = ITEMS[cur]; if (!a) return;
    if (view >= a.views.length) view = 0;
    $("lbC").textContent = window.PAGE_COL || "";
    $("lbT").textContent = a.name;
    $("lbD").textContent = a.desc || "";
    lbF.innerHTML = a.views.map((v, i) => `<button data-i="${i}" class="${i === view ? "on" : ""}"><i style="background:${v[2]}"></i>${v[0]}</button>`).join("");
    lbF.querySelectorAll("button").forEach(b => b.onclick = () => { view = +b.dataset.i; show(); });
    $("lbFL").hidden = a.views.length < 2; lbF.hidden = a.views.length < 2;
    if (a.shop){ buy.href = a.shop; buy.textContent = "Shopier'de satın al →"; }
    else { buy.href = IG; buy.textContent = "Instagram'dan sipariş ver →"; }
    lbImg.style.opacity = .35;
    const pre = new Image(); pre.onload = () => { lbImg.src = pre.src; lbImg.alt = `${a.name} – ${a.views[view][0]}`; lbImg.style.opacity = 1; };
    pre.onerror = () => { lbImg.src = a.thumb; lbImg.style.opacity = 1; };
    pre.src = a.views[view][1];
    [cur + 1, cur - 1].forEach(j => { const n = ITEMS[(j + ITEMS.length) % ITEMS.length]; if (n) new Image().src = n.views[0][1]; });
  }
  function openLB(i){ cur = i; view = 0; lastFocus = document.activeElement; show(); lb.classList.add("open"); document.body.style.overflow = "hidden"; $("lbX").focus(); }
  function closeLB(){ lb.classList.remove("open"); document.body.style.overflow = ""; lastFocus && lastFocus.focus && lastFocus.focus(); }
  const step = d => { cur = (cur + d + ITEMS.length) % ITEMS.length; view = 0; show(); };
  $("lbX").onclick = closeLB; $("lbP").onclick = () => step(-1); $("lbN").onclick = () => step(1);
  lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });
  addEventListener("keydown", e => { if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLB(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
  let sx = null; const box = lbImg.parentElement;
  box.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); sx = null; });
  document.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); openLB(+b.dataset.open); }));
  // adres #urun-ID ile gelinirse doğrudan aç
  const m = location.hash.match(/^#urun-(\d+)/); if (m){ const i = ITEMS.findIndex(x => String(x.id) === m[1]); if (i >= 0) openLB(i); }
})();
