const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector(".site-navigation");

const themeToggles = Array.from(document.querySelectorAll(".theme-toggle"));
const themePreferenceKey = "nocontable-theme";
const themeColor = document.querySelector('meta[name="theme-color"]');

const readSavedTheme = () => {
  try {
    return window.localStorage.getItem(themePreferenceKey);
  } catch (error) {
    if (error instanceof DOMException && error.name === "SecurityError") {
      return null;
    }
    throw error;
  }
};

const saveTheme = (theme) => {
  try {
    window.localStorage.setItem(themePreferenceKey, theme);
  } catch (error) {
    if (!(error instanceof DOMException && error.name === "SecurityError")) {
      throw error;
    }
  }
};

const setTheme = (theme) => {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  if (themeColor) {
    themeColor.content = isDark ? "#0B1626" : "#F8FAFC";
  }
  const label = isDark ? "Cambiar al modo claro" : "Cambiar al modo oscuro";
  themeToggles.forEach((themeToggle) => {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
  });
};

const savedTheme = readSavedTheme();
const initialTheme =
  savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

setTheme(initialTheme);

themeToggles.forEach((themeToggle) => {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    saveTheme(nextTheme);
  });
});

const achievementsDialog = document.querySelector(".achievements-dialog");
const achievementsTrigger = document.querySelector(".button-achievements");
const achievementsClose = document.querySelector(".achievements-dialog-close");

if (achievementsDialog && achievementsTrigger && achievementsClose) {
  const closeAchievementsDialog = () => {
    if (!achievementsDialog.open) {
      return;
    }
    achievementsDialog.close();
    achievementsTrigger.focus();
  };

  achievementsTrigger.addEventListener("click", () => {
    achievementsDialog.showModal();
    achievementsClose.focus();
  });

  achievementsClose.addEventListener("click", () => {
    closeAchievementsDialog();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && achievementsDialog.open) {
      event.preventDefault();
      closeAchievementsDialog();
    }
  });

  achievementsDialog.addEventListener("click", (event) => {
    if (event.target === achievementsDialog) {
      closeAchievementsDialog();
    }
  });
}

const protectedImageSelector = "img, .achievement-document-image, .about-visual, .brand, .logo-frame";

document.addEventListener("contextmenu", (event) => {
  if (event.target instanceof Element && event.target.closest(protectedImageSelector)) {
    event.preventDefault();
  }
});

document.addEventListener("dragstart", (event) => {
  if (event.target instanceof Element && event.target.closest(protectedImageSelector)) {
    event.preventDefault();
  }
});

document.addEventListener("selectstart", (event) => {
  if (event.target instanceof Element && event.target.closest(".achievement-document-image, .about-visual")) {
    event.preventDefault();
  }
});

