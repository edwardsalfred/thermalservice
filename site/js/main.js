/* Thermal Service — main.js
   Nav drawer, scroll-reveal with fallbacks, language toggle, form handling. */

(function(){
  'use strict';

  /* ---------- Nav: scrolled state ---------- */
  const nav = document.querySelector('.nav');
  const setScrolled = () => {
    if (window.scrollY > 12) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });

  /* ---------- Nav: mobile drawer ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const closeDrawer = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-locked');
  };
  const openDrawer = () => {
    nav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-locked');
  };
  toggle.addEventListener('click', () => {
    if (nav.classList.contains('open')) closeDrawer();
    else openDrawer();
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', closeDrawer);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) closeDrawer();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 720 && nav.classList.contains('open')) closeDrawer();
  });

  /* ---------- Scroll reveal (layered fallbacks) ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 50px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // 600ms safety: reveal anything within 2x viewport
  setTimeout(() => {
    const vh = window.innerHeight;
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 2) el.classList.add('in');
    });
  }, 600);

  // 3s hard fallback: force every reveal visible
  setTimeout(() => {
    revealEls.forEach(el => el.classList.add('in'));
  }, 3000);

  /* ---------- Language toggle (EN / ES) ---------- */
  const i18n = {
    en: {
      'nav.services': 'Services',
      'nav.about': 'About',
      'nav.reviews': 'Reviews',
      'nav.area': 'Service Area',
      'nav.contact': 'Contact',
      'nav.call': 'Call (281) 991-0577',

      'hero.eyebrow': '25 years on Preston Ave',
      'hero.h1.line1': 'Pasadena’s HVAC company',
      'hero.h1.line2': 'for',
      'hero.h1.line3': 'twenty-five years.',
      'hero.sub': 'Same shop on Preston Ave. Same owner answering the phone. Honest pricing and fast service for Pasadena, Deer Park, La Porte, and the southeast Houston corridor.',
      'hero.cta1': 'Call Ismael',
      'hero.cta2': 'Request a Visit',
      'hero.meta.label1': 'Visit the shop',
      'hero.meta.value1': '2707 Preston Ave, Pasadena, TX',
      'hero.meta.label2': 'Hours',
      'hero.meta.value2': 'Mon–Fri 8:00–5:30',
      'hero.meta.label3': 'Texas license',
      'hero.meta.value3': 'TACLB19191E',

      'trust.1.top': '25 yrs',
      'trust.1.bot': 'On Preston Ave',
      'trust.2.top': '5.0 ★',
      'trust.2.bot': '24 Google reviews',
      'trust.3.top': '100%',
      'trust.3.bot': 'Five-star rating',
      'trust.4.top': 'TACLB19191E',
      'trust.4.bot': 'Texas HVAC license',

      'services.eyebrow': 'What we do',
      'services.h2': 'Pure HVAC, end to end.',
      'services.copy': 'Repair, installation, and seasonal maintenance for homes and light commercial spaces. No franchise upsells. No commissioned technicians. One owner, one shop, one phone number.',
      'svc.1.title': 'Emergency AC Repair',
      'svc.1.copy': 'Same-day response for Pasadena, Deer Park, and La Porte. When the AC quits on a Friday afternoon, we answer the phone.',
      'svc.1.link': 'Request emergency service',
      'svc.2.title': 'AC Installation',
      'svc.2.copy': 'New systems sized for Gulf Coast humidity, not generic spec sheets. We measure the home and explain the trade-offs honestly.',
      'svc.2.link': 'Get a system quote',
      'svc.3.title': 'Heating Repair & Install',
      'svc.3.copy': 'Heat pumps, gas furnaces, ductless mini-splits. Built to handle the three coldest nights of the year and run quiet the rest of it.',
      'svc.3.link': 'Schedule heating service',
      'svc.4.title': 'Annual Tune-Ups',
      'svc.4.copy': 'Spring AC and fall heating maintenance. A 14-point check that catches the failures before they become a 1AM phone call.',
      'svc.4.link': 'Book a tune-up',
      'svc.5.title': 'Indoor Air Quality',
      'svc.5.copy': 'Filtration, humidity control, and duct sealing. Pasadena air carries refinery particulate; your HVAC should not amplify it.',
      'svc.5.link': 'Improve air quality',
      'svc.6.title': 'Light Commercial',
      'svc.6.copy': 'Small offices, retail spaces, and light industrial. Service contracts available for properties that cannot afford a down day.',
      'svc.6.link': 'Discuss a contract',

      'about.eyebrow': 'Meet the owner',
      'about.h2': 'Ismael Vilchis has been answering Pasadena’s HVAC calls since 2000.',
      'about.body1': 'Thermal Service started on Preston Ave at the turn of the century and has not moved since. The shop is small on purpose. The truck is the same color it has always been. The phone goes to Ismael, not a call center.',
      'about.body2': 'What customers say about the business is what the business actually is: honest opinion, fair pricing, and a 5.0-star record built one Gulf Coast summer at a time.',
      'about.sig1.label': 'Owner-operator',
      'about.sig1.value': 'Ismael Vilchis',
      'about.sig2.label': 'Texas license',
      'about.sig2.value': 'TACLB19191E',
      'about.sig3.label': 'Trusted since',
      'about.sig3.value': '2000',
      'about.portrait.caption': 'Ismael Vilchis · Owner',
      'about.portrait.placeholder': 'Owner portrait',
      'about.portrait.note': 'Replace with Ismael portrait · 4:5',

      'reviews.eyebrow': 'What customers say',
      'reviews.h2': 'A perfect rating, written by people who have been customers for decades.',
      'reviews.copy': '5.0★ across 24 Google reviews, 100% five-star. The quotes below are verbatim. The years are how long they have been calling Thermal Service by name.',

      'r.1.quote': 'The only person I can count on to give me an honest opinion on my HVAC needs.',
      'r.1.name': 'Rene Guajardo',
      'r.1.since': 'Customer since 2001',
      'r.2.quote': 'Thermal Service is my go-to place. I have been a loyal customer for years. Professionalism and honesty.',
      'r.2.name': 'Oscar Camara',
      'r.2.since': 'Customer since 2011',
      'r.3.quote': 'Ismael and the team did a great job on my emergency HVAC fix. Timely, fair, and transparent pricing.',
      'r.3.name': 'William Vassar',
      'r.3.since': 'Verified Google review',
      'r.4.quote': 'Thermal Service saved us. Our AC went out and they were able to come over immediately.',
      'r.4.name': 'Nikki Suarez',
      'r.4.since': 'Verified Google review',
      'r.5.quote': 'Honest, reliable and knowledgeable.',
      'r.5.name': 'Michael Kane',
      'r.5.since': 'Customer since 2010',
      'r.6.quote': 'Ismael was very prompt, professional, and assisted my father in the placement of a new HVAC system.',
      'r.6.name': 'Kasandra Hernandez',
      'r.6.since': 'Verified Google review',

      'offer.eyebrow': 'Limited seasonal offer',
      'offer.h2': '$79 Spring AC Tune-Up.',
      'offer.copy': 'A 14-point pre-summer inspection. The kind of preventive visit that saves you from a midnight outage in July.',
      'offer.li.1': 'Refrigerant level check',
      'offer.li.2': 'Coil clean (indoor + outdoor)',
      'offer.li.3': 'Capacitor test',
      'offer.li.4': 'Compressor amp-draw',
      'offer.li.5': 'Filter swap',
      'offer.li.6': 'Honest report at the door',
      'offer.expires': 'Expires August 31, 2026',
      'offer.cta': 'Book this tune-up',

      'equipment.label': 'We install and service',

      'area.eyebrow': 'Service area',
      'area.h2': 'Pasadena and the southeast Houston corridor.',
      'area.body': 'Centrally based at 2707 Preston Ave. Most calls within a 15-mile radius receive same-day or next-day service. Routes are dispatched directly by Ismael.',
      'area.cities1': 'Pasadena · Deer Park · La Porte · South Houston · Galena Park',
      'area.cities2': 'Channelview · Webster · Friendswood · Clear Lake · Seabrook',
      'area.map.label': 'Thermal Service',
      'area.map.addr': '2707 Preston Ave',

      'contact.eyebrow': 'Get in touch',
      'contact.h2': 'Two ways to reach us.',
      'contact.lede': 'Call the shop and you will likely speak with Ismael. Send the form and you will get a response the next business morning, at the latest.',
      'contact.phone.label': 'Phone',
      'contact.phone.small': 'Mon–Fri 8 to 5:30. Emergency? Call anyway.',
      'contact.addr.label': 'Address',
      'contact.addr.small': 'Visits by appointment. Most service is on-site at your property.',
      'contact.hours.label': 'Hours',
      'contact.hours.value': 'Mon–Fri 8:00 AM – 5:30 PM',
      'contact.hours.small': 'Closed Saturday and Sunday. Emergency callouts answered after hours.',
      'contact.es.title': 'Se habla español.',
      'contact.es.body': 'Ismael atiende personalmente. Llame y pregunte por él: (281) 991-0577.',

      'form.title': 'Request a visit',
      'form.name': 'Your name',
      'form.phone': 'Phone',
      'form.zip': 'ZIP code',
      'form.service': 'Service needed',
      'form.service.opt1': 'Choose a service',
      'form.service.opt2': 'Emergency AC repair',
      'form.service.opt3': 'AC installation or replacement',
      'form.service.opt4': 'Heating repair or install',
      'form.service.opt5': 'Annual tune-up',
      'form.service.opt6': 'Indoor air quality',
      'form.service.opt7': 'Light commercial',
      'form.service.opt8': 'Something else',
      'form.notes': 'Briefly describe the issue',
      'form.notes.ph': 'AC running but not cooling. Started last night. Two-story home, ~2,400 sq ft.',
      'form.submit': 'Send request',
      'form.fine': 'We respond by the next business morning. No marketing emails, ever.',
      'form.success': 'Thank you. Your request is in. Ismael or a team member will reach out shortly.',

      'foot.tagline': 'Family-run HVAC service in Pasadena, TX. Repair, installation, and tune-ups since 2000.',
      'foot.col1': 'Services',
      'foot.col2': 'Company',
      'foot.col3': 'Visit',
      'foot.copy': '© 2026 Thermal Service. All rights reserved.'
    },
    es: {
      'nav.services': 'Servicios',
      'nav.about': 'Nosotros',
      'nav.reviews': 'Reseñas',
      'nav.area': 'Área de servicio',
      'nav.contact': 'Contacto',
      'nav.call': 'Llame (281) 991-0577',

      'hero.eyebrow': '25 años en Preston Ave',
      'hero.h1.line1': 'La empresa de aire acondicionado',
      'hero.h1.line2': 'de Pasadena por',
      'hero.h1.line3': 'veinticinco años.',
      'hero.sub': 'El mismo taller en Preston Ave. El mismo dueño que contesta el teléfono. Precios honestos y servicio rápido para Pasadena, Deer Park, La Porte y el corredor sureste de Houston.',
      'hero.cta1': 'Llame a Ismael',
      'hero.cta2': 'Solicitar visita',
      'hero.meta.label1': 'Visite el taller',
      'hero.meta.value1': '2707 Preston Ave, Pasadena, TX',
      'hero.meta.label2': 'Horario',
      'hero.meta.value2': 'Lun–Vie 8:00–5:30',
      'hero.meta.label3': 'Licencia de Texas',
      'hero.meta.value3': 'TACLB19191E',

      'trust.1.top': '25 años',
      'trust.1.bot': 'En Preston Ave',
      'trust.2.top': '5.0 ★',
      'trust.2.bot': '24 reseñas Google',
      'trust.3.top': '100%',
      'trust.3.bot': 'Cinco estrellas',
      'trust.4.top': 'TACLB19191E',
      'trust.4.bot': 'Licencia HVAC Texas',

      'services.eyebrow': 'Qué hacemos',
      'services.h2': 'HVAC puro, de principio a fin.',
      'services.copy': 'Reparación, instalación y mantenimiento de temporada para hogares y comercios pequeños. Sin ventas adicionales de franquicia. Sin técnicos por comisión. Un dueño, un taller, un solo número.',
      'svc.1.title': 'Reparación de emergencia',
      'svc.1.copy': 'Respuesta el mismo día para Pasadena, Deer Park y La Porte. Cuando el aire deja de funcionar un viernes a la tarde, contestamos el teléfono.',
      'svc.1.link': 'Solicitar emergencia',
      'svc.2.title': 'Instalación de aire',
      'svc.2.copy': 'Sistemas nuevos calculados para la humedad del Golfo, no por hoja técnica genérica. Medimos la casa y le explicamos las opciones con honestidad.',
      'svc.2.link': 'Cotizar un sistema',
      'svc.3.title': 'Calefacción',
      'svc.3.copy': 'Bombas de calor, calefactores a gas, mini-splits sin ductos. Construido para las tres noches más frías del año y silencioso el resto del año.',
      'svc.3.link': 'Agendar calefacción',
      'svc.4.title': 'Mantenimiento anual',
      'svc.4.copy': 'Servicio de primavera para el aire y de otoño para la calefacción. Una revisión de 14 puntos que detecta las fallas antes de la llamada a la 1 AM.',
      'svc.4.link': 'Reservar mantenimiento',
      'svc.5.title': 'Calidad del aire',
      'svc.5.copy': 'Filtración, control de humedad y sellado de ductos. El aire de Pasadena trae partículas de refinería; su HVAC no debería amplificarlas.',
      'svc.5.link': 'Mejorar el aire',
      'svc.6.title': 'Comercial liviano',
      'svc.6.copy': 'Oficinas pequeñas, locales y comercios livianos. Contratos de servicio disponibles para propiedades que no pueden permitirse un día sin clima.',
      'svc.6.link': 'Conversar un contrato',

      'about.eyebrow': 'Conozca al dueño',
      'about.h2': 'Ismael Vilchis contesta las llamadas de HVAC en Pasadena desde el año 2000.',
      'about.body1': 'Thermal Service comenzó en Preston Ave a la vuelta del siglo y no se ha mudado desde entonces. El taller es pequeño a propósito. La camioneta es del mismo color de siempre. El teléfono va directo a Ismael, no a un call center.',
      'about.body2': 'Lo que dicen los clientes del negocio es lo que el negocio realmente es: opinión honesta, precio justo, y un historial de 5.0 estrellas construido un verano del Golfo a la vez.',
      'about.sig1.label': 'Dueño-operador',
      'about.sig1.value': 'Ismael Vilchis',
      'about.sig2.label': 'Licencia Texas',
      'about.sig2.value': 'TACLB19191E',
      'about.sig3.label': 'Confianza desde',
      'about.sig3.value': '2000',
      'about.portrait.caption': 'Ismael Vilchis · Dueño',
      'about.portrait.placeholder': 'Retrato del dueño',
      'about.portrait.note': 'Reemplazar con retrato de Ismael · 4:5',

      'reviews.eyebrow': 'Lo que dicen los clientes',
      'reviews.h2': 'Una calificación perfecta, escrita por personas que son clientes desde hace décadas.',
      'reviews.copy': '5.0★ sobre 24 reseñas Google, 100% de cinco estrellas. Las citas a continuación son textuales. Los años son cuánto tiempo llevan llamando a Thermal Service por su nombre.',

      'r.1.quote': 'La única persona en la que puedo confiar para una opinión honesta sobre mis necesidades de HVAC.',
      'r.1.name': 'Rene Guajardo',
      'r.1.since': 'Cliente desde 2001',
      'r.2.quote': 'Thermal Service es mi lugar de confianza. He sido un cliente leal por años. Profesionalismo y honestidad.',
      'r.2.name': 'Oscar Camara',
      'r.2.since': 'Cliente desde 2011',
      'r.3.quote': 'Ismael y el equipo hicieron un gran trabajo en mi reparación de emergencia. Puntuales, justos y con precios transparentes.',
      'r.3.name': 'William Vassar',
      'r.3.since': 'Reseña verificada Google',
      'r.4.quote': 'Thermal Service nos salvó. Nuestro aire dejó de funcionar y pudieron venir de inmediato.',
      'r.4.name': 'Nikki Suarez',
      'r.4.since': 'Reseña verificada Google',
      'r.5.quote': 'Honestos, confiables y con conocimiento.',
      'r.5.name': 'Michael Kane',
      'r.5.since': 'Cliente desde 2010',
      'r.6.quote': 'Ismael fue muy puntual, profesional, y ayudó a mi padre con la instalación de un nuevo sistema HVAC.',
      'r.6.name': 'Kasandra Hernandez',
      'r.6.since': 'Reseña verificada Google',

      'offer.eyebrow': 'Oferta limitada de temporada',
      'offer.h2': 'Mantenimiento de aire por $79.',
      'offer.copy': 'Una inspección previa al verano de 14 puntos. El tipo de visita preventiva que evita una falla de medianoche en julio.',
      'offer.li.1': 'Revisión de refrigerante',
      'offer.li.2': 'Limpieza de serpentines',
      'offer.li.3': 'Prueba de capacitor',
      'offer.li.4': 'Amperaje del compresor',
      'offer.li.5': 'Cambio de filtro',
      'offer.li.6': 'Reporte honesto en su puerta',
      'offer.expires': 'Vence el 31 de agosto de 2026',
      'offer.cta': 'Reservar este servicio',

      'equipment.label': 'Instalamos y servimos',

      'area.eyebrow': 'Área de servicio',
      'area.h2': 'Pasadena y el corredor sureste de Houston.',
      'area.body': 'Basados centralmente en 2707 Preston Ave. La mayoría de las llamadas dentro de 15 millas reciben servicio el mismo día o al siguiente. Las rutas las despacha Ismael directamente.',
      'area.cities1': 'Pasadena · Deer Park · La Porte · South Houston · Galena Park',
      'area.cities2': 'Channelview · Webster · Friendswood · Clear Lake · Seabrook',
      'area.map.label': 'Thermal Service',
      'area.map.addr': '2707 Preston Ave',

      'contact.eyebrow': 'Contáctenos',
      'contact.h2': 'Dos maneras de llegar a nosotros.',
      'contact.lede': 'Llame al taller y probablemente le contestará Ismael. Envíe el formulario y recibirá respuesta a la mañana siguiente como máximo.',
      'contact.phone.label': 'Teléfono',
      'contact.phone.small': 'Lun a Vie 8 a 5:30. ¿Emergencia? Llame igualmente.',
      'contact.addr.label': 'Dirección',
      'contact.addr.small': 'Visitas con cita previa. La mayoría del servicio se realiza en su propiedad.',
      'contact.hours.label': 'Horario',
      'contact.hours.value': 'Lun–Vie 8:00 AM – 5:30 PM',
      'contact.hours.small': 'Cerrado sábados y domingos. Llamadas de emergencia atendidas fuera de horario.',
      'contact.es.title': 'Se habla español.',
      'contact.es.body': 'Ismael atiende personalmente. Llame y pregunte por él: (281) 991-0577.',

      'form.title': 'Solicitar visita',
      'form.name': 'Su nombre',
      'form.phone': 'Teléfono',
      'form.zip': 'Código postal',
      'form.service': 'Servicio que necesita',
      'form.service.opt1': 'Elija un servicio',
      'form.service.opt2': 'Reparación de emergencia',
      'form.service.opt3': 'Instalación o reemplazo de aire',
      'form.service.opt4': 'Reparación o instalación de calefacción',
      'form.service.opt5': 'Mantenimiento anual',
      'form.service.opt6': 'Calidad del aire',
      'form.service.opt7': 'Comercial liviano',
      'form.service.opt8': 'Otro',
      'form.notes': 'Describa brevemente el problema',
      'form.notes.ph': 'El aire prende pero no enfría. Empezó anoche. Casa de dos plantas, aprox. 2,400 pies cuadrados.',
      'form.submit': 'Enviar solicitud',
      'form.fine': 'Respondemos a la mañana siguiente. Nunca correos de marketing.',
      'form.success': 'Gracias. Su solicitud llegó. Ismael o un miembro del equipo se comunicará pronto.',

      'foot.tagline': 'Servicio HVAC familiar en Pasadena, TX. Reparación, instalación y mantenimiento desde el año 2000.',
      'foot.col1': 'Servicios',
      'foot.col2': 'Empresa',
      'foot.col3': 'Visita',
      'foot.copy': '© 2026 Thermal Service. Todos los derechos reservados.'
    }
  };

  let currentLang = localStorage.getItem('ts-lang') || 'en';

  const applyLang = (lang) => {
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);
    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });
    document.querySelectorAll('.lang button').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    localStorage.setItem('ts-lang', lang);
  };

  document.querySelectorAll('.lang button').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  applyLang(currentLang);

  /* ---------- Form handling ---------- */
  const form = document.querySelector('#request-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const submitBtn = form.querySelector('.submit');
      const original = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = '…';
      // Placeholder behavior: in production this posts to Formspree or similar.
      setTimeout(() => {
        const msg = document.createElement('div');
        msg.style.cssText = 'padding:14px 16px; border-radius:10px; background:rgba(212,134,43,0.12); border:1px solid rgba(212,134,43,0.35); color:var(--copper); font-size:14px; margin-top:6px';
        msg.textContent = i18n[currentLang]['form.success'];
        form.parentNode.insertBefore(msg, form);
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = original;
      }, 600);
    });
  }

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.querySelector('#current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
