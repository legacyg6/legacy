// Mobile menu
const toggle = document.getElementById("navToggle");
const nav = document.getElementById("siteNav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Picture slider
const slider = document.getElementById("slider");
const track = document.getElementById("slides");
const prevBtn = document.getElementById("slidePrev");
const nextBtn = document.getElementById("slideNext");
const dotsBox = document.getElementById("slideDots");

if (slider && track && prevBtn && nextBtn && dotsBox) {
  const slides = Array.from(track.children);
  const total = slides.length;
  const DELAY = 5000;
  let index = 0;
  let timer = null;

  // Build the dots
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", "Go to picture " + (i + 1));
    dot.addEventListener("click", () => {
      goTo(i);
      restart();
    });
    dotsBox.appendChild(dot);
  });
  const dots = Array.from(dotsBox.children);

  function render() {
    track.style.transform = "translateX(-" + index * 100 + "%)";
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
      dot.setAttribute("aria-current", i === index ? "true" : "false");
    });
    slides.forEach((slide, i) => {
      slide.setAttribute("aria-hidden", i === index ? "false" : "true");
    });
  }

  function goTo(i) {
    index = (i + total) % total;
    render();
  }

  function start() {
    timer = setInterval(() => goTo(index + 1), DELAY);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function restart() {
    stop();
    start();
  }

  prevBtn.addEventListener("click", () => {
    goTo(index - 1);
    restart();
  });

  nextBtn.addEventListener("click", () => {
    goTo(index + 1);
    restart();
  });

  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("focusin", stop);
  slider.addEventListener("focusout", start);
  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      goTo(index - 1);
      restart();
    } else if (event.key === "ArrowRight") {
      goTo(index + 1);
      restart();
    }
  });

  // Basic touch swipe
  let touchStartX = null;
  slider.addEventListener("touchstart", (event) => {
    touchStartX = event.touches[0].clientX;
    stop();
  }, { passive: true });
  slider.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const diff = touchStartX - event.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? index + 1 : index - 1);
    touchStartX = null;
    start();
  });

  // Stop the timer when the tab is hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else restart();
  });

  render();
  start();
}

// Hero text slider (5 messages)
const hero = document.getElementById("heroSlider");
const heroList = document.getElementById("heroSlides");
const heroDotsBox = document.getElementById("heroDots");

if (hero && heroList && heroDotsBox) {
  const lines = Array.from(heroList.children);
  const count = lines.length;
  const HERO_DELAY = 4000;
  let current = 0;
  let heroTimer = null;

  lines.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "hero-dot";
    dot.setAttribute("aria-label", "Show message " + (i + 1));
    dot.addEventListener("click", () => {
      show(i);
      restartHero();
    });
    heroDotsBox.appendChild(dot);
  });
  const heroDots = Array.from(heroDotsBox.children);

  function show(i) {
    current = (i + count) % count;
    lines.forEach((line, n) => line.classList.toggle("is-active", n === current));
    heroDots.forEach((dot, n) => {
      dot.classList.toggle("active", n === current);
      dot.setAttribute("aria-current", n === current ? "true" : "false");
    });
  }

  function startHero() {
    heroTimer = setInterval(() => show(current + 1), HERO_DELAY);
  }

  function stopHero() {
    clearInterval(heroTimer);
    heroTimer = null;
  }

  function restartHero() {
    stopHero();
    startHero();
  }

  show(0);
  startHero();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopHero();
    else restartHero();
  });
}
