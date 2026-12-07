// Product carousel: native horizontal scroll + scroll-snap (touch, trackpad, shift+wheel),
// plus mouse drag, arrow keys and click-to-focus on a peeking slide.
(function () {
  const track = document.querySelector(".carousel__track");
  if (!track) return;
  const slides = Array.from(track.querySelectorAll(".product"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const startOffset = () => parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
  const slideLeft = (s) => s.offsetLeft - track.offsetLeft - startOffset();

  function currentIndex() {
    const x = track.scrollLeft;
    let best = 0, dist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(slideLeft(s) - x);
      if (d < dist) { dist = d; best = i; }
    });
    return best;
  }

  function goTo(i, smooth = true) {
    const idx = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: slideLeft(slides[idx]), behavior: smooth && !reduceMotion ? "smooth" : "auto" });
  }

  // Start on the slide the design shows as active (product 2), so both neighbours peek in.
  // Wait for web fonts: slide widths depend on the (nowrap) product names.
  const start = parseInt(track.dataset.start || "0", 10);
  // Hidden until positioned, to avoid a visible jump from slide 1 to slide 2.
  track.style.visibility = "hidden";
  const reveal = () => { goTo(start, false); track.style.visibility = ""; };
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1500))]).then(() => requestAnimationFrame(reveal));

  // Keep the active slide in place when the viewport changes size.
  // Width changes only: mobile browsers fire height-only resizes when the URL bar moves.
  let resizeTimer, activeBeforeResize = null, lastWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    if (activeBeforeResize === null) activeBeforeResize = currentIndex();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { goTo(activeBeforeResize, false); activeBeforeResize = null; }, 150);
  });

  // Keyboard
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIndex() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(currentIndex() - 1); }
  });

  // Mouse drag (touch/pen use native scrolling)
  let dragging = false, moved = false, startX = 0, startScroll = 0, lastX = 0, lastT = 0, velocity = 0;

  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    dragging = true; moved = false;
    startX = lastX = e.clientX; startScroll = track.scrollLeft; lastT = performance.now(); velocity = 0;
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 5) {
      moved = true;
      track.classList.add("is-dragging");
    }
    if (!moved) return;
    track.scrollLeft = startScroll - dx;
    const now = performance.now();
    velocity = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
  });

  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    if (!moved) return;
    track.classList.remove("is-dragging");
    // A quick flick moves one slide in the flick direction; otherwise snap to the nearest.
    const i = currentIndex();
    const flick = Math.abs(velocity) > 0.4;
    const target = flick ? (velocity < 0 ? Math.max(i, currentIndexFromStart() + 1) : Math.min(i, currentIndexFromStart() - 1)) : i;
    goTo(target);
  });

  function currentIndexFromStart() {
    let best = 0, dist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(slideLeft(s) - startScroll);
      if (d < dist) { dist = d; best = i; }
    });
    return best;
  }

  // Swallow the click that ends a drag; clicking a peeking slide brings it into place.
  track.addEventListener("click", (e) => {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return; }
    const slide = e.target.closest(".product");
    if (!slide) return;
    const i = slides.indexOf(slide);
    if (i !== currentIndex()) { e.preventDefault(); goTo(i); }
  }, true);
})();
