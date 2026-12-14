const translations = {
  fr: {
    meta: {
      title: "CV Grégoire Baumann — Ingénieur Développeur Fullstack & IA",
      description:
        "CV de Grégoire Baumann, Ingénieur Développeur Fullstack et IA diplômé de Polytech Nancy (Next.js, React, TypeScript, Python, PostgreSQL, STM32)."
    },
    ui: {
      navLabel: "CV en ligne",
      about: "À propos & Démo",
      experience: "Expérience",
      skills: "Compétences & Langues",
      education: "Formation",
      hobbies: "Passe-temps",
      onePageBtn: "Version 1 page / PDF",
      backToInteractive: "CV interactif",
      printBtn: "Imprimer / PDF",
      demoLiveCta: "Ouvrir la démo live",
      demoSectionTitle: "Projet démo CesiumJS",
      layoutClassic: "Classique (sans photo)",
      layoutPhoto: "2 colonnes (avec photo)"
    },
    header: {
      name: "Grégoire Baumann",
      title: "Ingénieur Développeur Fullstack et IA",
      degreeShort: "Ingénieur STI · Polytech Nancy (IA2R / SIR)"
    },
    contact: {
      location: "Saint-Maur-des-Fossés (94), France",
      phone: "(+33) 06 14 47 66 27",
      email: "gregoirebaumann94@gmail.com",
      linkedinLabel: "LinkedIn — Grégoire Baumann",
      githubLabel: "GitHub — Gwagwa94",
      portfolioLabel: "Portfolio — gregoirebaumann.fr",
      drivingLicense: "Permis B"
    },
    about: {
      title: "À propos",
      text: "Ingénieur Développeur Fullstack et IA diplômé de Polytech Nancy (spécialité IA2R, parcours SIR). Je conçois et refonds des applications web et mobiles fiables (Next.js, React, React Native, TypeScript), des pipelines ETL et migrations vers PostgreSQL, des backends Python et Java/Spring Boot, des agents IA ainsi que des systèmes embarqués STM32 en C/C++."
    },
    flightDemo: {
      badge: "Projet démo · CesiumJS",
      title: "flight.gregoirebaumann.fr",
      url: "https://flight.gregoirebaumann.fr",
      description:
        "Projet démo interactif réalisé avec CesiumJS (TypeScript / React) : visualisation 3D géospatiale et suivi de trajectoires de vols directement dans le navigateur.",
      tags: ["CesiumJS", "TypeScript", "React / Next.js", "3D Géospatial"]
    },
    experience: {
      title: "Expérience",
      items: [
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Ingénieur Fullstack / Data",
          period: "Nov. 2025 – Déc. 2026",
          description: [
            "Refactorisation de l'application pour améliorer les performances, la scalabilité et la maintenabilité (TypeScript, React, React Native).",
            "Migration de CouchDB vers Postgres (ETL, SQL, Prisma).",
            "Développement de nouvelles fonctionnalités pour enrichir l'expérience utilisateur."
          ]
        },
        {
          company: "Indigo, Deauville",
          role: "Agent d'exploitation (saisonnier)",
          period: "Juil. 2026 – Sept. 2026",
          description: [
            "Gestion du parc de stationnement et service aux clients du site.",
            "Accueil, intervention technique de premier niveau et assistance opérationnelle de terrain."
          ]
        },
        {
          company: "MUYU Café",
          role: "Projet personnel / E-commerce",
          period: "2026",
          url: "https://muyu.cafe",
          description: [
            "Conception et développement d'une plateforme e-commerce par abonnement pour le café de spécialité."
          ]
        },
        {
          company: "NRG Consulting, Madrid",
          role: "Ingénieur Logiciel (stage)",
          period: "Mars 2025 – Sept. 2025",
          description: [
            "Développement d'un logiciel de stockage et traitement d'indicateurs de trading (Python).",
            "Conception d'un outil pour l'acquisition de données, la modélisation et l'optimisation (Python)."
          ]
        },
        {
          company: "RATP, Fontenay-sous-Bois",
          role: "Développeur Fullstack (stage)",
          period: "Avr. 2024 – Août 2024",
          description: [
            "Développement d'une application web interne exploitant des algorithmes d'optimisation Python (React, Flask).",
            "Création d'une interface graphique interactive pour manipuler les données d'entrée/sortie (React)."
          ]
        },
        {
          company: "Robotech Nancy, Vandœuvre-lès-Nancy",
          role: "Pôle informatique (projet scolaire)",
          period: "2023",
          description: [
            "Application des principes de la POO sur microcontrôleurs STM32 (C++)."
          ]
        },
        {
          company: "Polytech Services Nancy, Vandœuvre-lès-Nancy",
          role: "Responsable SI (Junior-Entreprise)",
          period: "Sept. 2022 – Juin 2023",
          description: [
            "Gestion et maintien des services numériques de la Junior-Entreprise.",
            "Amélioration des outils numériques (Google Cloud Platform)."
          ]
        },
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Développeur Frontend (stage)",
          period: "Juin 2021 – Août 2021",
          description: [
            "Développement d'applications web et mobile de soutien scolaire (React, React Native)."
          ]
        }
      ]
    },
    skills: {
      title: "Compétences",
      languagesTitle: "Langues",
      toeicSubtext: "sur 990",
      coreStack: [
        "Next.js",
        "React",
        "React Native",
        "JS / TS",
        "Python",
        "Flask",
        "Java",
        "Spring Boot",
        "SQL (PostgreSQL, Prisma)",
        "C / C++",
        "API REST",
        "Agents IA",
        "CesiumJS"
      ],
      groups: [
        {
          title: "Web, Mobile & 3D",
          items: [
            "Next.js",
            "React",
            "React Native",
            "TypeScript / JavaScript",
            "CesiumJS"
          ]
        },
        {
          title: "Backend, Data & IA",
          items: [
            "Python (Flask)",
            "Java / Spring Boot",
            "SQL (PostgreSQL, Prisma, ETL)",
            "API REST",
            "Agents IA"
          ]
        },
        {
          title: "Embarqué, Outils & Méthodes",
          items: [
            "C / C++ (POO)",
            "STM32",
            "Bus CAN",
            "Git",
            "Docker",
            "Google Cloud Platform (GCP)",
            "SOLID / KISS / DRY"
          ]
        }
      ],
      languages: [
        { name: "Français", level: "Langue maternelle" },
        {
          name: "Anglais",
          level: "Courant professionnel · TOEIC 900 (B2/C1)",
          toeic: 900
        },
        { name: "Espagnol", level: "Pratique professionnelle" }
      ]
    },
    education: {
      title: "Formation",
      items: [
        {
          school: "Polytech Nancy, Vandœuvre-lès-Nancy",
          degree: "Ingénieur STI (Systèmes et technologies de l'information)",
          period: "Sept. 2022 – Sept. 2025",
          details: [
            "Spécialité IA2R (Informatique, Automatique, Robotique & Réseaux)",
            "Parcours SIR (Systèmes d'Information et Réseaux)"
          ]
        }
      ]
    },
    hobbies: {
      title: "Passe-temps",
      items: [
        "J'aime la musique et les sports (escrime, karaté, voile).",
        "Je joue aux échecs, jeux vidéo, et me passionne pour les technologies, la biologie et le développement personnel.",
        "Bénévole annuel pour un marché de Noël.",
        "Membre de l'association Espaces Verts de Polytech Nancy.",
        "Voyage en autonomie d'un mois et demi au Pérou (Lima, Arequipa, Cusco, trek du Salkantay, Puno, Bolivie)."
      ]
    }
  },
  en: {
    meta: {
      title: "Resume Grégoire Baumann — Full-Stack & AI Software Engineer",
      description:
        "Resume of Grégoire Baumann, Full-Stack & AI Software Engineer (Polytech Nancy). Next.js, React, TypeScript, Python, PostgreSQL, STM32."
    },
    ui: {
      navLabel: "Online CV",
      about: "About & Demo",
      experience: "Experience",
      skills: "Skills & Languages",
      education: "Education",
      hobbies: "Interests",
      onePageBtn: "1-Page / PDF View",
      backToInteractive: "Interactive CV",
      printBtn: "Print / PDF",
      demoLiveCta: "Open live demo",
      demoSectionTitle: "CesiumJS Demo Project",
      layoutClassic: "Classic (no photo)",
      layoutPhoto: "2-column (with photo)"
    },
    header: {
      name: "Grégoire Baumann",
      title: "Full-Stack & AI Software Engineer",
      degreeShort: "M.Eng. Computer Science · Polytech Nancy (IA2R / SIR)"
    },
    contact: {
      location: "Saint-Maur-des-Fossés (Paris area), France",
      phone: "(+33) 06 14 47 66 27",
      email: "gregoirebaumann94@gmail.com",
      linkedinLabel: "LinkedIn — Grégoire Baumann",
      githubLabel: "GitHub — Gwagwa94",
      portfolioLabel: "Portfolio — gregoirebaumann.fr",
      drivingLicense: "Driver's license (B)"
    },
    about: {
      title: "About",
      text: "Full-Stack & AI Software Engineer graduated from Polytech Nancy (IA2R major, SIR track). I design and refactor reliable web and mobile applications (Next.js, React, React Native, TypeScript), automated ETL pipelines and PostgreSQL migrations, Python and Java/Spring Boot backends, AI agents, and C/C++ STM32 embedded systems."
    },
    flightDemo: {
      badge: "Demo project · CesiumJS",
      title: "flight.gregoirebaumann.fr",
      url: "https://flight.gregoirebaumann.fr",
      description:
        "Interactive demo project built with CesiumJS (TypeScript / React): 3D geospatial visualization and real-time flight trajectory tracking directly in the browser.",
      tags: ["CesiumJS", "TypeScript", "React / Next.js", "3D Geospatial"]
    },
    experience: {
      title: "Experience",
      items: [
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Full-Stack / Data Engineer",
          period: "Nov. 2025 – Dec. 2026",
          description: [
            "Refactored the application to improve performance, scalability, and maintainability (TypeScript, React, React Native).",
            "Migrated the database from CouchDB to Postgres (ETL, SQL, Prisma).",
            "Built new product features to enrich the user experience."
          ]
        },
        {
          company: "Indigo, Deauville",
          role: "Operations Agent (Seasonal)",
          period: "July 2026 – Sept. 2026",
          description: [
            "Managed parking facilities and on-site customer service.",
            "Visitor reception, first-level technical interventions, and operational field assistance."
          ]
        },
        {
          company: "MUYU Café",
          role: "Personal Project / E-commerce",
          period: "2026",
          url: "https://muyu.cafe",
          description: [
            "Designed and built a subscription-based e-commerce platform for specialty coffee."
          ]
        },
        {
          company: "NRG Consulting, Madrid",
          role: "Software Engineer (Internship)",
          period: "Mar. 2025 – Sept. 2025",
          description: [
            "Developed software for storing and processing energy trading indicators (Python).",
            "Designed a tool for data acquisition, mathematical modeling, and optimization (Python)."
          ]
        },
        {
          company: "RATP, Fontenay-sous-Bois",
          role: "Full-Stack Developer (Internship)",
          period: "Apr. 2024 – Aug. 2024",
          description: [
            "Developed an internal web application leveraging Python optimization algorithms (React, Flask).",
            "Built an interactive graphical interface to manipulate input/output data directly (React)."
          ]
        },
        {
          company: "Robotech Nancy, Vandœuvre-lès-Nancy",
          role: "IT Division (Academic Project)",
          period: "2023",
          description: [
            "Applied Object-Oriented Programming principles on STM32 microcontrollers (C++)."
          ]
        },
        {
          company: "Polytech Services Nancy, Vandœuvre-lès-Nancy",
          role: "Head of IT Systems (Junior Enterprise)",
          period: "Sept. 2022 – June 2023",
          description: [
            "Managed and maintained digital services for the Junior Enterprise.",
            "Improved internal digital tooling (Google Cloud Platform)."
          ]
        },
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Frontend Developer (Internship)",
          period: "June 2021 – Aug. 2021",
          description: [
            "Developed web and mobile tutoring applications (React, React Native)."
          ]
        }
      ]
    },
    skills: {
      title: "Skills",
      languagesTitle: "Languages",
      toeicSubtext: "out of 990",
      coreStack: [
        "Next.js",
        "React",
        "React Native",
        "JS / TS",
        "Python",
        "Flask",
        "Java",
        "Spring Boot",
        "SQL (PostgreSQL, Prisma)",
        "C / C++",
        "REST APIs",
        "AI Agents",
        "CesiumJS"
      ],
      groups: [
        {
          title: "Web, Mobile & 3D",
          items: [
            "Next.js",
            "React",
            "React Native",
            "TypeScript / JavaScript",
            "CesiumJS"
          ]
        },
        {
          title: "Backend, Data & AI",
          items: [
            "Python (Flask)",
            "Java / Spring Boot",
            "SQL (PostgreSQL, Prisma, ETL)",
            "REST APIs",
            "AI Agents"
          ]
        },
        {
          title: "Embedded, Tools & Methods",
          items: [
            "C / C++ (OOP)",
            "STM32",
            "CAN Bus",
            "Git",
            "Docker",
            "Google Cloud Platform (GCP)",
            "SOLID / KISS / DRY"
          ]
        }
      ],
      languages: [
        { name: "French", level: "Native" },
        {
          name: "English",
          level: "Professional fluency · TOEIC 900 (B2/C1)",
          toeic: 900
        },
        { name: "Spanish", level: "Professional proficiency" }
      ]
    },
    education: {
      title: "Education",
      items: [
        {
          school: "Polytech Nancy, Vandœuvre-lès-Nancy",
          degree:
            "Engineering Degree in Information Systems & Technology (STI)",
          period: "Sept. 2022 – Sept. 2025",
          details: [
            "Specialization IA2R (Computer Science, Automation, Robotics & Networks)",
            "SIR Track (Information Systems & Networks)"
          ]
        }
      ]
    },
    hobbies: {
      title: "Interests",
      items: [
        "Passionate about music and sports (fencing, karate, sailing).",
        "I play chess and video games, with strong interests in technology, biology, and personal development.",
        "Annual volunteer for a Christmas market.",
        "Member of the Espaces Verts association at Polytech Nancy.",
        "1.5-month solo backpacking trip across Peru and Bolivia (Lima, Arequipa, Cusco, Salkantay trek, Puno, Bolivia)."
      ]
    }
  },
  es: {
    meta: {
      title: "CV Grégoire Baumann — Ingeniero Desarrollador Fullstack e IA",
      description:
        "CV de Grégoire Baumann, Ingeniero Desarrollador Fullstack e IA graduado en Polytech Nancy (Next.js, React, TypeScript, Python, PostgreSQL, STM32)."
    },
    ui: {
      navLabel: "CV en línea",
      about: "Acerca de y Demo",
      experience: "Experiencia",
      skills: "Competencias e Idiomas",
      education: "Formación",
      hobbies: "Pasatiempos",
      onePageBtn: "Versión 1 página / PDF",
      backToInteractive: "CV interactivo",
      printBtn: "Imprimir / PDF",
      demoLiveCta: "Abrir demo en vivo",
      demoSectionTitle: "Proyecto demo CesiumJS",
      layoutClassic: "Clásico (sin foto)",
      layoutPhoto: "2 columnas (con foto)"
    },
    header: {
      name: "Grégoire Baumann",
      title: "Ingeniero Desarrollador Fullstack e IA",
      degreeShort: "Ingeniero STI · Polytech Nancy (IA2R / SIR)"
    },
    contact: {
      location: "Saint-Maur-des-Fossés (París), Francia",
      phone: "(+33) 06 14 47 66 27",
      email: "gregoirebaumann94@gmail.com",
      linkedinLabel: "LinkedIn — Grégoire Baumann",
      githubLabel: "GitHub — Gwagwa94",
      portfolioLabel: "Portfolio — gregoirebaumann.fr",
      drivingLicense: "Permiso de conducir B"
    },
    about: {
      title: "Acerca de",
      text: "Ingeniero Desarrollador Fullstack e IA graduado en Polytech Nancy (especialidad IA2R, itinerario SIR). Diseño y refactorizo aplicaciones web y móviles fiables (Next.js, React, React Native, TypeScript), pipelines ETL y migraciones a PostgreSQL, backends en Python y Java/Spring Boot, agentes de IA y sistemas embebidos STM32 en C/C++."
    },
    flightDemo: {
      badge: "Proyecto demo · CesiumJS",
      title: "flight.gregoirebaumann.fr",
      url: "https://flight.gregoirebaumann.fr",
      description:
        "Proyecto demo interactivo desarrollado con CesiumJS (TypeScript / React): visualización 3D geoespacial y seguimiento de trayectorias de vuelo directamente en el navegador.",
      tags: ["CesiumJS", "TypeScript", "React / Next.js", "3D Geoespacial"]
    },
    experience: {
      title: "Experiencia",
      items: [
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Ingeniero Fullstack / Datos",
          period: "Nov. 2025 – Dic. 2026",
          description: [
            "Refactorización de la aplicación para mejorar el rendimiento, la escalabilidad y la mantenibilidad (TypeScript, React, React Native).",
            "Migración de CouchDB a Postgres (ETL, SQL, Prisma).",
            "Desarrollo de nuevas funcionalidades para enriquecer la experiencia de usuario."
          ]
        },
        {
          company: "Indigo, Deauville",
          role: "Agente de explotación (temporal)",
          period: "Jul. 2026 – Sept. 2026",
          description: [
            "Gestión del aparcamiento y atención al cliente en las instalaciones.",
            "Recepción, intervención técnica de primer nivel y asistencia operativa en terreno."
          ]
        },
        {
          company: "MUYU Café",
          role: "Proyecto personal / E-commerce",
          period: "2026",
          url: "https://muyu.cafe",
          description: [
            "Diseño y desarrollo de una plataforma e-commerce por suscripción para café de especialidad."
          ]
        },
        {
          company: "NRG Consulting, Madrid",
          role: "Ingeniero de Software (prácticas)",
          period: "Mar. 2025 – Sept. 2025",
          description: [
            "Desarrollo de software para almacenamiento y tratamiento de indicadores de trading (Python).",
            "Diseño de una herramienta para la adquisición de datos, modelado y optimización (Python)."
          ]
        },
        {
          company: "RATP, Fontenay-sous-Bois",
          role: "Desarrollador Fullstack (prácticas)",
          period: "Abr. 2024 – Ago. 2024",
          description: [
            "Desarrollo de una aplicación web interna con algoritmos de optimización en Python (React, Flask).",
            "Creación de una interfaz gráfica interactiva para manipular datos de entrada/salida (React)."
          ]
        },
        {
          company: "Robotech Nancy, Vandœuvre-lès-Nancy",
          role: "Área de informática (proyecto académico)",
          period: "2023",
          description: [
            "Aplicación de principios de POO en microcontroladores STM32 (C++)."
          ]
        },
        {
          company: "Polytech Services Nancy, Vandœuvre-lès-Nancy",
          role: "Responsable de Sistemas (Junior-Empresa)",
          period: "Sept. 2022 – Jun. 2023",
          description: [
            "Gestión y mantenimiento de los servicios digitales de la Junior-Empresa.",
            "Mejora de herramientas digitales (Google Cloud Platform)."
          ]
        },
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Desarrollador Frontend (prácticas)",
          period: "Jun. 2021 – Ago. 2021",
          description: [
            "Desarrollo de aplicaciones web y móviles de clases particulares (React, React Native)."
          ]
        }
      ]
    },
    skills: {
      title: "Competencias",
      languagesTitle: "Idiomas",
      toeicSubtext: "sobre 990",
      coreStack: [
        "Next.js",
        "React",
        "React Native",
        "JS / TS",
        "Python",
        "Flask",
        "Java",
        "Spring Boot",
        "SQL (PostgreSQL, Prisma)",
        "C / C++",
        "API REST",
        "Agentes IA",
        "CesiumJS"
      ],
      groups: [
        {
          title: "Web, Móvil y 3D",
          items: [
            "Next.js",
            "React",
            "React Native",
            "TypeScript / JavaScript",
            "CesiumJS"
          ]
        },
        {
          title: "Backend, Datos e IA",
          items: [
            "Python (Flask)",
            "Java / Spring Boot",
            "SQL (PostgreSQL, Prisma, ETL)",
            "API REST",
            "Agentes IA"
          ]
        },
        {
          title: "Embebidos, Herramientas y Métodos",
          items: [
            "C / C++ (POO)",
            "STM32",
            "Bus CAN",
            "Git",
            "Docker",
            "Google Cloud Platform (GCP)",
            "SOLID / KISS / DRY"
          ]
        }
      ],
      languages: [
        { name: "Francés", level: "Lengua materna" },
        {
          name: "Inglés",
          level: "Fluidez profesional · TOEIC 900 (B2/C1)",
          toeic: 900
        },
        { name: "Español", level: "Práctica profesional" }
      ]
    },
    education: {
      title: "Formación",
      items: [
        {
          school: "Polytech Nancy, Vandœuvre-lès-Nancy",
          degree:
            "Ingeniero STI (Sistemas y Tecnologías de la Información)",
          period: "Sept. 2022 – Sept. 2025",
          details: [
            "Especialidad IA2R (Informática, Automática, Robótica y Redes)",
            "Itinerario SIR (Sistemas de Información y Redes)"
          ]
        }
      ]
    },
    hobbies: {
      title: "Pasatiempos",
      items: [
        "Apasionado por la música y los deportes (esgrima, kárate, vela).",
        "Juego al ajedrez y videojuegos; me interesan la tecnología, la biología y el desarrollo personal.",
        "Voluntario anual en un mercado navideño.",
        "Miembro de la asociación Espaces Verts de Polytech Nancy.",
        "Viaje en autonomía de un mes y medio por Perú y Bolivia (Lima, Arequipa, Cusco, trek del Salkantay, Puno, Bolivia)."
      ]
    }
  }
};

window.translations = translations;