document.addEventListener("copy", (event) => {
  if (event.target instanceof Element && event.target.closest(".achievement-document-image, .about-visual")) {
    event.preventDefault();
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
    event.preventDefault();
  }
});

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
      "Revisaremos cómo llevas tus ingresos, gastos y facturación para proponerte una forma más ordenada de manejarlos. La idea es que tengas claridad sobre tu dinero y puedas decidir con tranquilidad.",
    points: [
      "Organización de ingresos y gastos.",
      "Revisión de facturación y Excel básico.",
      "Un primer paso concreto para ordenar tus cuentas.",
    ],
    message: "Quiero organizar mis cuentas y conocer el acompañamiento contable.",
  },
  taxes: {
    service: "Trámites DIAN y RUT",
    title: "Aclaremos tu trámite o duda tributaria.",
    description:
      "Cuéntame qué trámite necesitas realizar o qué obligación te genera inquietud. Revisamos tu caso, te explico qué información se necesita y cómo podemos avanzar.",
    points: [
      "Orientación sobre trámites DIAN y RUT.",
      "Revisión de la información que debes tener a mano.",
      "Acompañamiento para entender cada paso.",
    ],
    message: "Tengo una duda o trámite de DIAN/RUT y quisiera saber cómo me puedes orientar.",
  },
  business: {
    service: "Asesoría para emprendedores",
    title: "Impulsemos tu negocio.",
    description:
      "Si estás empezando o quieres darle orden a tu emprendimiento, conversemos sobre tu manejo financiero, tus herramientas de trabajo y lo que necesitas para tomar mejores decisiones.",
    points: [
      "Organización financiera para emprendedores.",
      "Apoyo con facturación y Excel básico.",
      "Recomendaciones prácticas según tu etapa.",
    ],
    message: "Tengo un emprendimiento y quiero asesoría para organizarlo y hacerlo crecer.",
  },
  school: {
    service: "Refuerzo escolar",
    title: "Acompañamiento para primaria y bachillerato.",
    description:
      "Cuéntame qué materia o tema le cuesta más al estudiante y cómo es su ritmo de aprendizaje. Revisamos la necesidad y acordamos un acompañamiento que refuerce su comprensión.",
    points: [
      "Refuerzo para estudiantes de primaria y bachillerato.",
      "Explicaciones adaptadas al ritmo del estudiante.",
      "Acompañamiento con la guía del docente.",
    ],
    message: "Busco refuerzo escolar para un estudiante de primaria o bachillerato.",
  },
  homework: {
    service: "Acompañamiento de tareas",
    title: "Tareas con más claridad.",
    description:
      "Más que resolver la tarea, la idea es acompañar al estudiante para que entienda lo que hace, gane autonomía y entregue sus trabajos con mayor seguridad.",
    points: [
      "Orientación durante el desarrollo de tareas.",
      "Apoyo para comprender, no solo completar.",
      "Seguimiento cercano al estudiante.",
    ],
    message: "Quisiera acompañamiento para las tareas de un estudiante.",
  },
  university: {
    service: "Tutorías contables universitarias",
    title: "Refuerza tus temas contables.",
    description:
      "Si estás en la universidad y necesitas apoyo con contabilidad, finanzas o temas relacionados, cuéntame qué materia y qué contenidos quieres reforzar para orientarte.",
    points: [
      "Apoyo con temas contables y financieros.",
      "Explicaciones claras para nivel universitario.",
      "Preparación para evaluaciones y trabajos.",
    ],
    message: "Necesito tutorías contables universitarias y quisiera contar mi caso.",
  },
  writing: {
    service: "Trabajos escritos y normas APA",
    title: "Escribe con estructura y normas APA.",
    description:
      "Cuéntame qué tipo de trabajo necesitas presentar y en qué punto estás. Te orientaré con la organización del contenido, el formato y las normas de citación.",
    points: [
      "Orientación para estructurar trabajos escritos.",
      "Revisión de formato y citación en normas APA.",
      "Acompañamiento respetando tu propia autoría.",
    ],
    message: "Necesito apoyo con un trabajo escrito y normas APA.",
  },
  unsure: {
    service: "Orientación inicial",
    title: "Encontrémonos y veamos por dónde empezar.",
    description:
      "No necesitas tener todo claro. Cuéntame lo que te preocupa o lo que quieres lograr y, con gusto, revisamos juntos qué servicio o acompañamiento tiene más sentido para ti.",
    points: [
      "Conversación inicial sin compromiso.",
      "Identificación de tu necesidad prioritaria.",
      "Una ruta clara para dar el siguiente paso.",
    ],
    message: "No estoy seguro de qué servicio necesito y quisiera orientación.",
  },
};

const needButtons = document.querySelectorAll(".need-option");
const resultPanel = document.querySelector(".guide-result");
const resultService = document.querySelector(".result-service");
const resultTitle = document.querySelector(".result-title");
const resultDescription = document.querySelector(".result-description");
const resultPoints = document.querySelector(".result-points");
const resultAction = document.querySelector(".result-action");

const renderResultPoints = (points) => {
  if (!resultPoints) {
    return;
  }
  resultPoints.replaceChildren();
  points.forEach((point) => {
    const item = document.createElement("li");
    const icon = document.createElement("span");
    icon.className = "result-check";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4 10-10" /></svg>';
    const label = document.createElement("span");
    label.textContent = point;
    item.append(icon, label);
    resultPoints.append(item);
  });
};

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
      renderResultPoints(selection.points);
      resultAction.href = `https://wa.me/573123265726?text=${encodeURIComponent(`Hola, Neicy. ${selection.message}`)}`;
      resultAction.hidden = false;
      resultPanel.classList.remove("is-updated");
      requestAnimationFrame(() => {
        resultPanel.classList.add("is-updated");
        requestAnimationFrame(() => {
          const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          resultAction.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "center",
          });
        });
      });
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

const spotlightTargets = document.querySelectorAll(
  ".service-card, .need-option, .faq-item, .detail-card, .reason-card",
);
if (
  spotlightTargets.length > 0 &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
  spotlightTargets.forEach((target) => {
    target.addEventListener("pointermove", (event) => {
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      target.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    });
  });
}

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
const floatingBackToTop = document.querySelector(".floating-back-to-top");
const navLinks = Array.from(document.querySelectorAll(".site-navigation > a:not(.button)"));
const navSections = navLinks
  .map((link) => {
    const href = link.getAttribute("href");
    return href && href.startsWith("#") ? document.querySelector(href) : null;
  })
  .filter(Boolean);
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const floatingActionsThreshold = 420;
let activeNavLink = null;

