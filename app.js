const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("primary-nav");
const themeToggle = document.getElementById("theme-toggle");
const themeToggleText = document.querySelector(".toggle-text");
const scrollProgressBar = document.getElementById("scroll-progress-bar");
const scrollIndicator = document.getElementById("scroll-indicator");
const orb = document.querySelector(".orb");
const heroVisual = document.querySelector(".hero-visual");
const backToTop = document.getElementById("back-to-top");
const navLinks = document.querySelectorAll('.nav a[href^="#"]');
const sectionIds = ["solutions", "services", "insights", "testimonials", "contact"];
const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (navToggle) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.target);
      let current = 0;
      const increment = Math.max(1, Math.floor(target / 60));
      const update = () => {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          return;
        }
        counter.textContent = current;
        requestAnimationFrame(update);
      };
      update();
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const track = document.querySelector("[data-track]");
const prevBtn = document.querySelector("[data-prev]");
const nextBtn = document.querySelector("[data-next]");
const dots = document.querySelectorAll(".carousel-dot");

let index = 0;

const updateCarousel = () => {
  if (!track) return;
  const width = track.clientWidth;
  track.style.transform = `translateX(${-index * width}px)`;
  track.style.transition = "transform 0.4s ease";
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === index);
  });
};

const goNext = () => {
  if (!track) return;
  index = index === track.children.length - 1 ? 0 : index + 1;
  updateCarousel();
};

let autoRotate;

if (prevBtn && nextBtn && track) {
  prevBtn.addEventListener("click", () => {
    index = index === 0 ? track.children.length - 1 : index - 1;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    goNext();
  });

  window.addEventListener("resize", updateCarousel);

  if (!motionReduced) {
    autoRotate = setInterval(goNext, 5500);
    track.addEventListener("mouseenter", () => clearInterval(autoRotate));
    track.addEventListener("mouseleave", () => {
      autoRotate = setInterval(goNext, 5500);
    });
  }
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const dotIndex = Number(dot.dataset.dot);
    index = Number.isNaN(dotIndex) ? 0 : dotIndex;
    updateCarousel();
  });
});

if (themeToggle) {
  const updateThemeText = () => {
    if (!themeToggleText) return;
    themeToggleText.textContent = document.body.classList.contains("light")
      ? "Light"
      : "Dark";
  };

  updateThemeText();

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    updateThemeText();
  });
}

const updateScrollProgress = () => {
  if (!scrollProgressBar) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) {
    scrollProgressBar.style.width = "0%";
    return;
  }
  const progress = (window.scrollY / maxScroll) * 100;
  scrollProgressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;

  if (scrollIndicator) {
    scrollIndicator.classList.toggle("hidden", window.scrollY > 40);
  }
};

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

if (backToTop) {
  backToTop.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const smoothScrollToHash = (hash) => {
  const target = document.querySelector(hash);
  if (!target) return;
  const header = document.querySelector(".site-header");
  const offset = header ? header.offsetHeight + 8 : 0;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
};

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    event.preventDefault();
    smoothScrollToHash(href);
    nav.classList.remove("open");
  });
});

const sectionElements = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const activateNav = () => {
  const header = document.querySelector(".site-header");
  const offset = header ? header.offsetHeight + 24 : 24;
  let currentId = "";

  sectionElements.forEach((section) => {
    if (window.scrollY >= section.offsetTop - offset) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
};

window.addEventListener("scroll", activateNav, { passive: true });
window.addEventListener("resize", activateNav);
activateNav();

if (!motionReduced && heroVisual && orb) {
  heroVisual.addEventListener("mousemove", (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    orb.style.transform = `translate(${x * 18}px, ${y * 18}px)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    orb.style.transform = "translate(0, 0)";
  });
}

if (!motionReduced) {
  const tiltTargets = document.querySelectorAll(
    ".card, .mini-card, .feature-card, .stat, .info-card, .carousel-card"
  );

  tiltTargets.forEach((element) => {
    element.addEventListener("mousemove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-6px)`;
    });

    element.addEventListener("mouseleave", () => {
      element.style.transform = "";
    });
  });
}
