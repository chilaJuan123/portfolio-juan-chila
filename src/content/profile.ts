import { Locale, PortfolioContent } from "@/types/portfolio";

export const portfolioData: Record<Locale, PortfolioContent> = {
  es: {
    nav: {
      projects: "Proyectos",
      experience: "Experiencia",
      skills: "Stack Técnico",
      certifications: "Formación",
      contact: "Contacto",
      downloadCv: "Descargar CV",
    },
    hero: {
      badge: "Disponible para roles Full-Stack, Back-End & Seguridad",
      name: "Juan Carlos Chila Rodríguez",
      role: "Ingeniero de Sistemas",
      bioParagraph1:
        "Estudiante de último semestre de Ingeniería de Sistemas con experiencia en desarrollo de software Full-Stack, análisis de datos y automatización de procesos empresariales. Diseño e implemento soluciones tecnológicas integrales —desde la arquitectura de servicios web y APIs hasta la gestión de bases de datos relacionales— para optimizar la operación y facilitar la toma de decisiones estratégicas.",
      bioParagraph2:
        "Complemento mi stack de desarrollo con asistentes modernos de Inteligencia Artificial (Cursor, Claude, Copilot) para elevar la calidad del código y agilizar entregas, junto con experiencia en entornos Linux, Git y contenedores Docker. Además, cuento con dos años de investigación en pentesting automatizado con IA nativa para PYMES (PYMETS), fortaleciendo mi enfoque en seguridad desde el diseño e integridad de datos.",
      ctaPrimary: "Explorar Proyectos",
      ctaSecondary: "Contactar",
    },
    projectsSection: {
      title: "Proyectos & Arquitectura",
      subtitle:
        "Soluciones construidas aplicando ingeniería de software, seguridad desde el diseño, automatización y análisis de datos.",
      viewArchitectureBtn: "Ver Arquitectura",
      viewRepoBtn: "Código",
      viewLiveBtn: "Demo",
      modalLabels: {
        overview: "Arquitectura General",
        security: "Controles de Seguridad & Integridad",
        dataFlow: "Flujo de Datos & Automatización",
        deployment: "Infraestructura & Despliegue",
        close: "Cerrar ficha técnica",
      },
      items: [
        {
          id: "pymets",
          title: "PYMETS – Pentesting Automatizado con IA Nativa",
          category: "Ciberseguridad & IA",
          status: "Investigación Activa",
          summary:
            "Metodología de evaluación de seguridad en siete fases diseñada para PYMES colombianas, integrando plataformas de IA nativa para automatizar la detección temprana de vulnerabilidades.",
          problem:
            "Las pequeñas y medianas empresas carecen de presupuesto para auditorías manuales continuas, quedando expuestas a fallos críticos como inyección SQL y malas configuraciones de servidor.",
          solution:
            "Diseño de un flujo estructurado que combina reconocimiento automatizado, análisis de superficie web y agentes de IA para priorizar hallazgos y traducir reportes técnicos en guías accionables de remediación.",
          impact:
            "Ponencia seleccionada en el Encuentro Académico REDIS (Bogotá, 2026) - AI-Native Development Platforms.",
          stack: ["Python", "Linux", "IA Nativa", "Auditoría Web", "OWASP", "SQLi"],
          architecture: {
            overview:
              "Arquitectura modular dividida en 7 fases secuenciales: reconocimiento pasivo/activo, enumeración de servicios, escaneo automatizado de vulnerabilidades web, validación controlada y generación ejecutiva asistida por IA.",
            securityControls: [
              "Ejecución bajo alcance controlado y reglas estrictas de no-disrupción operativa.",
              "Evaluación de inyección SQL, cabeceras HTTP inseguras y exposición de puertos.",
              "Protocolos de confidencialidad y anonimización de activos evaluados.",
            ],
            dataFlow: [
              "Recolección de salidas de herramientas de escaneo en formatos estructurados (JSON/XML).",
              "Normalización de hallazgos y clasificación por severidad CVSS.",
              "Procesamiento mediante prompts estructurados de IA para generar planes de endurecimiento.",
            ],
            deployment: "Entornos aislados en Linux con scripts automatizados en Python.",
          },
        },
        {
          id: "futbolytics",
          title: "Futbolytics – FIFA World Cup Live Dashboard",
          category: "Full-Stack & AI-Native Engineering",
          status: "En Producción",
          summary:
            "Dashboard interactivo del FIFA World Cup con datos en tiempo real: tabla de grupos, calendario de partidos, goleadores, llave eliminatoria, comparador de selecciones y perfiles de jugadores.",
          problem:
            "Centralizar estadísticas competitivas en vivo, cruces eliminatorios y comparativas entre selecciones en una interfaz ágil sin latencia de consulta.",
          solution:
            "Arquitectura desacoplada con frontend en React + TypeScript y backend en FastAPI consumiendo Football-Data.org y TheSportsDB, desarrollado como laboratorio de ingeniería asistida por IA (Cursor) con revisión técnica y validación end-to-end.",
          impact:
            "Demostración práctica de cómo la IA acelera el ciclo de desarrollo sin reemplazar el criterio técnico ni el ownership del producto en producción.",
          stack: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "TanStack Query",
            "Python",
            "FastAPI",
          ],
          architecture: {
            overview:
              "Separación limpia entre cliente SPA reactivo (React, Vite, TanStack Query) y servicio REST en Python/FastAPI encargado de normalizar respuestas de APIs deportivas externas.",
            securityControls: [
              "Aplicación previa a la especialización aplicada en ciberseguridad (pendiente de endurecimiento integral).",
              "Aislamiento básico de claves de API en variables de entorno del servidor FastAPI.",
              "Oportunidad de mejora identificada: implementar validación estricta con esquemas en servidor, rate limiting y cabeceras HTTP defensivas.",
            ],
            dataFlow: [
              "Consumo y normalización de endpoints externos (Football-Data.org y TheSportsDB).",
              "Caché inteligente y sincronización en cliente mediante TanStack Query.",
            ],
            deployment:
              "Frontend en Vercel (https://futbolytics-mu.vercel.app) y Backend en Render. Código: https://github.com/chilaJuan123/futbolytics",
          },
        },
        {
          id: "portfolio-devsecops",
          title: "Portafolio Profesional Bilingüe & Pipeline DevSecOps",
          category: "Full-Stack & DevSecOps",
          status: "En Producción",
          summary:
            "Portafolio técnico bilingüe (ES/EN) construido con Next.js 16 y TypeScript, respaldado por un pipeline automatizado de calidad y análisis estático de seguridad.",
          problem:
            "Presentar proyectos y decisiones de arquitectura con rigor profesional asegurando que el propio sitio cumpla estándares de seguridad, validación de entradas y entrega continua.",
          solution:
            "Modelado estricto en TypeScript con capa de contenido desacoplada, endpoint de contacto protegido y flujo CI/CD con auditoría de dependencias, CodeQL y SonarCloud.",
          impact:
            "Quality Gate aprobado en SonarCloud con calificación A en seguridad y despliegue automático sin caídas en Vercel.",
          stack: [
            "Next.js 16",
            "TypeScript",
            "Tailwind CSS v4",
            "Zod",
            "Resend",
            "GitHub Actions",
            "CodeQL",
            "SonarCloud",
          ],
          architecture: {
            overview:
              "Arquitectura modular basada en App Router de Next.js con internacionalización dinámica (ES/EN) y rutas API serverless.",
            securityControls: [
              "Validación de esquemas en servidor con Zod y sanitización de entradas.",
              "Rate Limiting por IP y campo Honeypot silencioso contra bots.",
              "Análisis estático continuo con CodeQL, SonarCloud y bloqueo de dependencias con npm ci.",
            ],
            dataFlow: [
              "Validación y limpieza de payloads en /api/contact antes del despacho.",
              "Entrega transaccional de correos en texto plano mediante Resend API.",
            ],
            deployment:
              "Despliegue continuo en Vercel desde rama protegida main. Código: https://github.com/chilaJuan123/portfolio-juan-chila",
          },
        },
        {
          id: "pibbo",
          title: "Pibbo – Plataforma Web & Arquitectura Frontend",
          category: "Desarrollo Front-End",
          status: "En Producción",
          summary:
            "Landing page desarrollada de principio a fin para Pibbo, startup que ofrece software todo-en-uno para que negocios gestionen pedidos digitales, presencia online y reportes sin comisiones por pedido.",
          problem:
            "Comunicar con claridad la propuesta de valor frente a plataformas con altas comisiones y estructurar una web comercial escalable, rápida y bilingüe.",
          solution:
            "Diseño de experiencia e implementación modular en React + TypeScript (hero, problemas, soluciones, comparativa, planes y contacto) con internacionalización ES/EN, animaciones y validación de formulario bajo mentoría técnica.",
          impact:
            "Consolidación de buenas prácticas en React, organización de código y criterio de arquitectura para escalar aplicaciones frontend reales.",
          stack: ["React", "TypeScript", "Tailwind CSS", "i18n (ES/EN)", "Vercel"],
          architecture: {
            overview:
              "Arquitectura frontend basada en secciones modulares reutilizables con soporte bilingüe nativo y enfoque mobile-first.",
            securityControls: [
              "Desarrollo temprano previo a la formación aplicada en ciberseguridad (controles de seguridad básicos).",
              "Validación inicial de campos en el formulario de contacto desde el cliente.",
              "Oportunidad de mejora identificada: añadir validación y sanitización en servidor, protección anti-bots (honeypot) y cabeceras CSP/HSTS.",
            ],
            dataFlow: [
              "Gestión centralizada de diccionarios de contenido para cambio instantáneo ES/EN.",
              "Validación de estado de formulario y retroalimentación visual al usuario.",
            ],
            deployment: "Despliegue continuo en Vercel (https://pibbo-client.vercel.app/lobby) con control de versiones en Git.",
          },
        },
        {
          id: "claro-churn-eda",
          title: "Análisis Exploratorio de Datos (EDA) & Modelado de Churn",
          category: "Ciencia de Datos & Analítica",
          status: "En Producción",
          summary:
            "Pipeline analítico de alto rendimiento en Python (Polars) y SQL para exploración de grandes volúmenes de registros y preparación de variables para predicción temprana de churn.",
          problem:
            "El análisis de comportamiento en migraciones prepago a pospago requería procesar millones de registros con alta eficiencia para detectar patrones tempranos de cancelación.",
          solution:
            "Extracción controlada desde bases de datos SQL y ejecución de Análisis Exploratorio de Datos (EDA) utilizando Polars para limpieza, cruce de variables e ingeniería de características.",
          impact:
            "Identificación de variables críticas de riesgo de fuga y entrega de datasets limpios y estructurados para el entrenamiento del modelo predictivo de retención.",
          stack: ["Python", "Polars", "SQL", "EDA", "Feature Engineering", "Machine Learning"],
          architecture: {
            overview:
              "Flujo analítico orientado a procesamiento columnar de alta velocidad con Polars sobre extracciones estructuradas desde motores SQL corporativos.",
            securityControls: [
              "Extracción controlada bajo lineamientos estrictos de confidencialidad corporativa.",
              "Validación de integridad referencial, manejo de nulos y deduplicación de registros.",
            ],
            dataFlow: [
              "Consulta y extracción segmentada de históricos de clientes en SQL.",
              "Procesamiento vectorizado, análisis estadístico y detección de anomalías con Polars.",
              "Generación de variables predictivas (features) para estimación de riesgo de churn.",
            ],
            deployment: "Entorno analítico en Python sobre infraestructura corporativa.",
          },
        },
        {
          id: "ensenad-lsc",
          title: "ENS3ÑAD-LSC (SEÑAS 3D)",
          category: "Desarrollo Full-Stack & 3D Web",
          status: "En Desarrollo",
          summary:
            "Plataforma web interactiva para el aprendizaje autónomo de Lengua de Señas Colombiana (LSC) mediante avatares 3D multi-ángulo y módulos prácticos.",
          problem:
            "Los recursos tradicionales en video 2D dificultan observar la profundidad y orientación espacial exacta de las manos al aprender lengua de señas.",
          solution:
            "Aplicación web interactiva estructurada bajo prácticas PMBOK que permite rotar, pausar y practicar señas básicas con modelos 3D en tiempo real.",
          impact:
            "Mejora la precisión visual del aprendizaje inclusivo mediante retroalimentación interactiva accesible desde cualquier navegador.",
          stack: ["React", "TypeScript", "Next.js", "Three.js / 3D", "Tailwind CSS", "Git"],
          architecture: {
            overview:
              "Aplicación Front-End modular basada en componentes reutilizables con motor de renderizado 3D en el navegador y gestión de estado para lecciones progresivas.",
            securityControls: [
              "Validación estricta de rutas y sanitización de entradas en módulos de práctica.",
              "Cabeceras HTTP de seguridad y aislamiento de activos multimedia.",
            ],
            dataFlow: [
              "Carga diferida (lazy loading) de activos y animaciones 3D optimizadas.",
              "Seguimiento local de progreso por lección y evaluación interactiva.",
            ],
            deployment: "Despliegue continuo con control de versiones en GitHub.",
          },
        },
        {
          id: "apolo-12v",
          title: "Apolo 12V – Suite de Nesting & E-Commerce",
          category: "Automatización, Desktop & Web",
          status: "En Desarrollo",
          summary:
            "Ecosistema tecnológico para taller de cuadros personalizados en resina epóxica y Neon Flex: software de optimización de corte láser + tienda web con cotizador inteligente.",
          problem:
            "El desperdicio de láminas MDF/acrílico y la cotización manual según área irregular reducían el margen operativo y retrasaban la atención a clientes.",
          solution:
            "Desarrollo de una herramienta de escritorio en Python/PySide6 para nesting automático de siluetas y una plataforma web para venta y configuración a medida.",
          impact:
            "Optimización del aprovechamiento de material por lámina y estandarización del cálculo de costos de producción.",
          stack: ["Python", "PySide6", "TypeScript", "PostgreSQL", "Docker", "APIs REST"],
          architecture: {
            overview:
              "Arquitectura híbrida compuesta por un módulo de geometría computacional en Python para distribución de piezas y una API REST respaldada por PostgreSQL para gestión de catálogo y pedidos.",
            securityControls: [
              "Validación de tipo MIME y tamaño en carga de diseños de clientes.",
              "Consultas SQL parametrizadas y autenticación basada en tokens JWT.",
            ],
            dataFlow: [
              "Cálculo geométrico de área real en cm² para estimación automática de resina y LED.",
              "Exportación de planos vectoriales optimizados para corte láser.",
            ],
            deployment: "Contenerización con Docker Compose para servicios web y base de datos.",
          },
        },
      ],
    },
    experienceSection: {
      title: "Experiencia & Investigación",
      subtitle: "Trayectoria combinando ingeniería de software empresarial, datos y ciberseguridad.",
      items: [
        {
          role: "Practicante de Ingeniería de Sistemas – Desarrollo, Datos y Automatización",
          organization: "Claro Colombia (Comunicación Celular S.A. Comcel S.A.)",
          period: "Febrero 2026 – Agosto 2026",
          location: "Bogotá, Colombia",
          highlights: [
            "Desarrollé soluciones de software en Python y flujos en Power Automate para automatizar procesos operativos internos, reduciendo tiempos de ejecución y minimizando errores manuales.",
            "Diseñé e integré consultas optimizadas y procesos de extracción controlada en bases de datos SQL para el manejo de grandes volúmenes de información, asegurando integridad y confidencialidad.",
            "Ejecuté análisis exploratorio de datos (EDA) con Polars y preparación de variables para un modelo predictivo de churn temprano.",
          ],
        },
        {
          role: "Investigador en Ciberseguridad – Semillero de Investigación",
          organization: "Corporación Universitaria Minuto de Dios (UNIMINUTO)",
          period: "Septiembre 2024 – Actualidad",
          location: "Bogotá, Colombia",
          highlights: [
            "Diseño una metodología de evaluación de seguridad y pentesting para PYMES (PYMETS) que integra plataformas de IA nativas para automatizar la detección básica de vulnerabilidades web (como inyección SQL) y el endurecimiento de servidores.",
            "Presenté resultados de investigación en modalidad póster en el Encuentro Académico REDIS (Bogotá, octubre 2026) sobre plataformas de desarrollo AI-Native.",
          ],
        },
      ],
    },
    skillsSection: {
      title: "Stack Tecnológico",
      subtitle: "Herramientas y competencias organizadas por dominio de ingeniería.",
      categories: [
        {
          title: "Desarrollo y Arquitectura",
          items: [
            "Desarrollo Full-Stack (Front-End & Back-End)",
            "Diseño e Implementación de APIs REST",
            "Arquitectura de Aplicaciones Web",
            "Seguridad desde el Diseño e Integridad",
            "Auditoría y Análisis de Vulnerabilidades",
            "Automatización de Procesos (ETL / Scripting)",
          ],
        },
        {
          title: "Lenguajes y Frameworks",
          items: ["Python", "TypeScript", "JavaScript", "React", "Next.js", "FastAPI", "SQL", "HTML5 / CSS3"],
        },
        {
          title: "Bases de Datos y Analítica",
          items: ["PostgreSQL", "SQL Server", "MySQL", "Polars", "EDA", "Power BI", "Excel Avanzado"],
        },
        {
          title: "Infraestructura y Herramientas",
          items: ["Git / GitHub", "Docker", "Linux", "Postman", "Power Automate", "Cursor / Claude / Copilot"],
        },
      ],
    },
    certificationsSection: {
      title: "Formación & Certificaciones",
      educationTitle: "Educación Formal",
      education: [
        {
          degree: "Ingeniería de Sistemas (Décimo Semestre)",
          institution: "Corporación Universitaria Minuto de Dios (UNIMINUTO)",
          period: "2026",
          status: "En Progreso",
        },
        {
          degree: "Programa de Inglés – Nivel B1.2",
          institution: "Centro Colombo Americano (Programa Yes, Bogotá)",
          period: "2026",
          status: "Aprobado",
        },
      ],
      items: [
        {
          year: "2026",
          title: "Meta Full Stack Developer: Front-End & Back-End from Scratch",
          issuer: "Coursera",
          status: "En Progreso",
        },
        {
          year: "2026",
          title: "Fundamentos de Ciberseguridad",
          issuer: "Cisco Networking Academy",
          status: "Certificado",
        },
        {
          year: "2025",
          title: "Python Essentials 1",
          issuer: "Cisco Networking Academy",
          status: "Certificado",
        },
        {
          year: "2025",
          title: "Git & GitHub",
          issuer: "Udemy",
          status: "Certificado",
        },
        {
          year: "2023",
          title: "Linux Essentials",
          issuer: "Cisco Networking Academy",
          status: "Certificado",
        },
      ],
    },
    contactSection: {
      title: "Conectemos",
      subtitle:
        "¿Buscas un perfil que combine desarrollo Full-Stack, automatización con datos y mentalidad de seguridad? Escríbeme directamente.",
      nameLabel: "Nombre completo",
      emailLabel: "Correo electrónico",
      messageLabel: "Mensaje o detalles de la oportunidad",
      submitBtn: "Enviar mensaje seguro",
      sendingBtn: "Validando y enviando...",
      successMessage: "Mensaje recibido correctamente. Te responderé a la brevedad.",
      errorMessage: "No se pudo enviar el mensaje. Verifica los campos o escríbeme directo al correo.",
    },
    social: {
      github: "https://github.com/chilaJuan123",
      linkedin: "https://www.linkedin.com/in/juan-chila-rodriguez",
      email: "chilajuan2003@gmail.com",
      cvPath: "/docs/CV-Juan-Carlos-Chila-Rodriguez.pdf",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      skills: "Tech Stack",
      certifications: "Education",
      contact: "Contact",
      downloadCv: "Download CV",
    },
    hero: {
      badge: "Open to Full-Stack, Back-End & Security Engineering roles",
      name: "Juan Carlos Chila Rodríguez",
      role: "Systems Engineer",
      bioParagraph1:
        "Final-semester Systems Engineering student with hands-on experience in Full-Stack software development, data analytics, and enterprise process automation. I design and build end-to-end technological solutions—from web service architectures and REST APIs to relational database management—to streamline operations and drive strategic decision-making.",
      bioParagraph2:
        "I pair my development stack with modern AI assistants (Cursor, Claude, Copilot) to elevate code quality and accelerate delivery, backed by practical experience in Linux environments, Git, and Docker containers. Additionally, two years of research developing an AI-native automated pentesting methodology for SMEs (PYMETS) have reinforced my security-by-design and data integrity mindset.",
      ctaPrimary: "Explore Projects",
      ctaSecondary: "Get in Touch",
    },
    projectsSection: {
      title: "Projects & Architecture",
      subtitle:
        "Solutions engineered with security-by-design, process automation, and data-driven architecture.",
      viewArchitectureBtn: "View Architecture",
      viewRepoBtn: "Source",
      viewLiveBtn: "Live Demo",
      modalLabels: {
        overview: "System Architecture Overview",
        security: "Security & Data Integrity Controls",
        dataFlow: "Data Pipeline & Automation",
        deployment: "Infrastructure & Deployment",
        close: "Close technical sheet",
      },
      items: [
        {
          id: "pymets",
          title: "PYMETS – AI-Native Automated Pentesting",
          category: "Cybersecurity & AI",
          status: "Active Research",
          summary:
            "Seven-phase security assessment methodology tailored for Colombian SMEs, integrating native AI platforms to automate early detection of web vulnerabilities.",
          problem:
            "Small and medium businesses often lack budgets for continuous manual audits, leaving critical web assets exposed to SQL injection and server misconfigurations.",
          solution:
            "Engineered a structured workflow combining automated reconnaissance, web surface analysis, and AI agents to prioritize findings and generate actionable remediation steps.",
          impact:
            "Paper selected for the REDIS Academic Meeting (Bogotá, 2026) – AI-Native Development Platforms.",
          stack: ["Python", "Linux", "Native AI", "Web Auditing", "OWASP", "SQLi"],
          architecture: {
            overview:
              "Modular 7-phase assessment pipeline covering passive/active reconnaissance, service enumeration, automated web vulnerability scanning, controlled validation, and AI-assisted executive reporting.",
            securityControls: [
              "Strict non-disruptive execution rules within authorized testing scopes.",
              "Automated checks for SQL injection, insecure HTTP headers, and exposed services.",
              "Strict confidentiality and asset anonymization protocols.",
            ],
            dataFlow: [
              "Aggregation of scanning outputs into structured JSON/XML schemas.",
              "Normalization and CVSS severity scoring of detected vulnerabilities.",
              "Structured AI prompt pipelines translating logs into server hardening guides.",
            ],
            deployment: "Isolated Linux environments orchestrated with Python automation scripts.",
          },
        },
        {
          id: "futbolytics",
          title: "Futbolytics – FIFA World Cup Live Dashboard",
          category: "Full-Stack & AI-Native Engineering",
          status: "Production",
          summary:
            "Interactive FIFA World Cup dashboard featuring real-time group standings, match schedules, top scorers, knockout brackets, national team comparisons, and player profiles.",
          problem:
            "Centralizing live tournament standings, knockout brackets, and national team comparisons into a responsive interface without query bottlenecks.",
          solution:
            "Decoupled architecture pairing a React + TypeScript frontend with a FastAPI backend integrating Football-Data.org and TheSportsDB, built as an AI-assisted engineering case study (Cursor) with thorough code review and end-to-end validation.",
          impact:
            "Demonstrates how AI accelerates the software lifecycle without replacing technical judgment or end-to-end product ownership.",
          stack: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "TanStack Query",
            "Python",
            "FastAPI",
          ],
          architecture: {
            overview:
              "Clean separation between a reactive SPA client (React, Vite, TanStack Query) and a Python/FastAPI REST layer normalizing external sports APIs.",
            securityControls: [
              "Legacy build developed prior to applied cybersecurity specialization (pending comprehensive security hardening).",
              "Basic isolation of third-party API keys within FastAPI server environment variables.",
              "Identified hardening roadmap: enforce strict server-side schema validation, IP rate limiting, and defensive HTTP security headers.",
            ],
            dataFlow: [
              "Ingestion and normalization of Football-Data.org and TheSportsDB endpoints.",
              "Smart client-side caching and synchronization via TanStack Query.",
            ],
            deployment:
              "Frontend on Vercel (https://futbolytics-mu.vercel.app) and Backend on Render. Source: https://github.com/chilaJuan123/futbolytics",
          },
        },
        {
          id: "portfolio-devsecops",
          title: "Bilingual Professional Portfolio & DevSecOps Pipeline",
          category: "Full-Stack & DevSecOps",
          status: "Production",
          summary:
            "Bilingual (ES/EN) technical portfolio built with Next.js 16 and TypeScript, backed by an automated quality and static security analysis pipeline.",
          problem:
            "Showcasing software architecture decisions while ensuring the platform itself enforces strict input validation, security headers, and continuous delivery.",
          solution:
            "Strict TypeScript data modeling with a decoupled content layer, hardened contact endpoint, and CI/CD workflows running dependency audits, CodeQL, and SonarCloud.",
          impact:
            "Passed SonarCloud Quality Gate with an 'A' Security Rating and zero-downtime automated deployments on Vercel.",
          stack: [
            "Next.js 16",
            "TypeScript",
            "Tailwind CSS v4",
            "Zod",
            "Resend",
            "GitHub Actions",
            "CodeQL",
            "SonarCloud",
          ],
          architecture: {
            overview:
              "Modular Next.js App Router architecture featuring dynamic ES/EN internationalization and serverless API routes.",
            securityControls: [
              "Server-side schema validation with Zod and input sanitization.",
              "IP-based rate limiting and silent honeypot anti-bot protection.",
              "Continuous static analysis via CodeQL, SonarCloud, and locked npm ci installs.",
            ],
            dataFlow: [
              "Payload validation and sanitization in /api/contact prior to dispatch.",
              "Transactional plain-text email delivery via Resend API.",
            ],
            deployment:
              "Continuous deployment on Vercel from protected main branch. Source: https://github.com/chilaJuan123/portfolio-juan-chila",
          },
        },
        {
          id: "pibbo",
          title: "Pibbo – Web Platform & Frontend Architecture",
          category: "Front-End Engineering",
          status: "Production",
          summary:
            "End-to-end landing page built for Pibbo, an all-in-one software startup enabling businesses to manage digital orders, online presence, and reporting with zero per-order commissions.",
          problem:
            "Clearly communicating a commission-free value proposition while structuring a scalable, responsive, and bilingual commercial web experience.",
          solution:
            "UX design and modular React + TypeScript implementation (hero, problem/solution blocks, comparison, pricing plans, and contact) featuring ES/EN internationalization, animations, and form validation under peer mentorship.",
          impact:
            "Solidified React best practices, clean component organization, and architectural judgment for scaling real-world frontend applications.",
          stack: ["React", "TypeScript", "Tailwind CSS", "i18n (ES/EN)", "Vercel"],
          architecture: {
            overview:
              "Component-based frontend architecture organized into reusable sections with native bilingual support and mobile-first responsiveness.",
            securityControls: [
              "Early-stage project built prior to applied cybersecurity training (baseline security controls).",
              "Initial client-side field validation on the contact form.",
              "Identified hardening roadmap: implement server-side validation/sanitization, anti-bot mitigation (honeypot), and strict CSP/HSTS headers.",
            ],
            dataFlow: [
              "Centralized content dictionaries enabling instant ES/EN locale switching.",
              "Controlled form state management with real-time user feedback.",
            ],
            deployment: "CContinuous deployment on Vercel (https://pibbo-client.vercel.app/lobby) with Git version control.",
          },
        },
        {
          id: "claro-churn-eda",
          title: "Exploratory Data Analysis (EDA) & Churn Modeling",
          category: "Data Science & Analytics",
          status: "Production",
          summary:
            "High-performance analytical pipeline in Python (Polars) and SQL for exploring large customer datasets and engineering features for early churn prediction.",
          problem:
            "Analyzing prepaid-to-postpaid migration behavior required processing millions of records efficiently to uncover early cancellation signals.",
          solution:
            "Controlled SQL data extraction paired with Exploratory Data Analysis (EDA) powered by Polars for high-speed cleansing, joins, and feature engineering.",
          impact:
            "Identified key churn risk indicators and delivered clean, structured datasets to train the predictive retention model.",
          stack: ["Python", "Polars", "SQL", "EDA", "Feature Engineering", "Machine Learning"],
          architecture: {
            overview:
              "High-throughput columnar analytical workflow built with Polars over structured extractions from enterprise SQL engines.",
            securityControls: [
              "Controlled data extraction adhering to strict corporate confidentiality policies.",
              "Referential integrity checks, null handling, and record deduplication.",
            ],
            dataFlow: [
              "Segmented historical customer extraction via optimized SQL queries.",
              "Vectorized processing, statistical profiling, and outlier detection with Polars.",
              "Predictive feature generation for postpaid churn risk scoring.",
            ],
            deployment: "Python analytical environment over enterprise infrastructure.",
          },
        },
        {
          id: "ensenad-lsc",
          title: "ENS3ÑAD-LSC (SEÑAS 3D)",
          category: "Full-Stack & 3D Web",
          status: "In Development",
          summary:
            "Interactive web platform for self-paced Colombian Sign Language (LSC) learning featuring multi-angle 3D avatars and practice modules.",
          problem:
            "Traditional 2D video tutorials obscure spatial depth and hand orientation required to accurately learn sign language.",
          solution:
            "Interactive web application structured under PMBOK practices enabling learners to rotate, pause, and practice basic signs with real-time 3D models.",
          impact:
            "Enhances visual accuracy for inclusive education through accessible browser-based interactive feedback.",
          stack: ["React", "TypeScript", "Next.js", "Three.js / 3D", "Tailwind CSS", "Git"],
          architecture: {
            overview:
              "Component-driven Front-End architecture integrating a browser 3D rendering engine with modular state management for progressive lessons.",
            securityControls: [
              "Strict route validation and input sanitization across practice modules.",
              "HTTP security headers and isolated media asset delivery.",
            ],
            dataFlow: [
              "Lazy loading of compressed 3D rigs and skeletal animations.",
              "Client-side lesson progress tracking and interactive assessment.",
            ],
            deployment: "Continuous deployment pipeline managed via GitHub.",
          },
        },
        {
          id: "apolo-12v",
          title: "Apolo 12V – Nesting Suite & E-Commerce",
          category: "Automation, Desktop & Web",
          status: "In Development",
          summary:
            "End-to-end software ecosystem for a custom epoxy-resin and LED Neon Flex studio: laser-cutting nesting tool + web store with smart area quoting.",
          problem:
            "MDF/acrylic sheet waste and manual surface-area calculations slowed down customer quotes and reduced production margins.",
          solution:
            "Built a Python/PySide6 desktop tool for automated silhouette nesting alongside a web platform for custom orders and dynamic pricing.",
          impact:
            "Maximized material yield per sheet and standardized production cost estimation.",
          stack: ["Python", "PySide6", "TypeScript", "PostgreSQL", "Docker", "REST APIs"],
          architecture: {
            overview:
              "Hybrid architecture pairing a computational geometry module in Python for part nesting with a PostgreSQL-backed REST API for catalog and order management.",
            securityControls: [
              "Strict MIME-type and file-size validation on customer artwork uploads.",
              "Parameterized SQL queries and JWT-based authentication.",
            ],
            dataFlow: [
              "Exact surface area computation (cm²) for automated resin and 12V LED estimation.",
              "Export of optimized vector layouts ready for laser cutting.",
            ],
            deployment: "Multi-container setup via Docker Compose for web services and database.",
          },
        },
      ],
    },
    experienceSection: {
      title: "Experience & Research",
      subtitle: "Combining enterprise software engineering, data analytics, and cybersecurity.",
      items: [
        {
          role: "Systems Engineering Intern – Software Development, Data & Automation",
          organization: "Claro Colombia (Comunicación Celular S.A. Comcel S.A.)",
          period: "February 2026 – August 2026",
          location: "Bogotá, Colombia",
          highlights: [
            "Developed Python software solutions and Power Automate workflows to automate internal operational processes, cutting execution times and minimizing manual errors.",
            "Designed and integrated optimized SQL queries and controlled extraction pipelines for large-scale datasets, ensuring data integrity and confidentiality.",
            "Executed exploratory data analysis (EDA) with Polars and feature preparation for an early churn predictive model.",
          ],
        },
        {
          role: "Cybersecurity Researcher – University Research Seedbed",
          organization: "Corporación Universitaria Minuto de Dios (UNIMINUTO)",
          period: "September 2024 – Present",
          location: "Bogotá, Colombia",
          highlights: [
            "Designing an SME-focused security assessment and pentesting methodology (PYMETS) integrating native AI platforms to automate basic web vulnerability detection (such as SQL injection) and server hardening.",
            "Presented poster research outcomes at the REDIS Academic Symposium (Bogotá, October 2026) on AI-Native Development Platforms.",
          ],
        },
      ],
    },
    skillsSection: {
      title: "Technical Stack",
      subtitle: "Core technologies and competencies organized by engineering domain.",
      categories: [
        {
          title: "Development & Architecture",
          items: [
            "Full-Stack Development (Front-End & Back-End)",
            "REST API Design & Implementation",
            "Web Application Architecture",
            "Security-by-Design & Data Integrity",
            "Vulnerability Auditing & Analysis",
            "Process Automation (ETL / Scripting)",
          ],
        },
        {
          title: "Languages & Frameworks",
          items: ["Python", "TypeScript", "JavaScript", "React", "Next.js", "FastAPI", "SQL", "HTML5 / CSS3"],
        },
        {
          title: "Databases & Analytics",
          items: ["PostgreSQL", "SQL Server", "MySQL", "Polars", "EDA", "Power BI", "Advanced Excel"],
        },
        {
          title: "Infrastructure & Tools",
          items: ["Git / GitHub", "Docker", "Linux", "Postman", "Power Automate", "Cursor / Claude / Copilot"],
        },
      ],
    },
    certificationsSection: {
      title: "Education & Certifications",
      educationTitle: "Formal Education",
      education: [
        {
          degree: "B.S. in Systems Engineering (10th / Final Semester)",
          institution: "Corporación Universitaria Minuto de Dios (UNIMINUTO)",
          period: "2026",
          status: "In Progress",
        },
        {
          degree: "English Language Program – Level B1.2",
          institution: "Centro Colombo Americano (Yes, Bogotá Program)",
          period: "2026",
          status: "Approved",
        },
      ],
      items: [
        {
          year: "2026",
          title: "Meta Full Stack Developer: Front-End & Back-End from Scratch",
          issuer: "Coursera",
          status: "In Progress",
        },
        {
          year: "2026",
          title: "Cybersecurity Fundamentals",
          issuer: "Cisco Networking Academy",
          status: "Certified",
        },
        {
          year: "2025",
          title: "Python Essentials 1",
          issuer: "Cisco Networking Academy",
          status: "Certified",
        },
        {
          year: "2025",
          title: "Git & GitHub",
          issuer: "Udemy",
          status: "Certified",
        },
        {
          year: "2023",
          title: "Linux Essentials",
          issuer: "Cisco Networking Academy",
          status: "Certified",
        },
      ],
    },
    contactSection: {
      title: "Let's Connect",
      subtitle:
        "Looking for an engineer who bridges Full-Stack development, data automation, and security-first thinking? Send a direct message.",
      nameLabel: "Full name",
      emailLabel: "Email address",
      messageLabel: "Message or opportunity details",
      submitBtn: "Send secure message",
      sendingBtn: "Validating & sending...",
      successMessage: "Message received successfully. I will get back to you shortly.",
      errorMessage: "Could not send message. Please check your inputs or email me directly.",
    },
    social: {
      github: "https://github.com/chilaJuan123",
      linkedin: "https://www.linkedin.com/in/juan-chila-rodriguez",
      email: "chilajuan2003@gmail.com",
      cvPath: "/docs/CV-Juan-Carlos-Chila-Rodriguez.pdf",
    },
  },
};