const setActiveNavLink = (activeLink) => {
  navLinks.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (!siteNavigation) {
    return;
  }

  siteNavigation.classList.toggle("has-active", Boolean(activeLink));
  if (activeLink) {
    siteNavigation.style.setProperty("--indicator-x", `${activeLink.offsetLeft}px`);
    siteNavigation.style.setProperty("--indicator-width", `${activeLink.offsetWidth}px`);
  }
};

const updateScrollSpy = () => {
  const probe = window.scrollY + window.innerHeight * 0.34;
  let currentSection = null;

  navSections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    if (sectionTop - 110 <= probe) {
      currentSection = section;
    }
  });

  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    currentSection = navSections[navSections.length - 1] || currentSection;
  }

  const currentLink = currentSection
    ? navLinks.find((link) => link.getAttribute("href") === `#${currentSection.id}`) || null
    : null;

  if (currentLink !== activeNavLink) {
    activeNavLink = currentLink;
    setActiveNavLink(currentLink);
  }
};

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    activeNavLink = link;
    setActiveNavLink(link);
  });
});

const updatePageChrome = () => {
  const scrollTop = Math.max(window.scrollY, 0);
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? Math.min(Math.max(scrollTop / scrollableHeight, 0), 1) : 0;

  if (siteHeader) {
    siteHeader.style.setProperty("--scroll-progress", progress.toFixed(4));
    siteHeader.classList.toggle("is-scrolled", scrollTop > 24);
  }

  if (floatingBackToTop) {
    floatingBackToTop.style.setProperty("--scroll-progress", progress.toFixed(4));
  }

  const showFloatingActions = scrollTop >= floatingActionsThreshold;
  if (floatingWhatsapp) {
    floatingWhatsapp.hidden = !showFloatingActions;
  }
  if (floatingBackToTop) {
    floatingBackToTop.hidden = !showFloatingActions;
  }

  updateScrollSpy();
};

if (floatingBackToTop) {
  floatingBackToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
  });
}

let scrollFrame = null;
const requestPageChromeUpdate = () => {
  if (scrollFrame !== null) {
    return;
  }
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = null;
    updatePageChrome();
  });
};

window.addEventListener("scroll", requestPageChromeUpdate, { passive: true });
window.addEventListener("resize", () => {
  if (activeNavLink) {
    setActiveNavLink(activeNavLink);
  }
  requestPageChromeUpdate();
});
updatePageChrome();

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

