const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const form = document.getElementById("lead-form");
const formMessage = document.getElementById("form-message");
const endpoint = window.LEADPULSE_ENDPOINT || "";
const LANGUAGE_KEY = "leadpulse_language";
const SUPPORTED_LANGS = ["uk", "en", "de"];
let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "uk";
if (!SUPPORTED_LANGS.includes(currentLanguage)) currentLanguage = "uk";

const i18nDefaultsText = {};
const i18nDefaultsHtml = {};
document.querySelectorAll("[data-i18n]").forEach((el) => {
  const key = el.getAttribute("data-i18n");
  if (key && i18nDefaultsText[key] === undefined) i18nDefaultsText[key] = el.textContent;
});
document.querySelectorAll("[data-i18n-html]").forEach((el) => {
  const key = el.getAttribute("data-i18n-html");
  if (key && i18nDefaultsHtml[key] === undefined) i18nDefaultsHtml[key] = el.innerHTML;
});
document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
  const key = el.getAttribute("data-i18n-placeholder");
  if (key && i18nDefaultsText[`__ph_${key}`] === undefined) {
    i18nDefaultsText[`__ph_${key}`] = el.getAttribute("placeholder") || "";
  }
});

const translations = {
  // HTML defaults are Ukrainian; uk pack covers runtime-only strings.
  uk: {
    "lang.bannerLabel": "Мова / Language / Sprache",
    "msg.blocked": "Надсилання заблоковано.",
    "msg.demo": "Демо-режим: лід збережено локально. Додайте LEADPULSE_ENDPOINT у config.js для живого збору.",
    "msg.success": "Дякуємо. Запит на аудит отримано. Ми зв'яжемося з вами найближчим часом.",
    "msg.error": "Не вдалося надіслати запит зараз. Ми зберегли його локально та повторимо вручну.",
    "reach.shareTweet": "AI follow-up менш ніж за 2 хв для локального сервісного бізнесу — безкоштовний аудит:",
    "reach.copied": "Посилання скопійовано — вставляйте будь-де.",
    "footer.growthKit": "Набір зростання",
    "footer.sitemap": "Карта сайту",
    "meta.title": "LeadPulse AI | Автоматичне повернення втрачених лідів",
    "meta.description": "LeadPulse AI допомагає локальному сервісному бізнесу повертати пропущені ліди та бронювати більше заявок на автопілоті."
  },
  en: {
    "lang.bannerLabel": "Language / Мова / Sprache",
    "nav.bookCall": "Book 15-min call",
    "nav.cta": "Get Free Audit",
    "hero.eyebrow": "For Local Service Businesses",
    "hero.title": "Stop losing high-value leads while your team is busy.",
    "hero.copy": "We build an AI follow-up system that replies in under 2 minutes, re-engages missed calls, and books more jobs on autopilot.",
    "hero.ctaPrimary": "Book My Free Audit",
    "hero.ctaSecondary": "See How It Works",
    "hero.bookCall": "Book 15-min call",
    "hero.trust1": "No long-term contracts",
    "hero.trust2": "Setup in 5-7 days",
    "hero.trust3": "Weekly performance reporting",
    "hero.cardTitle": "Estimated Lift",
    "hero.metric1": "Missed leads recovered",
    "hero.metric1Value": "+22-37%",
    "hero.metric2": "Response speed",
    "hero.metric2Value": "< 2 min",
    "hero.metric3": "Booked jobs",
    "hero.metric3Value": "+15-28%",
    "hero.disclaimer": "Typical first 30 days after deployment. Results depend on niche and lead volume.",
    "proof.kicker": "Why owners choose us",
    "proof.card1Title": "Revenue-first automation",
    "proof.card1Copy": "Every workflow is tied to booked appointments and recovered opportunities.",
    "proof.card2Title": "Built for busy teams",
    "proof.card2Copy": "Your staff keeps working as usual while AI handles speed-to-lead and follow-up.",
    "proof.card3Title": "Transparent weekly reports",
    "proof.card3Copy": "You see exactly how many leads were saved, converted, and worth.",
    "how.kicker": "How it works",
    "how.step1Title": "Audit Your Lead Flow",
    "how.step1Copy": "We map where leads drop off: forms, calls, inbox, and follow-up.",
    "how.step2Title": "Deploy AI Recovery System",
    "how.step2Copy": "We launch instant replies, reminders, reactivation sequences, and pipeline tracking.",
    "how.step3Title": "Scale What Converts",
    "how.step3Copy": "Each week we optimize scripts and automations to lift conversion rates further.",
    "pricing.kicker": "Simple pricing",
    "pricing.launchTitle": "Launch",
    "pricing.launch1": "Lead flow audit",
    "pricing.launch2": "AI response scripts",
    "pricing.launch3": "CRM integration",
    "pricing.badge": "Most Popular",
    "pricing.growthTitle": "Growth",
    "pricing.growth1": "Everything in Launch",
    "pricing.growth2": "Follow-up automations",
    "pricing.growth3": "Weekly optimization",
    "pricing.growth4": "Owner KPI reports",
    "pricing.scaleTitle": "Scale",
    "pricing.scalePrice": "Custom",
    "pricing.scale1": "Multi-location rollout",
    "pricing.scale2": "Advanced analytics",
    "pricing.scale3": "Priority support",
    "faq.kicker": "FAQ",
    "faq.q1": "How fast can we launch?",
    "faq.a1": "Typical deployment is 5-7 business days after strategy call and access handoff.",
    "faq.q2": "Do we need new software?",
    "faq.a2": "No. We can work with your existing CRM or connect a lightweight stack.",
    "faq.q3": "Can this work for low lead volume?",
    "faq.a3": "Yes, but strongest ROI appears when you get at least 100 inbound leads monthly.",
    "contact.kicker": "Free conversion audit",
    "contact.title": "See how many leads you are losing right now.",
    "contact.copy": "Fill this in and we send your custom opportunity map within 24 hours.",
    "form.name": "Name",
    "form.phone": "Phone / WhatsApp",
    "form.phonePlaceholder": "+1 555 123 4567",
    "form.email": "Business Email",
    "form.businessType": "Business Type",
    "form.businessTypePlaceholder": "HVAC, Plumbing, Dental...",
    "form.leadVolume": "Monthly Lead Volume",
    "form.chooseOne": "Choose one",
    "form.submit": "Get My Free Audit",
    "form.note": "By submitting, you agree to be contacted about your audit.",
    "footer.copyright": "© <span id=\"year\"></span> LeadPulse AI. All rights reserved.",
    "footer.growthKit": "Growth kit",
    "footer.sitemap": "Sitemap",
    "footer.backToTop": "Back to top",
    "reach.kicker": "Grow reach",
    "reach.title": "Get more eyes on LeadPulse",
    "reach.copy": "One link, copy-paste posts, and SEO basics — free distribution kit.",
    "reach.copyLink": "Copy site link",
    "reach.shareLinkedin": "Share on LinkedIn",
    "reach.shareX": "Share on X",
    "reach.growthKit": "Full growth kit →",
    "reach.shareTweet": "AI follow-up in under 2 min for local service businesses — free audit:",
    "reach.copied": "Link copied — paste it anywhere.",
    "msg.blocked": "Submission blocked.",
    "msg.demo": "Demo mode: lead saved locally. Add LEADPULSE_ENDPOINT in config.js for live capture.",
    "msg.success": "Thanks. Your audit request was received. We will contact you shortly.",
    "msg.error": "Could not send the request now. We saved it locally and will follow up manually.",
    "meta.title": "LeadPulse AI | Recover Lost Leads Automatically",
    "meta.description": "LeadPulse AI helps local service businesses recover missed leads and book more jobs on autopilot."
  },
  de: {
    "lang.bannerLabel": "Sprache / Language / Мова",
    "nav.bookCall": "15-Min. Call",
    "nav.cta": "Kostenloses Audit erhalten",
    "hero.eyebrow": "Fur lokale Dienstleistungsunternehmen",
    "hero.title": "Verlieren Sie keine hochwertigen Leads mehr, wahrend Ihr Team beschaftigt ist.",
    "hero.copy": "Wir bauen ein KI-Follow-up-System, das in unter 2 Minuten antwortet, verpasste Anrufe reaktiviert und mehr Auftrage automatisch bucht.",
    "hero.ctaPrimary": "Mein kostenloses Audit buchen",
    "hero.ctaSecondary": "So funktioniert es",
    "hero.bookCall": "15-Min. Termin buchen",
    "hero.trust1": "Keine Langzeitvertrage",
    "hero.trust2": "Start in 5-7 Tagen",
    "hero.trust3": "Wochentliche Performance-Berichte",
    "hero.cardTitle": "Erwarteter Effekt",
    "hero.metric1": "Zuruckgewonnene verpasste Leads",
    "hero.metric1Value": "+22-37%",
    "hero.metric2": "Antwortgeschwindigkeit",
    "hero.metric2Value": "< 2 Min",
    "hero.metric3": "Gebuchte Auftrage",
    "hero.metric3Value": "+15-28%",
    "hero.disclaimer": "Typische Ergebnisse in den ersten 30 Tagen nach dem Go-live. Abhangig von Nische und Lead-Volumen.",
    "proof.kicker": "Warum Unternehmer uns wahlen",
    "proof.card1Title": "Umsatzorientierte Automatisierung",
    "proof.card1Copy": "Jeder Workflow ist auf gebuchte Termine und gerettete Chancen ausgerichtet.",
    "proof.card2Title": "Fur ausgelastete Teams",
    "proof.card2Copy": "Ihr Team arbeitet wie gewohnt, wahrend KI Speed-to-Lead und Follow-up ubernimmt.",
    "proof.card3Title": "Transparente Wochenberichte",
    "proof.card3Copy": "Sie sehen genau, wie viele Leads gerettet, konvertiert und wertvoll waren.",
    "how.kicker": "So funktioniert es",
    "how.step1Title": "Lead-Flow analysieren",
    "how.step1Copy": "Wir identifizieren, wo Leads verloren gehen: Formulare, Anrufe, Postfach und Follow-up.",
    "how.step2Title": "KI-Recovery-System ausrollen",
    "how.step2Copy": "Wir starten Sofortantworten, Erinnerungen, Reaktivierung und Pipeline-Tracking.",
    "how.step3Title": "Konversion skalieren",
    "how.step3Copy": "Wochentlich optimieren wir Skripte und Automatisierungen fur bessere Abschlussraten.",
    "pricing.kicker": "Einfache Preise",
    "pricing.launchTitle": "Launch",
    "pricing.launch1": "Lead-Flow-Audit",
    "pricing.launch2": "KI-Antwortskripte",
    "pricing.launch3": "CRM-Integration",
    "pricing.badge": "Am beliebtesten",
    "pricing.growthTitle": "Growth",
    "pricing.growth1": "Alles aus Launch",
    "pricing.growth2": "Follow-up-Automatisierung",
    "pricing.growth3": "Wochentliche Optimierung",
    "pricing.growth4": "KPI-Reports fur Inhaber",
    "pricing.scaleTitle": "Scale",
    "pricing.scalePrice": "Individuell",
    "pricing.scale1": "Rollout fur mehrere Standorte",
    "pricing.scale2": "Erweiterte Analytik",
    "pricing.scale3": "Priorisierter Support",
    "faq.kicker": "FAQ",
    "faq.q1": "Wie schnell konnen wir starten?",
    "faq.a1": "Der Start dauert typischerweise 5-7 Werktage nach Strategiegesprach und Freigaben.",
    "faq.q2": "Brauchen wir neue Software?",
    "faq.a2": "Nein. Wir arbeiten mit Ihrem bestehenden CRM oder verbinden einen schlanken Stack.",
    "faq.q3": "Funktioniert das bei wenig Leads?",
    "faq.a3": "Ja, den starksten ROI sehen wir meist ab 100 eingehenden Leads pro Monat.",
    "contact.kicker": "Kostenloses Conversion-Audit",
    "contact.title": "Sehen Sie, wie viele Leads Sie aktuell verlieren.",
    "contact.copy": "Formular ausfullen und wir senden Ihre individuelle Potenzialanalyse innerhalb von 24 Stunden.",
    "form.name": "Name",
    "form.phone": "Telefon / WhatsApp",
    "form.phonePlaceholder": "+49 151 12345678",
    "form.email": "Business-E-Mail",
    "form.businessType": "Branche",
    "form.businessTypePlaceholder": "HVAC, Plumbing, Dental...",
    "form.leadVolume": "Monatliches Lead-Volumen",
    "form.chooseOne": "Bitte wahlen",
    "form.submit": "Kostenloses Audit anfordern",
    "form.note": "Mit dem Absenden stimmen Sie der Kontaktaufnahme bezuglich Ihres Audits zu.",
    "footer.copyright": "© <span id=\"year\"></span> LeadPulse AI. Alle Rechte vorbehalten.",
    "footer.growthKit": "Growth kit",
    "footer.sitemap": "Sitemap",
    "footer.backToTop": "Nach oben",
    "reach.kicker": "Reichweite steigern",
    "reach.title": "Mehr Sichtbarkeit fur LeadPulse",
    "reach.copy": "Ein Link, Copy-Paste-Posts und SEO-Basics — kostenloses Distribution-Kit.",
    "reach.copyLink": "Seitenlink kopieren",
    "reach.shareLinkedin": "Auf LinkedIn teilen",
    "reach.shareX": "Auf X teilen",
    "reach.growthKit": "Vollständiges Growth kit →",
    "reach.shareTweet": "KI-Follow-up in unter 2 Min fur lokale Dienstleister — kostenloses Audit:",
    "reach.copied": "Link kopiert — einfach einfugen.",
    "msg.blocked": "Senden blockiert.",
    "msg.demo": "Demo-Modus: Lead lokal gespeichert. Fugen Sie LEADPULSE_ENDPOINT in config.js ein.",
    "msg.success": "Danke. Ihre Audit-Anfrage ist eingegangen. Wir melden uns in Kurze.",
    "msg.error": "Anfrage konnte gerade nicht gesendet werden. Wir haben sie lokal gespeichert und senden manuell nach.",
    "meta.title": "LeadPulse AI | Verlorene Leads automatisch zuruckgewinnen",
    "meta.description": "LeadPulse AI hilft lokalen Dienstleistern, verpasste Leads zuruckzugewinnen und mehr Auftrage automatisch zu buchen."
  }
};

