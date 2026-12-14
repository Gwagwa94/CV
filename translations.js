const translations = {
  fr: {
    backButton: "Retour",
    printButton: "Imprimer / PDF",
    header: {
      name: "Grégoire Baumann",
      title: "Ingénieur Développeur Fullstack et IA",
      schoolInfo:
        "Diplômé Polytech Nancy — Ingénieur STI (Systèmes et technologies de l'information)",
      programInfo:
        "Spécialité IA2R (Informatique, Automatique, Robotique & Réseaux) · Parcours SIR"
    },
    contact: {
      location: "Saint-Maur-des-Fossés (94), France",
      phoneFr: "(+33) 06 14 47 66 27",
      email: "gregoirebaumann94@gmail.com",
      linkedin: "LinkedIn: Grégoire Baumann",
      drivingLicense: "Permis B",
      onlineCV: "gwagwa94.github.io/CV",
      flightDemo: "Projet démo CesiumJS : flight.gregoirebaumann.fr"
    },
    nav: {
      about: "À Propos",
      experience: "Expérience",
      education: "Formation",
      skills: "Compétences",
      hobbies: "Passe-temps",
      onePageTitle: "Version one-page :"
    },
    about: {
      title: "À Propos",
      text: "Ingénieur Développeur Fullstack et IA diplômé de Polytech Nancy (spécialité IA2R, parcours SIR). Je conçois et refond des applications web et mobiles performantes (Next.js, React, React Native, TypeScript), des pipelines de migration et d'acquisition de données (Python, PostgreSQL, Prisma, ETL), des backends Java/Spring Boot, des agents IA ainsi que des systèmes embarqués STM32 en C/C++."
    },
    skills: {
      title: "Compétences",
      toeicSubtext: "sur 990",
      programmingLanguages: {
        title: "Web, Full-Stack & Langages",
        items: [
          "Next.js, React, React Native",
          "JS / TS",
          "Python (Flask)",
          "Java, Spring Boot",
          "SQL (PostgreSQL, Prisma, ETL)",
          "C / C++"
        ]
      },
      embeddedSystems: {
        title: "IA, API & Embarqué",
        items: [
          "API REST",
          "Agents IA",
          "STM32 (C++ POO)",
          "Bus CAN"
        ]
      },
      toolsTech: {
        title: "Outils & Cloud",
        items: [
          "Git (GitHub, GitLab)",
          "Docker",
          "Google Cloud Platform (GCP)",
          "Prisma / ETL"
        ]
      },
      conceptsMethods: {
        title: "Concepts & Méthodes",
        items: [
          "Refactorisation, scalabilité & maintenabilité",
          "Modélisation & optimisation (Python)",
          "Principes AGILE, SOLID, KISS, DRY",
          "Permis B"
        ]
      },
      languages: {
        title: "Langues",
        items: [
          "Français - Langue maternelle",
          "Anglais - TOEIC 900 (B2/C1)",
          "Espagnol - Pratique professionnelle"
        ]
      }
    },
    experience: {
      title: "Expérience",
      items: [
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Ingénieur Fullstack / Data",
          period: "Novembre 2025 – Décembre 2026",
          description: [
            "Refactorisation de l'application pour améliorer les performances, la scalabilité et la maintenabilité (TypeScript, React, React Native).",
            "Migration de CouchDB vers Postgres (ETL, SQL, Prisma).",
            "Développement de nouvelles fonctionnalités pour enrichir l'expérience utilisateur."
          ]
        },
        {
          company: "Indigo, Deauville",
          role: "Agent d'exploitation (saisonnier)",
          period: "Juillet 2026 – Septembre 2026",
          description: [
            "Gestion du parc de stationnement et service aux clients du site.",
            "Accueil, intervention technique de premier niveau et assistance opérationnelle de terrain."
          ]
        },
        {
          company: "MUYU Café",
          role: "Projet personnel / E-commerce",
          period: "2026",
          description: [
            "Conception et développement d'une plateforme e-commerce par abonnement pour le café de spécialité."
          ]
        },
        {
          company: "NRG Consulting, Madrid",
          role: "Ingénieur Logiciel (stage)",
          period: "Mars 2025 – Septembre 2025",
          description: [
            "Développement d'un logiciel de stockage et traitement d'indicateurs de trading (Python).",
            "Conception d'un outil pour l'acquisition de données, la modélisation et l'optimisation (Python)."
          ]
        },
        {
          company: "RATP, Fontenay-sous-Bois",
          role: "Développeur Fullstack (stage)",
          period: "Avril 2024 – Août 2024",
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
          period: "Septembre 2022 – Juin 2023",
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
    education: {
      title: "Formation",
      items: [
        {
          school: "Polytech Nancy, Vandœuvre-lès-Nancy",
          degree: "Ingénieur STI (Systèmes et technologies de l'information)",
          period: "Septembre 2022 – Septembre 2025",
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
    backButton: "Back",
    printButton: "Print / PDF",
    header: {
      name: "Grégoire Baumann",
      title: "Full-Stack & AI Software Engineer",
      schoolInfo:
        "Polytech Nancy Graduate — Master of Engineering in Computer Science (STI)",
      programInfo:
        "Major IA2R (Computer Science, Automation, Robotics & Networks) · SIR Track"
    },
    contact: {
      location: "Saint-Maur-des-Fossés (94), France",
      phoneFr: "(+33) 06 14 47 66 27",
      email: "gregoirebaumann94@gmail.com",
      linkedin: "LinkedIn: Grégoire Baumann",
      drivingLicense: "Driver's License (Category B)",
      onlineCV: "gwagwa94.github.io/CV",
      flightDemo: "CesiumJS demo project: flight.gregoirebaumann.fr"
    },
    nav: {
      about: "About",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      hobbies: "Hobbies",
      onePageTitle: "One-page version:"
    },
    about: {
      title: "About",
      text: "Full-Stack & AI Software Engineer graduated from Polytech Nancy (IA2R major, SIR track). I design and refactor scalable web and mobile applications (Next.js, React, React Native, TypeScript), data migration and ingestion pipelines (Python, PostgreSQL, Prisma, ETL), Java/Spring Boot backends, AI agents, and C/C++ STM32 embedded systems."
    },
    skills: {
      title: "Skills",
      toeicSubtext: "out of 990",
      programmingLanguages: {
        title: "Web, Full-Stack & Languages",
        items: [
          "Next.js, React, React Native",
          "JS / TS",
          "Python (Flask)",
          "Java, Spring Boot",
          "SQL (PostgreSQL, Prisma, ETL)",
          "C / C++"
        ]
      },
      embeddedSystems: {
        title: "AI, APIs & Embedded",
        items: [
          "REST APIs",
          "AI Agents",
          "STM32 (C++ OOP)",
          "CAN Bus"
        ]
      },
      toolsTech: {
        title: "Tools & Cloud",
        items: [
          "Git (GitHub, GitLab)",
          "Docker",
          "Google Cloud Platform (GCP)",
          "Prisma / ETL"
        ]
      },
      conceptsMethods: {
        title: "Concepts & Methods",
        items: [
          "Refactoring, scalability & maintainability",
          "Data modeling & optimization (Python)",
          "AGILE, SOLID, KISS, DRY principles",
          "Driver's License (Category B)"
        ]
      },
      languages: {
        title: "Languages",
        items: [
          "French - Native",
          "English - TOEIC 900 (B2/C1)",
          "Spanish - Professional proficiency"
        ]
      }
    },
    experience: {
      title: "Experience",
      items: [
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Full-Stack / Data Engineer",
          period: "November 2025 – December 2026",
          description: [
            "Refactored the application to improve performance, scalability, and maintainability (TypeScript, React, React Native).",
            "Migrated database from CouchDB to Postgres (ETL, SQL, Prisma).",
            "Built new features to enrich the user experience."
          ]
        },
        {
          company: "Indigo, Deauville",
          role: "Operations Agent (Seasonal)",
          period: "July 2026 – September 2026",
          description: [
            "Managed parking facilities and on-site customer service.",
            "Visitor reception, first-level technical interventions, and operational field assistance."
          ]
        },
        {
          company: "MUYU Café",
          role: "Personal Project / E-commerce",
          period: "2026",
          description: [
            "Designed and built a subscription-based e-commerce platform for specialty coffee."
          ]
        },
        {
          company: "NRG Consulting, Madrid",
          role: "Software Engineer (Internship)",
          period: "March 2025 – September 2025",
          description: [
            "Developed software for storing and processing energy trading indicators (Python).",
            "Designed a tool for data acquisition, modeling, and optimization (Python)."
          ]
        },
        {
          company: "RATP, Fontenay-sous-Bois",
          role: "Full-Stack Developer (Internship)",
          period: "April 2024 – August 2024",
          description: [
            "Developed an internal web application leveraging Python optimization algorithms (React, Flask).",
            "Created an interactive graphical interface to manipulate input/output data (React)."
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
          period: "September 2022 – June 2023",
          description: [
            "Managed and maintained digital services for the Junior Enterprise.",
            "Improved internal digital tools (Google Cloud Platform)."
          ]
        },
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Frontend Developer (Internship)",
          period: "June 2021 – August 2021",
          description: [
            "Developed web and mobile tutoring applications (React, React Native)."
          ]
        }
      ]
    },
    education: {
      title: "Education",
      items: [
        {
          school: "Polytech Nancy, Vandœuvre-lès-Nancy",
          degree:
            "Engineering Degree in Information Systems & Technology (STI)",
          period: "September 2022 – September 2025",
          details: [
            "Specialization IA2R (Computer Science, Automation, Robotics & Networks)",
            "SIR Track (Information Systems & Networks)"
          ]
        }
      ]
    },
    hobbies: {
      title: "Hobbies & Interests",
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
    backButton: "Volver",
    printButton: "Imprimir / PDF",
    header: {
      name: "Grégoire Baumann",
      title: "Ingeniero Desarrollador Fullstack e IA",
      schoolInfo:
        "Graduado en Polytech Nancy — Ingeniero STI (Sistemas y Tecnologías de la Información)",
      programInfo:
        "Especialidad IA2R (Informática, Automática, Robótica y Redes) · Itinerario SIR"
    },
    contact: {
      location: "Saint-Maur-des-Fossés (94), Francia",
      phoneFr: "(+33) 06 14 47 66 27",
      email: "gregoirebaumann94@gmail.com",
      linkedin: "LinkedIn: Grégoire Baumann",
      drivingLicense: "Permiso de conducir B",
      onlineCV: "gwagwa94.github.io/CV",
      flightDemo: "Proyecto demo CesiumJS: flight.gregoirebaumann.fr"
    },
    nav: {
      about: "Acerca de",
      experience: "Experiencia",
      education: "Formación",
      skills: "Competencias",
      hobbies: "Pasatiempos",
      onePageTitle: "Versión one-page:"
    },
    about: {
      title: "Acerca de",
      text: "Ingeniero Desarrollador Fullstack e IA graduado en Polytech Nancy (especialidad IA2R, itinerario SIR). Diseño y refactorizo aplicaciones web y móviles de alto rendimiento (Next.js, React, React Native, TypeScript), pipelines de migración y adquisición de datos (Python, PostgreSQL, Prisma, ETL), backends Java/Spring Boot, agentes de IA y sistemas embebidos STM32 en C/C++."
    },
    skills: {
      title: "Competencias",
      toeicSubtext: "sobre 990",
      programmingLanguages: {
        title: "Web, Full-Stack y Lenguajes",
        items: [
          "Next.js, React, React Native",
          "JS / TS",
          "Python (Flask)",
          "Java, Spring Boot",
          "SQL (PostgreSQL, Prisma, ETL)",
          "C / C++"
        ]
      },
      embeddedSystems: {
        title: "IA, APIs y Embebidos",
        items: [
          "API REST",
          "Agentes IA",
          "STM32 (C++ POO)",
          "Bus CAN"
        ]
      },
      toolsTech: {
        title: "Herramientas y Cloud",
        items: [
          "Git (GitHub, GitLab)",
          "Docker",
          "Google Cloud Platform (GCP)",
          "Prisma / ETL"
        ]
      },
      conceptsMethods: {
        title: "Conceptos y Metodologías",
        items: [
          "Refactorización, escalabilidad y mantenibilidad",
          "Modelado y optimización (Python)",
          "Principios AGILE, SOLID, KISS, DRY",
          "Permiso de conducir B"
        ]
      },
      languages: {
        title: "Idiomas",
        items: [
          "Francés - Lengua materna",
          "Inglés - TOEIC 900 (B2/C1)",
          "Español - Práctica profesional"
        ]
      }
    },
    experience: {
      title: "Experiencia",
      items: [
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Ingeniero Fullstack / Datos",
          period: "Noviembre 2025 – Diciembre 2026",
          description: [
            "Refactorización de la aplicación para mejorar el rendimiento, la escalabilidad y la mantenibilidad (TypeScript, React, React Native).",
            "Migración de CouchDB a Postgres (ETL, SQL, Prisma).",
            "Desarrollo de nuevas funcionalidades para enriquecer la experiencia de usuario."
          ]
        },
        {
          company: "Indigo, Deauville",
          role: "Agente de explotación (temporal)",
          period: "Julio 2026 – Septiembre 2026",
          description: [
            "Gestión del aparcamiento y atención al cliente en las instalaciones.",
            "Recepción, intervención técnica de primer nivel y asistencia operativa en terreno."
          ]
        },
        {
          company: "MUYU Café",
          role: "Proyecto personal / E-commerce",
          period: "2026",
          description: [
            "Diseño y desarrollo de una plataforma e-commerce por suscripción para café de especialidad."
          ]
        },
        {
          company: "NRG Consulting, Madrid",
          role: "Ingeniero de Software (prácticas)",
          period: "Marzo 2025 – Septiembre 2025",
          description: [
            "Desarrollo de software para almacenamiento y tratamiento de indicadores de trading (Python).",
            "Diseño de una herramienta para la adquisición de datos, modelado y optimización (Python)."
          ]
        },
        {
          company: "RATP, Fontenay-sous-Bois",
          role: "Desarrollador Fullstack (prácticas)",
          period: "Abril 2024 – Agosto 2024",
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
          period: "Septiembre 2022 – Junio 2023",
          description: [
            "Gestión y mantenimiento de los servicios digitales de la Junior-Empresa.",
            "Mejora de herramientas digitales (Google Cloud Platform)."
          ]
        },
        {
          company: "Explique-moi Pythagore, Saint-Maur",
          role: "Desarrollador Frontend (prácticas)",
          period: "Junio 2021 – Agosto 2021",
          description: [
            "Desarrollo de aplicaciones web y móviles de clases particulares (React, React Native)."
          ]
        }
      ]
    },
    education: {
      title: "Formación",
      items: [
        {
          school: "Polytech Nancy, Vandœuvre-lès-Nancy",
          degree:
            "Ingeniero STI (Sistemas y Tecnologías de la Información)",
          period: "Septiembre 2022 – Septiembre 2025",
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