(() => {
  const gaMeta = document.querySelector('meta[name="ga-measurement-id"]');
  const plausibleMeta = document.querySelector('meta[name="plausible-domain"]');
  const gaMeasurementId = gaMeta?.content.trim() || "";
  const plausibleDomain = plausibleMeta?.content.trim() || "";
  const analyticsConfigured =
    /^G-[A-Z0-9]+$/i.test(gaMeasurementId) || Boolean(plausibleDomain);
  const consentKey = "nocontable-cookie-consent";
  const cookieBanner = document.querySelector("[data-cookie-banner]");
  const cookieAccept = document.querySelector("[data-cookie-accept]");
  const cookieReject = document.querySelector("[data-cookie-reject]");
  const cookiePreferenceButtons = document.querySelectorAll("[data-cookie-preferences]");
  let analyticsProvider = null;
  let analyticsLoaded = false;

  if (!analyticsConfigured) {
    cookiePreferenceButtons.forEach((button) => {
      button.hidden = true;
    });
    return;
  }

  const readCookieConsent = () => {
    try {
      return window.localStorage.getItem(consentKey);
    } catch (error) {
      if (error instanceof DOMException && error.name === "SecurityError") {
        return null;
      }
      throw error;
    }
  };

  const saveCookieConsent = (value) => {
    try {
      window.localStorage.setItem(consentKey, value);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "SecurityError")) {
        throw error;
      }
    }
  };

  const setCookieBannerVisible = (visible) => {
    if (cookieBanner) {
      cookieBanner.hidden = !visible;
    }
  };

  const clearAnalyticsCookies = () => {
    const analyticsCookieNames = document.cookie
      .split(";")
      .map((cookie) => cookie.trim().split("=")[0])
      .filter((name) => /^_ga(?:_|$)|^_gid$|^_gat/.test(name));

    analyticsCookieNames.forEach((name) => {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    });
  };

  const loadAnalytics = () => {
    if (analyticsLoaded) {
      return;
    }

    if (/^G-[A-Z0-9]+$/i.test(gaMeasurementId)) {
      window.dataLayer = window.dataLayer || [];
      window.gtag =
        window.gtag ||
        function gtag() {
          window.dataLayer.push(arguments);
        };
      window.gtag("js", new Date());
      window.gtag("config", gaMeasurementId, { send_page_view: true });
      const gaScript = document.createElement("script");
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`;
      document.head.append(gaScript);
      analyticsProvider = "ga4";
    } else if (plausibleDomain) {
      window.plausible =
        window.plausible ||
        function plausible() {
          (window.plausible.q = window.plausible.q || []).push(arguments);
        };
      const plausibleScript = document.createElement("script");
      plausibleScript.defer = true;
      plausibleScript.dataset.domain = plausibleDomain;
      plausibleScript.src = "https://plausible.io/js/script.js";
      document.head.append(plausibleScript);
      analyticsProvider = "plausible";
    }

    if (analyticsProvider) {
      analyticsLoaded = true;
    }
  };

  const applyCookieConsent = (value) => {
    saveCookieConsent(value);
    setCookieBannerVisible(false);

    if (value === "accepted") {
      loadAnalytics();
    } else {
      clearAnalyticsCookies();
      if (analyticsLoaded) {
        window.location.reload();
      }
    }
  };

  const storedConsent = readCookieConsent();
  if (storedConsent === "accepted") {
    loadAnalytics();
  } else {
    clearAnalyticsCookies();
    if (storedConsent !== "rejected") {
      setCookieBannerVisible(true);
    }
  }

  cookieAccept?.addEventListener("click", () => applyCookieConsent("accepted"));
  cookieReject?.addEventListener("click", () => applyCookieConsent("rejected"));
  cookiePreferenceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setCookieBannerVisible(true);
      cookieReject?.focus();
    });
  });

  const contactRequestForm = document.querySelector("#contact-request-form");
  const contactRequestResult = document.querySelector("#contact-request-result");
  const contactRequestLink = document.querySelector("#contact-request-link");
  if (
    contactRequestForm instanceof HTMLFormElement &&
    contactRequestResult instanceof HTMLElement &&
    contactRequestLink instanceof HTMLAnchorElement
  ) {
    const clearPreparedMessage = () => {
      contactRequestResult.hidden = true;
      contactRequestLink.hidden = true;
      contactRequestLink.removeAttribute("href");
      delete contactRequestLink.dataset.service;
    };

    contactRequestForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(contactRequestForm);
      const service = String(formData.get("service") || "");
      const preferredTime = String(formData.get("preferred-time") || "");
      const details = String(formData.get("details") || "").trim();
      const message = [
        "Hola, Neicy. Quisiera solicitar información.",
        `Servicio: ${service}`,
        `Horario preferido: ${preferredTime}`,
        ...(details ? [`Consulta: ${details}`] : []),
      ].join("\n");

      contactRequestLink.href = `https://wa.me/573123265726?text=${encodeURIComponent(message)}`;
      contactRequestLink.dataset.service = service;
      contactRequestLink.hidden = false;
      contactRequestResult.hidden = false;
      contactRequestLink.focus();
    });

    contactRequestForm.addEventListener("input", clearPreparedMessage);
    contactRequestForm.addEventListener("change", clearPreparedMessage);
  }

  const trackContactClick = (name, params) => {
    if (analyticsProvider === "ga4" && typeof window.gtag === "function") {
      window.gtag("event", name, params);
    } else if (analyticsProvider === "plausible" && typeof window.plausible === "function") {
      const props = {};
      Object.entries(params).forEach(([key, value]) => {
        if (["string", "number", "boolean"].includes(typeof value)) {
          props[key] = String(value);
        }
      });
      window.plausible(name, { props });
    }
  };

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }
    const link = event.target.closest("a[href]");
    if (!link) {
      return;
    }
    const rawHref = link.getAttribute("href") || "";
    const absoluteHref = link.href || rawHref;
    const isWhatsApp = /wa\.me|api\.whatsapp\.com/i.test(absoluteHref);
    const isEmail = /^mailto:/i.test(rawHref);
    if (!isWhatsApp && !isEmail) {
      return;
    }

    const isPrivateMessage = link.hasAttribute("data-private-message");
    const contextNode = link.closest("section, dialog, footer, header");
    const floatingNode = link.closest(".floating-actions");
    const context = contextNode?.id || (floatingNode ? "floating" : "general");
    const serviceNode = link.closest("[data-service], .service-card, .detail-card");
    const service =
      link.dataset.service ||
      serviceNode?.dataset.service ||
      serviceNode?.querySelector("h3")?.textContent.trim() ||
      "";
    const selectedNeed = document.querySelector('.need-option[aria-pressed="true"]');
    const params = {
      link_url: isWhatsApp ? "https://wa.me/" : absoluteHref,
      link_text: (link.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100),
      link_context: context,
    };
    if (service) {
      params.service = service.slice(0, 100);
    }
    if (isWhatsApp && !isPrivateMessage && selectedNeed?.dataset.need) {
      params.guide_need = selectedNeed.dataset.need;
    }
    trackContactClick(isWhatsApp ? "whatsapp_click" : "email_click", params);
  });
})();