function t(key) {
  const langPack = translations[currentLanguage] || {};
  if (langPack[key] !== undefined) return langPack[key];
  if (i18nDefaultsText[key] !== undefined) return i18nDefaultsText[key];
  if (translations.uk[key] !== undefined) return translations.uk[key];
  if (translations.en[key] !== undefined) return translations.en[key];
  return key;
}

function applyMeta() {
  const title = t("meta.title");
  if (title && title !== "meta.title") document.title = title;
  const desc = t("meta.description");
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl && desc && desc !== "meta.description") descEl.setAttribute("content", desc);
}

function applyLanguage(lang) {
  currentLanguage = SUPPORTED_LANGS.includes(lang) ? lang : "uk";
  localStorage.setItem(LANGUAGE_KEY, currentLanguage);
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const pack = translations[currentLanguage] || {};
    if (pack[key] !== undefined) {
      el.textContent = pack[key];
    } else if (i18nDefaultsText[key] !== undefined) {
      el.textContent = i18nDefaultsText[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    const pack = translations[currentLanguage] || {};
    if (pack[key] !== undefined) {
      el.innerHTML = pack[key];
    } else if (i18nDefaultsHtml[key] !== undefined) {
      el.innerHTML = i18nDefaultsHtml[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const pack = translations[currentLanguage] || {};
    if (pack[key] !== undefined) {
      el.setAttribute("placeholder", pack[key]);
    } else {
      el.setAttribute("placeholder", i18nDefaultsText[`__ph_${key}`] || "");
    }
  });

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLanguage);
  });

  applyMeta();
  initReachShare();
}

