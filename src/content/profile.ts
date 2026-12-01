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
            "Ponencia seleccionada en congresos académicos de Ciberseguridad, IA y Blockchain, incluyendo el Encuentro Académico REDIS (Bogotá, 2026).",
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
        {
          id: "claro-automation",
          title: "Automatización Operativa & Analítica de Churn",
          category: "Ingeniería de Datos & Automatización",
          status: "En Producción",
          summary:
            "Suite de flujos automatizados en Python/Power Automate y pipeline analítico en SQL para la gestión masiva de registros y modelado predictivo de retención.",
          problem:
            "Procesos operativos repetitivos sobre grandes volúmenes de registros generaban cuellos de botella y riesgo de error humano en reportes críticos.",
          solution:
            "Automatización de tres flujos operativos de punta a punta, extracción controlada desde SQL y análisis exploratorio (EDA) para alimentar un modelo predictivo de churn.",
          impact:
            "Reducción significativa en tiempos de ejecución operativa, trazabilidad total de datos y soporte directo a decisiones comerciales con Power BI.",
          stack: ["Python", "Pandas", "SQL", "Power Automate", "Power BI", "Machine Learning"],
          architecture: {
            overview:
              "Pipeline ETL automatizado que extrae, valida y transforma registros corporativos desde motores SQL hacia tableros ejecutivos y datasets de entrenamiento.",
            securityControls: [
              "Extracción controlada bajo lineamientos estrictos de confidencialidad corporativa.",
              "Validación de integridad, deduplicación y trazabilidad en cada etapa de carga.",
            ],
            dataFlow: [
              "Ingesta y limpieza automatizada con scripts en Python y Power Automate.",
              "Ingeniería de características y EDA para estimación de riesgo de migración pospago.",
              "Visualización de KPIs operativos en Power BI.",
            ],
            deployment: "Ejecución programada en entorno empresarial Windows/SQL Server.",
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
            "Participé en análisis exploratorio de datos (EDA) y preparación de información para un modelo predictivo de churn, además de construir tableros de seguimiento en Power BI.",
          ],
        },
        {
          role: "Investigador en Ciberseguridad – Semillero de Investigación",
          organization: "Corporación Universitaria Minuto de Dios (UNIMINUTO)",
          period: "Septiembre 2024 – Actualidad",
          location: "Bogotá, Colombia",
          highlights: [
            "Diseño una metodología de evaluación de seguridad y pentesting para PYMES (PYMETS) que integra plataformas de IA nativas para automatizar la detección básica de vulnerabilidades web (como inyección SQL) y el endurecimiento de servidores.",
            "Presenté resultados de investigación en congresos académicos de Ciberseguridad, IA y Blockchain, incluyendo el Encuentro Académico REDIS (Bogotá, octubre 2026).",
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
          items: ["Python", "TypeScript", "JavaScript", "React", "Next.js", "PHP", "SQL", "HTML5 / CSS3"],
        },
        {
          title: "Bases de Datos y Analítica",
          items: ["PostgreSQL", "SQL Server", "MySQL", "Power BI", "Pandas", "Excel Avanzado", "EDA"],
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
            "Selected speaker at Cybersecurity, AI, and Blockchain academic conferences, including the REDIS Academic Symposium (Bogotá, 2026).",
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
        {
          id: "claro-automation",
          title: "Enterprise Process Automation & Churn Analytics",
          category: "Data Engineering & Automation",
          status: "Production",
          summary:
            "Automated workflows in Python/Power Automate and SQL data pipelines supporting high-volume record management and predictive churn modeling.",
          problem:
            "Repetitive manual operations across massive customer datasets created bottlenecks and human-error risks in critical reporting.",
          solution:
            "Automated three end-to-end operational workflows, engineered controlled SQL extractions, and performed EDA for a postpaid migration churn model.",
          impact:
            "Significant reduction in operational turnaround times, full data traceability, and executive decision support via Power BI.",
          stack: ["Python", "Pandas", "SQL", "Power Automate", "Power BI", "Machine Learning"],
          architecture: {
            overview:
              "Automated ETL pipeline extracting, validating, and transforming corporate records from SQL engines into executive dashboards and ML training datasets.",
            securityControls: [
              "Controlled data extraction adhering to strict corporate confidentiality policies.",
              "Automated integrity checks, deduplication, and audit logging across stages.",
            ],
            dataFlow: [
              "Scheduled ingestion and cleansing via Python scripts and Power Automate.",
              "Feature engineering and EDA for postpaid churn risk scoring.",
              "Real-time KPI visualization in Power BI.",
            ],
            deployment: "Scheduled enterprise execution over Windows / SQL Server environments.",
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
            "Executed exploratory data analysis (EDA) and data preparation for a predictive churn model while building Power BI dashboards for business tracking.",
          ],
        },
        {
          role: "Cybersecurity Researcher – University Research Seedbed",
          organization: "Corporación Universitaria Minuto de Dios (UNIMINUTO)",
          period: "September 2024 – Present",
          location: "Bogotá, Colombia",
          highlights: [
            "Designing an SME-focused security assessment and pentesting methodology (PYMETS) integrating native AI platforms to automate basic web vulnerability detection (such as SQL injection) and server hardening.",
            "Presented research outcomes at Cybersecurity, AI, and Blockchain conferences, including the REDIS Academic Symposium (Bogotá, October 2026).",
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
          items: ["Python", "TypeScript", "JavaScript", "React", "Next.js", "PHP", "SQL", "HTML5 / CSS3"],
        },
        {
          title: "Databases & Analytics",
          items: ["PostgreSQL", "SQL Server", "MySQL", "Power BI", "Pandas", "Advanced Excel", "EDA"],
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