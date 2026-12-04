/* =========================================================
   ALC MOTO RENT - CONFIGURACIÓN
   >>> Cambia aquí tu número de teléfono / WhatsApp <<<
   phone: prefijo de país + número, SIN "+" y SIN espacios.
          Ejemplo España: "34612345678"
   ========================================================= */
const CONFIG = {
  phone: "34628527035",
  phoneDisplay: "+34 628 52 70 35",
  whatsappMessage: {
    es: "Hola ALC Moto Rent, me gustaría alquilar la Honda CB500X.\nFecha: \nDuración: \nEntrega a domicilio o recogida en Gran Alacant: ",
    en: "Hi ALC Moto Rent, I would like to rent the Honda CB500X.\nDate: \nDuration: \nHome delivery or pick-up in Gran Alacant: "
  },
  interestedIn: { es: "Modalidad:", en: "Option:" },

  /* Redes sociales: pega aquí el enlace completo de cada perfil.
     Si una queda vacía (""), su icono no se muestra. */
  social: {
    tiktok: "",      // ej. "https://www.tiktok.com/@tu_usuario"
    instagram: "",   // ej. "https://www.instagram.com/tu_usuario"
    facebook: ""     // ej. "https://www.facebook.com/tu_pagina"
  }
};

/* =========================================================
   TEXTOS EN INGLÉS
   El español está directamente en index.html.
   La clave (ej. "hero.title") es el atributo data-i18n.
   ========================================================= */