function showMessage(message, isError = false) {
  if (!formMessage) return;
  formMessage.textContent = message;
  formMessage.style.color = isError ? "#ff9aa2" : "";
}

function getLeadScore(leadVolume) {
  const weights = {
    "0-100": 25,
    "100-300": 55,
    "300-700": 80,
    "700+": 95,
  };
  return weights[leadVolume] || 20;
}

if (form && formMessage) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const hpValue = String(formData.get("company_website") || "").trim();
    if (hpValue) {
      showMessage(t("msg.blocked"), true);
      return;
    }

    const leadVolume = String(formData.get("lead_volume") || "").trim();

    const payload = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      niche: String(formData.get("niche") || "").trim(),
      leadVolume,
      leadScore: getLeadScore(leadVolume),
      source: "landing_page",
      submittedAt: new Date().toISOString(),
      language: currentLanguage,
      pageUrl: typeof location !== "undefined" ? location.href.split("#")[0] : "",
      referrer: typeof document !== "undefined" ? document.referrer || "" : "",
    };

    localStorage.setItem("leadpulse_latest_lead", JSON.stringify(payload));

    if (!endpoint) {
      showMessage(t("msg.demo"));
      form.reset();
      return;
    }

    try {
      await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        mode: "no-cors",
        body: JSON.stringify(payload),
      });

      showMessage(t("msg.success"));
      form.reset();
    } catch (error) {
      showMessage(t("msg.error"), true);
      console.error(error);
    }
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang") || "uk"));
});

