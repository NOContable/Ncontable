const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector(".site-navigation");

if (menuToggle && siteNavigation) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    siteNavigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
    siteNavigation.classList.toggle("is-open", !isExpanded);
  });

  siteNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const guidance = {
  accounts: {
    service: "Acompañamiento contable",
    title: "Empecemos por tus cuentas.",
    description:
      "Podemos identificar qué información quieres organizar y qué te gustaría tener bajo control. Al conversar, revisaremos si el acompañamiento contable se ajusta a tu necesidad.",
    message: "Quiero organizar mis cuentas y conocer el acompañamiento contable.",
  },
  taxes: {
    service: "Orientación tributaria",
    title: "Aclaremos tu duda tributaria.",
    description:
      "Cuéntame qué tema o responsabilidad te genera inquietud. La orientación y su alcance se revisan de acuerdo con tu situación.",
    message: "Tengo una duda tributaria y quisiera saber cómo me puedes orientar.",
  },
  business: {
    service: "Organización financiera",
    title: "Démosle orden a tu negocio.",
    description:
      "Un buen primer paso es conversar sobre la información que quieres organizar y las decisiones que necesitas tomar.",
    message: "Quiero organizar mejor la información de mi negocio.",
  },
  learning: {
    service: "Asesoría educativa",
    title: "Aprendamos algo nuevo.",
    description:
      "Cuéntame qué tema quieres aprender o qué pregunta necesitas resolver. Podemos explorar una explicación clara y útil.",
    message: "Me interesa la asesoría educativa y quisiera consultar un tema.",
  },
};

const needButtons = document.querySelectorAll(".need-option");
const resultPanel = document.querySelector(".guide-result");
const resultService = document.querySelector(".result-service");
const resultTitle = document.querySelector(".result-title");
const resultDescription = document.querySelector(".result-description");
const resultAction = document.querySelector(".result-action");

if (resultPanel && resultService && resultTitle && resultDescription && resultAction) {
  needButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selection = guidance[button.dataset.need];
      if (!selection) {
        return;
      }

      needButtons.forEach((option) => {
        option.setAttribute("aria-pressed", String(option === button));
      });
      resultService.textContent = selection.service;
      resultTitle.textContent = selection.title;
      resultDescription.textContent = selection.description;
      resultAction.href = `https://wa.me/57312326726?text=${encodeURIComponent(`Hola, Neicy. ${selection.message}`)}`;
      resultAction.hidden = false;
      resultPanel.classList.remove("is-updated");
      requestAnimationFrame(() => resultPanel.classList.add("is-updated"));
    });
  });
}

const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (item.open) {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.open = false;
        }
      });
    }
  });
});

const revealTargets = document.querySelectorAll(".reveal");
if (
  revealTargets.length > 0 &&
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.documentElement.classList.add("has-motion");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
  );

  revealTargets.forEach((target, index) => {
    target.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
    revealObserver.observe(target);
  });
}

const siteHeader = document.querySelector(".site-header");
const floatingWhatsapp = document.querySelector(".floating-whatsapp");
const updatePageChrome = () => {
  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  if (floatingWhatsapp) {
    floatingWhatsapp.hidden = window.scrollY < 520;
  }
};

window.addEventListener("scroll", updatePageChrome, { passive: true });
updatePageChrome();

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