const EN = {
  "nav.bike": "The bike",
  "nav.included": "Included",
  "nav.delivery": "Delivery",
  "nav.how": "How to book",
  "nav.faq": "FAQ",
  "nav.contact": "Contact",

  "hero.eyebrow": "Gran Alacant · Alicante · 7 days a week",
  "hero.title": 'Rent the <span class="neon">Honda CB500X</span> by the hour or by the day',
  "hero.lead": "Full riding gear for two, panniers, top case and mileage included. Book and pay from your phone, and we bring the bike wherever you are or you pick it up in Gran Alacant. Every day of the week.",
  "hero.ctaWa": "Book on WhatsApp",
  "hero.ctaCall": "Call",
  "hero.b1": "Certified gear for 2",
  "hero.b2": "Mileage included",
  "hero.b3": "Delivery or pick-up in Gran Alacant",
  "flow.1": "WhatsApp",
  "flow.2": "Book & pay in the app",
  "flow.3": "Pick-up in Gran Alacant, or home delivery wherever you want",
  "hero.b4": "Open 7/7",
  "hero.b5": "Insurance included",
  "hero.b6": "No deposit",
  "nodep.stamp": "No deposit",
  "nodep.title": "No deposit",
  "nodep.text": "We do not block any amount on your card: rent with no deposit and no worries.",
  "nodep.pill": "No deposit · Insurance included · Gear for 2",
  "plan.nodep": "No deposit",
  "faq.q9": "Do I have to leave a deposit?",
  "faq.a9": "No. At ALC Moto Rent you rent with no deposit: we do not ask for a deposit or block money on your card.",

  "bike.tag": "Available",
  "bike.eyebrow": "The bike",
  "bike.text": "A comfortable, easy-to-ride adventure bike, perfect for the city and for exploring the Costa Blanca as a couple. It comes ready to travel: side panniers and top case fitted, with plenty of room for your things.",
  "bike.s1": "Twin cylinder",
  "bike.s2": "A2 licence",
  "bike.s3": "Fuel tank",
  "bike.s4": "Panniers + top case",
  "bike.s5": "Avg. consumption /100 km",
  "bike.s6": "Approx. range",
  "ticker.label": "Routes from Alicante",
  "ticker.salinas": "Santa Pola salt flats",
  "ticker.baleares": "Balearic Islands",
  "ticker.more": "and much more",
  "bike.cta": "Check availability",

  "inc.eyebrow": "All included",
  "inc.title": "You just have to get on",
  "inc.text": "No hidden extras: the price includes everything you need to ride.",
  "inc.f1.t": "Gear for 2",
  "inc.f1.p": "2 helmets, 2 jackets and 2 pairs of gloves for you and your passenger. All certified and cleaned regularly.",
  "inc.f2.t": "Panniers & top case",
  "inc.f2.p": "Large storage capacity for luggage, shopping or a beach day.",
  "inc.f3.t": "Mileage included",
  "inc.f3.p": "Kilometres are included in the price. No surprises when you return it.",
  "inc.f4.t": "Delivery & pick-up",
  "inc.f4.p": "We bring the bike by van wherever you want and collect it when you are done.",
  "inc.f5.t": "Available 7/7",
  "inc.f5.p": "Every day of the week, weekends and holidays included.",
  "inc.f6.t": "Insurance included",
  "inc.f6.p": "Insurance included in the rental, with several cover options to suit your needs and your budget.",

  "gal.eyebrow": "Gallery",
  "gal.title": "Rent. Explore. Enjoy.",

  "del.eyebrow": "Delivery service",
  "del.title": "We bring it, or you pick it up",
  "del.text": "Hotel, apartment, airport or your home: our vans deliver the bike and the gear, and we pick it up when you finish. Prefer to come to us? Pick the bike up directly in Gran Alacant.",
  "del.pickup": "Pick-up in Gran Alacant",
  "del.spain.t": "Touring Spain? We bring it to you",
  "del.spain.p": "Delivery available anywhere in Spain for your motorbike trip. Tailor-made quote depending on destination and dates.",
  "del.spain.btn": "Get a quote",
  "del.airport": "Airport",

  "prices.eyebrow": "Rental",
  "prices.title": "As long as you like",
  "prices.text": "A few hours, a day or your whole stay. Tell us when and for how long and we will send you the price right away.",
  "plan.ask": "Ask us",
  "plan.equip": "Gear for 2",
  "plan.km": "Mileage included",
  "plan.ins": "Insurance to suit you",
  "plan.btn": "Get a price",
  "plan1.title": "Hourly",
  "plan1.l1": "Ideal for a quick ride",
  "plan2.badge": "Most popular",
  "plan2.title": "Daily",
  "plan2.l1": "A full day on the road",
  "plan3.title": "Multi-day",
  "plan3.l1": "Special multi-day price",
  "plan3.l2": "Perfect for holidays",
  "plan3.l3": "Panniers and top case for touring",

  "how.eyebrow": "How to book",
  "how.title": "Three steps and you ride",
  "how.s1.title": "Message us on WhatsApp",
  "how.s1.text": "Tell us when and for how long you would like to rent the bike. We confirm availability and price within minutes.",
  "how.s2.title": "Book and pay on your phone",
  "how.s2.text": "We send you the link to our app: book, choose your insurance and pay in a few taps, all from your phone.",
  "how.s3.title": "Delivery or pick-up",
  "how.s3.text": "We bring the bike with all the gear wherever you are, or you pick it up in Gran Alacant. Enjoy the Costa Blanca!",

  "routes.eyebrow": "Routes",
  "routes.title": "Ideas for your ride",
  "routes.text": "From Gran Alacant, the sea, the mountains and even the islands are within reach. A few of our favourites, and much more:",
  "routes.short": "Short ride",
  "routes.half": "Half day",
  "routes.full": "Full day",
  "routes.multi": "Several days",
  "routes.r1": "Flamingos, pink salt flats, a lighthouse and beaches minutes from Gran Alacant.",
  "routes.r2": "Coastal road with Mediterranean views, through Villajoyosa.",
  "routes.r3": "Mountain bends up to a village perched on the rock, with its turquoise reservoir.",
  "routes.r4": "Mountain passes, the home of turrón nougat and Alcoy's old town between bridges.",
  "routes.r5": "The Montgó, the castle and the harbour, stopping in Altea and Calpe along the coast.",
  "routes.r6": "Take the bike on the ferry from Dénia and discover Ibiza or Mallorca on two wheels.",

  "faq.eyebrow": "FAQ",
  "faq.title": "Questions?",
  "faq.q1": "Which licence do I need?",
  "faq.a1": "The Honda CB500X requires an A2 or A motorcycle licence. A car licence (B) is not enough.",
  "faq.q2": "Which documents should I bring?",
  "faq.a2": "Your valid motorcycle licence and ID card or passport. We explain all the conditions on WhatsApp before you book.",
  "faq.q3": "What gear is included?",
  "faq.a3": "Gear for 2 people: 2 helmets, 2 jackets and 2 pairs of gloves. All the gear is certified and cleaned regularly. The bike comes with side panniers and a top case.",
  "faq.q4": "Can you deliver the bike?",
  "faq.a4": "Yes. Our vans deliver and collect the bike wherever you want in the Gran Alacant and Alicante area. If you prefer, you can also pick it up directly in Gran Alacant.",
  "faq.q8": "How do I book and pay?",
  "faq.a8": "All from your phone. After chatting on WhatsApp we send you the link to our app, where you complete the booking and payment in a few minutes.",
  "faq.q5": "Is mileage included?",
  "faq.a5": "Yes, mileage is included in the rental price.",
  "faq.q7": "Is insurance included?",
  "faq.a7": "Yes, insurance is included in the rental. We also offer several insurance options so you can choose the cover that best fits your needs and your budget. We explain them on WhatsApp.",
  "faq.q6": "How do I book?",
  "faq.a6": "Message us on WhatsApp and tell us when and for how long you want the bike. We reply fast, 7 days a week.",

  "contact.eyebrow": "Contact",
  "contact.title": "Your Costa Blanca adventure starts here",
  "contact.text": "Message us on WhatsApp and tell us when and for how long you would like to rent the bike. We reply right away and you finish the booking and payment from your phone.",
  "contact.wa": "Message on WhatsApp",
  "contact.call": "Call",
  "contact.phone": "Phone / WhatsApp",
  "contact.hours": "Opening hours",
  "contact.hoursVal": "7 days a week",
  "contact.where": "Area",

  "footer.rights": "All rights reserved.",
  "footer.slogan": "Rent. Explore. Enjoy."
};