function initBookCallLinks() {
  const url = (
    window.BOOKING_URL ||
    window.CALENDLY_URL ||
    ""
  ).trim();
  document.querySelectorAll("[data-book-link]").forEach((el) => {
    if (url.startsWith("http")) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    } else if (url.startsWith("mailto:")) {
      el.href = url;
      el.removeAttribute("target");
      el.removeAttribute("rel");
    } else {
      el.href = "#contact";
      el.removeAttribute("target");
      el.removeAttribute("rel");
    }
  });
}

function getPublicSiteUrl() {
  const configured = (window.LEADPULSE_SITE_URL || "").trim();
  if (configured) return configured.replace(/\/?$/, "/");
  const path = window.location.pathname.replace(/index\.html$/i, "");
  return (window.location.origin + (path.endsWith("/") ? path : path + "/")).replace(/\/?$/, "/");
}

function initReachShare() {
  const base = getPublicSiteUrl();
  const encoded = encodeURIComponent(base);
  const li = document.getElementById("share-linkedin");
  const x = document.getElementById("share-x");
  const btn = document.getElementById("btn-copy-site-link");
  const toast = document.getElementById("copy-toast");
  if (li) {
    li.href = "https://www.linkedin.com/sharing/share-offsite/?url=" + encoded;
  }
  if (x) {
    const tweet = encodeURIComponent(t("reach.shareTweet"));
    x.href = "https://twitter.com/intent/tweet?text=" + tweet + "&url=" + encoded;
  }
  if (btn && toast && !btn.dataset.copyBound) {
    btn.dataset.copyBound = "1";
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(base);
        toast.textContent = t("reach.copied");
        setTimeout(() => {
          toast.textContent = "";
        }, 2800);
      } catch {
        toast.textContent = base;
      }
    });
  }
}

applyLanguage(currentLanguage);
initBookCallLinks();
