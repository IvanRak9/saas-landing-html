/* =========================================================
   Flowbit landing — vanilla JavaScript
   Modules: mobile menu, sticky header, active nav link,
   scroll reveal, counters, pricing toggle, slider,
   form validation, scroll-to-top.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initHeaderOnScroll();
  initActiveNavLink();
  initReveal();
  initCounters();
  initPricingToggle();
  initSlider(document.getElementById("slider"));
  initForm(document.getElementById("signupForm"));
  document.getElementById("year").textContent = new Date().getFullYear();
});

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  const setOpen = (open) => {
    burger.classList.toggle("is-open", open);
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("no-scroll", open);
  };

  burger.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));

  // Close the menu after clicking a link or pressing Escape
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
  // Reset when resizing to desktop
  window.matchMedia("(min-width: 900px)").addEventListener("change", () => setOpen(false));
}

/* ---------- Header shadow + scroll-to-top button ---------- */
function initHeaderOnScroll() {
  const header = document.getElementById("header");
  const toTop = document.getElementById("toTop");

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    toTop.classList.toggle("is-visible", y > 600);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  onScroll();
}

/* ---------- Highlight nav link of the visible section ---------- */
function initActiveNavLink() {
  const links = [...document.querySelectorAll(".nav__link")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- Reveal elements on scroll ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  // Small stagger for elements in the same grid
  items.forEach((item) => {
    const siblings = [...item.parentElement.children].filter((el) => el.classList.contains("reveal"));
    item.style.transitionDelay = `${siblings.indexOf(item) * 80}ms`;
    observer.observe(item);
  });
}

/* ---------- Animated number counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");

  const animate = (el) => {
    const target = Number(el.dataset.count);
    const duration = 1600;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      el.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((c) => observer.observe(c));
}

/* ---------- Monthly / yearly pricing toggle ---------- */
function initPricingToggle() {
  const toggle = document.getElementById("billingSwitch");
  const prices = document.querySelectorAll(".price");
  const labels = document.querySelectorAll("[data-billing-label]");

  const format = (value) => `$${Number.isInteger(value) ? value : value.toFixed(2)}`;

  toggle.addEventListener("click", () => {
    const yearly = toggle.getAttribute("aria-checked") !== "true";
    toggle.setAttribute("aria-checked", String(yearly));

    prices.forEach((price) => {
      price.textContent = format(Number(yearly ? price.dataset.yearly : price.dataset.monthly));
    });
    labels.forEach((label) =>
      label.classList.toggle("is-active", label.dataset.billingLabel === (yearly ? "yearly" : "monthly"))
    );
  });
}

/* ---------- Testimonials slider (buttons, dots, swipe, autoplay) ---------- */
function initSlider(root) {
  if (!root) return;

  const track = root.querySelector(".slider__track");
  const slides = [...track.children];
  const dotsWrap = root.querySelector(".slider__dots");
  let index = 0;
  let timer;

  const dots = slides.map((_, i) => {
    const dot = document.createElement("button");
    dot.className = "slider__dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Go to review ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.append(dot);
    return dot;
  });

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, d) => {
      dot.classList.toggle("is-active", d === index);
      dot.setAttribute("aria-selected", String(d === index));
    });
    restartAutoplay();
  }

  function restartAutoplay() {
    clearInterval(timer);
    timer = setInterval(() => goTo(index + 1), 6000);
  }

  root.querySelectorAll(".slider__btn").forEach((btn) =>
    btn.addEventListener("click", () => goTo(index + Number(btn.dataset.dir)))
  );

  // Touch swipe
  let startX = 0;
  track.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  track.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) goTo(index + (diff < 0 ? 1 : -1));
  });

  // Pause on hover
  root.addEventListener("mouseenter", () => clearInterval(timer));
  root.addEventListener("mouseleave", restartAutoplay);

  goTo(0);
}

/* ---------- Form validation ---------- */
function initForm(form) {
  if (!form) return;

  const success = document.getElementById("formSuccess");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    name: (v) => (v.trim().length < 2 ? "Please enter at least 2 characters." : ""),
    email: (v) => (!emailRe.test(v.trim()) ? "Please enter a valid email address." : ""),
    team: (v) => (!v ? "Please choose your team size." : ""),
  };

  const validateField = (field) => {
    const message = rules[field.name]?.(field.value) ?? "";
    const wrapper = field.closest(".form__field");
    wrapper.classList.toggle("has-error", Boolean(message));
    wrapper.querySelector(".form__error").textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  };

  // Validate on blur, re-validate while typing once a field has an error
  form.querySelectorAll("input, select").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.closest(".form__field").classList.contains("has-error")) validateField(field);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll("input, select")];
    const valid = fields.map(validateField).every(Boolean);

    if (!valid) {
      fields.find((f) => f.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }

    // In a real project: send data with fetch() to an API here
    const data = Object.fromEntries(new FormData(form));
    console.log("Form data:", data);

    form.reset();
    success.hidden = false;
    setTimeout(() => (success.hidden = true), 5000);
  });
}
