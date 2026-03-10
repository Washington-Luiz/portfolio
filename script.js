document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      navToggle.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 700) {
          nav.classList.remove("open");
          navToggle.classList.remove("open");
        }
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const headerOffset = 70;
      const elementPosition = targetEl.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset + 4;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    });
  });

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.querySelector(".theme-icon");
  const root = document.documentElement;

  const translations = {
    pt: {
      "nav.home": "Início",
      "nav.about": "Sobre",
      "nav.skills": "Habilidades",
      "nav.projects": "Projetos",
      "nav.contact": "Contato",
      "hero.tag": "Desenvolvedor Web",
      "hero.title": "Construo experiências digitais modernas e eficientes.",
      "hero.subtitle":
        "Especialista em criar interfaces elegantes, responsivas e focadas na experiência do usuário, utilizando as mais recentes tecnologias web.",
      "hero.ctaProjects": "Ver projetos",
      "hero.ctaContact": "Entrar em contato",
      "hero.meta1": "⚡ Front-end moderno",
      "hero.meta2": "⚙ Integração com APIs",
      "hero.meta3": "📱 Design responsivo",
      "about.title": "Sobre mim",
      "about.lead":
        "Desenvolvedor com formação técnica em Desenvolvimento de Software e grande interesse pela área de tecnologia, especialmente no desenvolvimento web. Busco constantemente aprender novas tecnologias e desenvolver projetos que contribuam para minha evolução profissional.",
      "about.p1":
        "Sou formado no curso técnico em Desenvolvimento de Software e tenho grande interesse pela área de tecnologia, especialmente no desenvolvimento web. Gosto de criar sites e aplicações, buscando sempre unir organização, funcionalidade e boa experiência para o usuário. Durante minha formação, tive contato com conceitos de programação, desenvolvimento de sistemas e construção de páginas web.",
      "about.p2":
        "Atualmente continuo estudando e desenvolvendo projetos para aprimorar minhas habilidades e aprender novas tecnologias. Meu objetivo é crescer profissionalmente na área de tecnologia, adquirindo experiência prática e contribuindo com soluções digitais eficientes.",
      "about.shortTitle": "Em poucas linhas",
      "about.li1": "✅ Desenvolvimento front-end moderno (SPA / aplicações responsivas)",
      "about.li2": "✅ Integração com APIs REST e serviços em nuvem",
      "about.li3": "✅ Organização, testes básicos e manutenção de código",
      "about.li4": "✅ Comunicação clara com time e clientes",
      "skills.title": "Habilidades",
      "skills.lead":
        "Tecnologias e ferramentas que uso no dia a dia para construir aplicações de qualidade.",
      "skills.frontend.title": "Front-end",
      "skills.frontend.desc": "Interface, responsividade e experiência do usuário.",
      "skills.backend.title": "Back-end & Dados",
      "skills.backend.desc": "APIs, lógica de negócio e persistência de dados.",
      "skills.tools.title": "Ferramentas & Workflow",
      "skills.tools.desc": "Organização e produtividade no desenvolvimento.",
      "contact.title": "Vamos conversar?",
      "contact.lead":
        "Tem um projeto em mente ou quer apenas trocar uma ideia? Envie uma mensagem e retornarei o mais breve possível.",
      "contact.labelName": "Nome",
      "contact.labelEmail": "E-mail",
      "contact.labelMessage": "Mensagem",
      "contact.placeholderName": "Seu nome",
      "contact.placeholderEmail": "seuemail@exemplo.com",
      "contact.placeholderMessage": "Conte um pouco sobre o que você precisa",
      "contact.button": "Enviar mensagem",
      "contact.note":
        "Este formulário envia seus dados via Formspree para o meu e-mail de contato.",
      "footer.rights":
        "© {{year}} Washington Luiz Domingos. Todos os direitos reservados.",
    },
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.contact": "Contact",
      "hero.tag": "Web Developer",
      "hero.title": "I build modern and efficient digital experiences.",
      "hero.subtitle":
        "Specialized in creating elegant, responsive interfaces focused on user experience, using the latest web technologies.",
      "hero.ctaProjects": "View projects",
      "hero.ctaContact": "Get in touch",
      "hero.meta1": "⚡ Modern front-end",
      "hero.meta2": "⚙ API integrations",
      "hero.meta3": "📱 Responsive design",
      "about.title": "About me",
      "about.lead":
        "Developer with technical training in Software Development and a strong interest in technology, especially web development. I am constantly learning new technologies and building projects to grow professionally.",
      "about.p1":
        "I completed a technical course in Software Development and have a strong interest in technology, especially web development. I enjoy creating websites and applications, always trying to combine organization, functionality and a good user experience. During my training, I worked with programming concepts, systems development and web page creation.",
      "about.p2":
        "I am currently studying and building projects to improve my skills and learn new technologies. My goal is to grow professionally in the tech area, gaining practical experience and contributing with efficient digital solutions.",
      "about.shortTitle": "In a few words",
      "about.li1": "✅ Modern front-end development (SPA / responsive apps)",
      "about.li2": "✅ REST API integration and cloud services",
      "about.li3": "✅ Organization, basic testing and code maintenance",
      "about.li4": "✅ Clear communication with teams and clients",
      "skills.title": "Skills",
      "skills.lead":
        "Technologies and tools I use daily to build quality applications.",
      "skills.frontend.title": "Front-end",
      "skills.frontend.desc": "Interface, responsiveness and user experience.",
      "skills.backend.title": "Back-end & Data",
      "skills.backend.desc": "APIs, business logic and data persistence.",
      "skills.tools.title": "Tools & Workflow",
      "skills.tools.desc": "Organization and productivity in development.",
      "contact.title": "Let’s talk",
      "contact.lead":
        "Have a project in mind or just want to chat? Send me a message and I’ll reply as soon as possible.",
      "contact.labelName": "Name",
      "contact.labelEmail": "Email",
      "contact.labelMessage": "Message",
      "contact.placeholderName": "Your name",
      "contact.placeholderEmail": "your@email.com",
      "contact.placeholderMessage": "Tell me a bit about what you need",
      "contact.button": "Send message",
      "contact.note":
        "This form sends your data via Formspree to my contact email.",
      "footer.rights":
        "© {{year}} Washington Luiz Domingos. All rights reserved.",
    },
    es: {
      "nav.home": "Inicio",
      "nav.about": "Sobre mí",
      "nav.skills": "Habilidades",
      "nav.projects": "Proyectos",
      "nav.contact": "Contacto",
      "hero.tag": "Desarrollador Web",
      "hero.title": "Construyo experiencias digitales modernas y eficientes.",
      "hero.subtitle":
        "Especialista en crear interfaces elegantes, responsivas y centradas en la experiencia del usuario, utilizando las tecnologías web más recientes.",
      "hero.ctaProjects": "Ver proyectos",
      "hero.ctaContact": "Contactar",
      "hero.meta1": "⚡ Front-end moderno",
      "hero.meta2": "⚙ Integración con APIs",
      "hero.meta3": "📱 Diseño responsivo",
      "about.title": "Sobre mí",
      "about.lead":
        "Desarrollador con formación técnica en Desarrollo de Software y gran interés por la tecnología, especialmente en el desarrollo web. Busco aprender constantemente nuevas tecnologías y desarrollar proyectos que contribuyan a mi crecimiento profesional.",
      "about.p1":
        "Soy técnico en Desarrollo de Software y tengo gran interés por el área de tecnología, especialmente en el desarrollo web. Me gusta crear sitios y aplicaciones, siempre buscando unir organización, funcionalidad y una buena experiencia para el usuario. Durante mi formación, trabajé con conceptos de programación, desarrollo de sistemas y construcción de páginas web.",
      "about.p2":
        "Actualmente sigo estudiando y desarrollando proyectos para mejorar mis habilidades y aprender nuevas tecnologías. Mi objetivo es crecer profesionalmente en el área de tecnología, adquiriendo experiencia práctica y contribuyendo con soluciones digitales eficientes.",
      "about.shortTitle": "En pocas líneas",
      "about.li1": "✅ Desarrollo front-end moderno (SPA / aplicaciones responsivas)",
      "about.li2": "✅ Integración con APIs REST y servicios en la nube",
      "about.li3": "✅ Organización, pruebas básicas y mantenimiento de código",
      "about.li4": "✅ Comunicación clara con el equipo y clientes",
      "skills.title": "Habilidades",
      "skills.lead":
        "Tecnologías y herramientas que utilizo en el día a día para construir aplicaciones de calidad.",
      "skills.frontend.title": "Front-end",
      "skills.frontend.desc": "Interfaz, responsividad y experiencia del usuario.",
      "skills.backend.title": "Back-end y Datos",
      "skills.backend.desc": "APIs, lógica de negocio y persistencia de datos.",
      "skills.tools.title": "Herramientas y Flujo de trabajo",
      "skills.tools.desc": "Organización y productividad en el desarrollo.",
      "contact.title": "¿Hablamos?",
      "contact.lead":
        "¿Tienes un proyecto en mente o solo quieres conversar? Envíame un mensaje y te responderé lo antes posible.",
      "contact.labelName": "Nombre",
      "contact.labelEmail": "Correo",
      "contact.labelMessage": "Mensaje",
      "contact.placeholderName": "Tu nombre",
      "contact.placeholderEmail": "tu@correo.com",
      "contact.placeholderMessage":
        "Cuéntame un poco sobre lo que necesitas",
      "contact.button": "Enviar mensaje",
      "contact.note":
        "Este formulario envía tus datos a mi correo de contacto a través de Formspree.",
      "footer.rights":
        "© {{year}} Washington Luiz Domingos. Todos los derechos reservados.",
    },
    fr: {
      "nav.home": "Accueil",
      "nav.about": "À propos",
      "nav.skills": "Compétences",
      "nav.projects": "Projets",
      "nav.contact": "Contact",
      "hero.tag": "Développeur Web",
      "hero.title": "Je crée des expériences numériques modernes et efficaces.",
      "hero.subtitle":
        "Spécialisé dans la création d’interfaces élégantes, responsives et centrées sur l’utilisateur, en utilisant les technologies web les plus récentes.",
      "hero.ctaProjects": "Voir les projets",
      "hero.ctaContact": "Me contacter",
      "hero.meta1": "⚡ Front-end moderne",
      "hero.meta2": "⚙ Intégration avec des APIs",
      "hero.meta3": "📱 Design responsive",
      "about.title": "À propos de moi",
      "about.lead":
        "Développeur avec une formation technique en Développement de Logiciels et un grand intérêt pour la technologie, en particulier le développement web. Je cherche constamment à apprendre de nouvelles technologies et à développer des projets qui contribuent à mon évolution professionnelle.",
      "about.p1":
        "Je suis diplômé d’un cursus technique en Développement de Logiciels et je m’intéresse beaucoup à la technologie, surtout au développement web. J’aime créer des sites et des applications, en cherchant toujours à allier organisation, fonctionnalité et bonne expérience utilisateur. Pendant ma formation, j’ai travaillé avec des concepts de programmation, de développement de systèmes et de création de pages web.",
      "about.p2":
        "Actuellement, je continue d’étudier et de développer des projets pour améliorer mes compétences et apprendre de nouvelles technologies. Mon objectif est de progresser professionnellement dans le domaine de la technologie, en acquérant de l’expérience pratique et en contribuant avec des solutions numériques efficaces.",
      "about.shortTitle": "En quelques mots",
      "about.li1":
        "✅ Développement front-end moderne (SPA / applications responsives)",
      "about.li2":
        "✅ Intégration avec des APIs REST et des services cloud",
      "about.li3":
        "✅ Organisation, tests de base et maintenance de code",
      "about.li4":
        "✅ Communication claire avec l’équipe et les clients",
      "skills.title": "Compétences",
      "skills.lead":
        "Technologies et outils que j’utilise au quotidien pour créer des applications de qualité.",
      "skills.frontend.title": "Front-end",
      "skills.frontend.desc":
        "Interface, responsivité et expérience utilisateur.",
      "skills.backend.title": "Back-end & Données",
      "skills.backend.desc":
        "APIs, logique métier et persistance des données.",
      "skills.tools.title": "Outils & Flux de travail",
      "skills.tools.desc":
        "Organisation et productivité dans le développement.",
      "contact.title": "Discutons",
      "contact.lead":
        "Vous avez un projet en tête ou vous souhaitez simplement échanger ? Envoyez-moi un message et je vous répondrai dès que possible.",
      "contact.labelName": "Nom",
      "contact.labelEmail": "E-mail",
      "contact.labelMessage": "Message",
      "contact.placeholderName": "Votre nom",
      "contact.placeholderEmail": "votre@email.com",
      "contact.placeholderMessage":
        "Parlez-moi un peu de votre besoin",
      "contact.button": "Envoyer le message",
      "contact.note":
        "Ce formulaire envoie vos données à mon e-mail de contact via Formspree.",
      "footer.rights":
        "© {{year}} Washington Luiz Domingos. Tous droits réservés.",
    },
  };

  const langHtmlCodes = {
    pt: "pt-BR",
    en: "en",
    es: "es",
    fr: "fr",
  };

  const applyTheme = (mode) => {
    if (mode === "light") {
      root.classList.add("light");
      if (themeIcon) themeIcon.textContent = "☀";
    } else {
      root.classList.remove("light");
      if (themeIcon) themeIcon.textContent = "☾";
    }
  };

  const stored = window.localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") {
    applyTheme(stored);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    applyTheme("light");
  } else {
    applyTheme("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = root.classList.contains("light");
      const next = isLight ? "dark" : "light";
      applyTheme(next);
      window.localStorage.setItem("theme", next);
    });
  }

  const langToggle = document.getElementById("langToggle");
  const currentLangEl = document.getElementById("currentLang");
  const supportedLangs = ["pt", "en", "es", "fr"];

  const applyLanguage = (lang) => {
    const dict = translations[lang] || translations.pt;
    const year = new Date().getFullYear().toString();

    document.documentElement.setAttribute("lang", langHtmlCodes[lang] || "pt-BR");
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = dict[key];
      if (!value) return;
      if (key === "footer.rights") {
        el.innerHTML = value.replace("{{year}}", `<span id="year">${year}</span>`);
      } else {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = dict[key];
      if (!value) return;
      el.setAttribute("placeholder", value);
    });

    if (currentLangEl) {
      currentLangEl.textContent = lang.toUpperCase();
    }
  };

  const storedLang = window.localStorage.getItem("lang");
  const initialLang = supportedLangs.includes(storedLang) ? storedLang : "pt";
  applyLanguage(initialLang);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-lang") || "pt";
      const index = supportedLangs.indexOf(current);
      const next = supportedLangs[(index + 1) % supportedLangs.length];
      applyLanguage(next);
      window.localStorage.setItem("lang", next);
    });
  }
});