const META_EN = {
  title: "ALC Moto Rent | Honda CB500X rental in Gran Alacant and Alicante",
  description: "Rent a Honda CB500X 2022 by the hour or by the day in Gran Alacant and Alicante. Gear for 2, panniers, top case and mileage included. Delivery and pick-up wherever you want, 7 days a week."
};

/* =========================================================
   LÓGICA (no hace falta tocar nada debajo)
   ========================================================= */
(function () {
  const root = document.documentElement;
  root.classList.add("js");

  const i18nEls = document.querySelectorAll("[data-i18n]");
  i18nEls.forEach(function (el) { el.dataset.es = el.innerHTML; });
  const metaDesc = document.querySelector('meta[name="description"]');
  const META_ES = { title: document.title, description: metaDesc ? metaDesc.content : "" };

  function waLink(lang, extra) {
    let msg = CONFIG.whatsappMessage[lang];
    if (extra) msg += "\n" + CONFIG.interestedIn[lang] + " " + extra;
    return "https://wa.me/" + CONFIG.phone + "?text=" + encodeURIComponent(msg);
  }

  function updateLinks(lang) {
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = waLink(lang, a.dataset.wa);
      a.target = "_blank";
      a.rel = "noopener";
    });
    document.querySelectorAll("[data-tel]").forEach(function (a) { a.href = "tel:+" + CONFIG.phone; });
    document.querySelectorAll("[data-phone]").forEach(function (el) { el.textContent = CONFIG.phoneDisplay; });
    document.querySelectorAll("[data-social]").forEach(function (a) {
      const url = (CONFIG.social || {})[a.dataset.social];
      const li = a.parentElement;
      if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; li.hidden = false; }
      else { li.hidden = true; }
    });
    const social = document.querySelector(".social");
    if (social) social.hidden = !social.querySelector("li:not([hidden])");
  }

  function setLang(lang) {
    if (lang !== "en") lang = "es";
    root.lang = lang;
    i18nEls.forEach(function (el) {
      const key = el.dataset.i18n;
      el.innerHTML = (lang === "en" && EN[key] !== undefined) ? EN[key] : el.dataset.es;
    });
    const meta = lang === "en" ? META_EN : META_ES;
    document.title = meta.title;
    if (metaDesc) metaDesc.content = meta.description;
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    updateLinks(lang);
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });

  // Idioma inicial: ?lang=en en la URL > idioma guardado > idioma del navegador
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  const param = new URLSearchParams(location.search).get("lang");
  const browser = (navigator.language || "es").toLowerCase();
  const browserLang = (browser.indexOf("es") === 0 || browser.indexOf("ca") === 0) ? "es" : "en";
  setLang(param || saved || browserLang);

  // Menú móvil
  const header = document.querySelector(".site-header");
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("menu");
  function closeMenu() {
    menu.classList.remove("open");
    header.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
  }
  burger.addEventListener("click", function () {
    const open = menu.classList.toggle("open");
    header.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });

  // Cabecera con fondo al hacer scroll
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Animación de aparición
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // Galería: ver foto en grande
  const lb = document.getElementById("lightbox");
  if (lb) {
    const lbImg = lb.querySelector("img");
    document.querySelectorAll(".gal-item").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        lbImg.src = a.getAttribute("href");
        lbImg.alt = a.querySelector("img").alt;
        lb.hidden = false;
      });
    });
    function closeLb() { lb.hidden = true; lbImg.src = ""; }
    lb.addEventListener("click", function (e) { if (e.target !== lbImg) closeLb(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }

  // Año del pie de página
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
