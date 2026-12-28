/*
 * All user-facing copy lives here so the language toggle can swap it in one
 * place. `es` is typed against `en`, so adding a key to English without a
 * Spanish counterpart is a compile error rather than a missing string at
 * runtime.
 */

export const en = {
  nav: {
    projects: "Projects",
    about: "About",
    cv: "CV",
    contact: "Contact",
  },
  langToggle: {
    label: "Change language",
    en: "EN",
    es: "ES",
  },
  hero: {
    badge: "Open to data analyst roles",
    name: "Jose Fernando Balda",
    tagline: "Data Analyst",
    intro:
      "Computer Science Engineer focused on financial risk. I turn public data from Ecuador's financial regulators into models and dashboards that flag problems before they happen.",
    viewWork: "See my projects",
    downloadCv: "Download CV",
    scrollHint: "Scroll to content",
  },
  common: {
    viewCode: "View code on GitHub",
    tableToggle: "Show data table",
    back: "Back to portfolio",
    roleLabel: "My role",
    toolsLabel: "Tools",
    next: "Want to talk about this project?",
    nextCta: "Get in touch",
    otherProject: "Next project",
  },
  featured: {
    eyebrow: "Main projects",
    title: "Financial risk with public data",
    intro:
      "Two projects on the same question, for the two halves of Ecuador's financial system: which institutions are heading for trouble, and how early can we tell?",
  },
  thesisFeature: {
    tag: "Undergraduate thesis · UEES · 2026",
    title: "Predicting bankruptcy of savings and credit cooperatives, 12 months ahead",
    summary:
      "Between 2018 and 2025, 51 cooperatives in Ecuador were forcibly liquidated and their members lost access to their savings overnight. I built an early-warning model on the regulator's public financial statements that flags that risk a year in advance, and a web portal that explains it in plain language.",
    kpiCooperatives: "cooperatives",
    kpiLiquidations: "forced liquidations",
    kpiMonths: "months of anticipation",
    kpiAuc: "AUC in cross-validation",
    ctaCase: "Read the case study",
    ctaPortal: "Try the live portal",
    portalLang: "in Spanish",
    imgAlt: "Screenshot of the Alerta Temprana COAC portal showing a cooperative's risk label",
  },
  dashboardFeature: {
    tag: "Personal project · 2026",
    title: "Risk dashboard for Ecuador's private banks",
    summary:
      "An end-to-end pipeline on the Superintendency of Banks' public reports: Python downloads them, PostgreSQL models and validates them, and a four-page Power BI dashboard tracks delinquency, coverage, liquidity, solvency and profitability for every bank, with alerts where loan quality is getting worse.",
    kpiBanks: "private banks, 2018–2026",
    kpiBalances: "account balances modelled",
    kpiRecalculated: "official ratios recalculated, 0 mismatches",
    kpiTests: "automated tests",
    ctaCase: "Read the case study",
    imgAlt: "Power BI dashboard, system summary page: six indicator cards, the delinquency trend since 2017 and each bank's share of the loan book",
  },
  pipeline: {
    source: "SB portal",
    ingest: "Python ingestion",
    staging: "Staging",
    star: "Star schema",
    quality: "Quality checks",
    views: "SQL views",
    powerbi: "Power BI",
  },
  stack: {
    eyebrow: "Toolkit",
    title: "Tools I work with",
    analysis: "Analysis & modeling",
    data: "Data & BI",
    dev: "Development",
  },
  projects: {
    eyebrow: "Other projects",
    title: "Before data",
    intro:
      "Before data I built web applications. It's why I can take an analysis all the way to a tool people actually use.",
    empty: "No projects available",
    featuredTag: "Full-stack web app",
    nene: {
      title: "Nene Cakes",
      summary:
        "Online store for a fictional artisan bakery in Guayaquil. A React and TypeScript front end on Firebase, with a live catalogue, user accounts, a cart that follows you across devices and a complete checkout flow.",
      features: [
        "Catalogue served from Cloud Firestore, grouped by category, with filters and loading states.",
        "Sign-in with email and password or with Google.",
        "Cart stored in the user's Firestore document, so it survives logging out and syncs across devices.",
        "Checkout with delivery details, payment-method instructions and Ecuadorian phone validation.",
      ],
      demoNote: "Demo project: the brand and products are fictional and no real payments are processed.",
      ctaSite: "Visit the site",
      imgAlt: "Nene Cakes home page: a dessert hero with links to the menu and custom orders",
    },
    alsoTitle: "Also",
  },
  about: {
    title: "About me",
    text: "I'm a Computer Science Engineer from Universidad Espíritu Santo (UEES, class of 2026) focused on data analysis and risk management. I work with public data from Ecuador's financial system: my thesis predicts, a year ahead, which savings and credit cooperatives are at risk of liquidation, and I built a PostgreSQL pipeline and a Power BI dashboard that tracks the risk of the private banks. During my internship at UEES I built Power BI reports and managed SQL queries for the Vice-Rectorate, and my web development background lets me take an analysis all the way to a tool anyone can use. I'm looking for opportunities as a data analyst.",
  },
  contactSection: {
    title: "Contact",
    text: "Looking for someone who can turn messy data into clear decisions? I'm open to data analyst roles and projects. Write to me through the form, by email or on LinkedIn.",
    cta: "Send me a message",
    emailPrefix: "or email me directly at",
  },
  contactPage: {
    back: "Back to portfolio",
    title: "Send me a message",
    subtitle:
      "Tell me a bit about the role or project and I'll get back to you by email.",
    notConnected: "This form isn't connected yet — please reach out directly instead:",
    successTitle: "Message sent — thank you!",
    successBody: "I'll reply to you by email as soon as I can.",
    sendAnother: "Send another message",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    message: "Message",
    messagePlaceholder: "Tell me about the role or project",
    errorPrefix: "Something went wrong sending that — please try again, or email",
    errorSuffix: "directly.",
    sending: "Sending…",
    submit: "Send message",
    subject: "New message from your portfolio",
  },
  caseStudy: {
    docTitle: "Cooperative bankruptcy risk, 12 months ahead — Jose Fernando Balda",
    eyebrow: "Undergraduate thesis · UEES · 2026",
    title: "Predicting bankruptcy risk in Ecuador's savings and credit cooperatives, 12 months ahead",
    subtitle:
      "A machine-learning early-warning model trained on SEPS public financial statements from 2018 to 2025, and a web portal that explains each cooperative's risk in plain language.",
    ctaPortal: "Open the live portal",
    portalLang: "in Spanish",
    roleValue: "Sole author: data collection, cleaning, modeling, validation and portal",
    articleLabel: "Article",
    articleValue: "Research article prepared for ICAT 2026 (Springer LNCS format)",
    problem: {
      title: "The problem",
      paragraphs: [
        "Savings and credit cooperatives (COACs) are how much of rural Ecuador gets access to credit. Between 2018 and 2025, 51 of them were forcibly liquidated by the regulator (SEPS), 43 of those in segments 4 and 5, the smallest. When that happens, members can't withdraw their savings from one day to the next.",
        "Earlier studies in Ecuador covered a single segment or a single province. This model covers all five segments and the whole country, and asks: can public financial statements tell us, a year in advance, which cooperatives are heading there?",
      ],
    },
    data: {
      title: "The data",
      paragraphs: [
        "Every monthly and quarterly financial statement and registry that SEPS published between December 2018 and December 2025: 13,207 quarterly observations of 578 cooperatives.",
        "Most of the work was making that data trustworthy. Some of the issues I found, documented and resolved:",
      ],
      issues: [
        "Segment 3 files labelled “December” actually contained June figures. The pipeline always reads the date declared inside the sheet, never the file name.",
        "The Segment 4 bulletin for December 2023 held a single cooperative instead of the usual 130–160.",
        "Segments 4 and 5 only publish 1- and 2-digit accounts, so non-performing loans can't be computed from the balance sheet. I validated an alternative route through the loan classification sheet: it matched the official total for 44 of 44 cooperatives, to the cent.",
        "Cooperatives change names between files, so every source was matched by tax ID (RUC).",
      ],
    },
    method: {
      title: "Method",
      steps: [
        {
          title: "Indicator panel",
          text: "Nine CAMELS-style ratios per cooperative and quarter, computed with SEPS's official formulas: delinquency, problem-loan coverage, non-productive assets, capital adequacy, net capitalisation, ROA, ROE, operating efficiency and liquidity.",
        },
        {
          title: "Target definition",
          text: "A quarter is “at risk” if the cooperative was liquidated and stopped reporting within the next four quarters (12 months): 185 observations, 1.4% of the panel. Mergers and absorptions don't count as failures.",
        },
        {
          title: "Variable selection",
          text: "The nine candidates were validated with an expert survey and reduced to five with LASSO, Ridge and Firth logistic regression (suited to rare events).",
        },
        {
          title: "Validation without leakage",
          text: "Cooperatives, not rows, were split 90/10, so none appears in both training and test. Tuning used 5-fold cross-validation grouped by cooperative, and test metrics carry bootstrap confidence intervals grouped by cooperative.",
        },
        {
          title: "Three models, one choice",
          text: "Logistic regression, Random Forest and XGBoost were trained the same way. Logistic regression became the main model: it caught the most at-risk quarters, had the best-calibrated probabilities (9.0% predicted vs 9.6% observed in the highest-risk group) and every coefficient can be explained.",
        },
      ],
    },
    results: {
      title: "Results",
      lead: "All three models separate future liquidations from the rest with an AUC of about 0.90 in cross-validation. Only 1.4% of observations are at risk, so I also report PR-AUC and the Brier score. The test set holds 5 liquidated cooperatives, which is why its intervals are wide.",
      headModel: "Model",
      headAucCv: "AUC (CV)",
      headAucTest: "AUC (test) · 95% CI",
      headPrAuc: "PR-AUC (test)",
      headBrier: "Brier",
      headSensitivity: "Sensitivity (test)",
      modelNames: {
        logit: "Logistic regression",
        random_forest: "Random Forest",
        xgboost: "XGBoost",
      },
      mainTag: "main",
      sensitivity:
        "At a 1.11% threshold, logistic regression catches 17 of the 20 at-risk quarters in the test set (85%) and correctly clears 77% of healthy ones.",
      prAuc:
        "Its test PR-AUC (0.24) is 15 times the 1.6% base rate: the model concentrates real risk in a small group of cooperatives.",
    },
    drivers: {
      title: "What drives the risk",
      lead: "The strongest signal by far is the share of assets that generate no income: one standard deviation more doubles the odds of liquidation (odds ratio 2.10). Losses (low ROE), negative equity and missing coverage data also push the risk up.",
      statAtRisk: "of assets were non-productive in the median cooperative during the 12 months before its liquidation",
      statRest: "for every other cooperative",
      chartTitle: "Odds ratio per standard deviation, with 95% confidence interval",
      chartNote: "Logistic regression. Above 1 raises the risk, below 1 lowers it. Log scale.",
      noEffect: "no effect",
      variables: {
        nonProductive: "Non-productive assets / total assets",
        coverageMissing: "No problem-loan coverage data",
        roeMissing: "ROE not computable (equity ≤ 0)",
        efficiency: "Operating expenses / assets",
        roe: "Return on equity (ROE)",
      },
    },
    anticipation: {
      title: "How far ahead?",
      text: "The AUC stays between 0.86 and 0.93 from 3 to 12 months before the liquidation, and only drops to 0.84 two years out, beyond the horizon the model was trained for. It is weakest in segment 5, the smallest cooperatives, whose financial statements are also the least detailed.",
      chartTitle: "Early detection: AUC by months before the liquidation",
      chartNote: "Logistic regression, cross-validation. 0.5 is a coin flip; 1 is perfect separation.",
      horizon: "model horizon",
      axisTitle: "Months before it stopped reporting",
      chance: "chance",
      monthsBefore: "months before",
      segmentTitle: "AUC by SEPS segment",
      segment: "Segment",
      segmentNote: "Segment 1 holds the largest cooperatives, segment 5 the smallest.",
    },
    portal: {
      title: "From model to product",
      text: "A model nobody can use protects no one. The thesis ends in a static web portal for people with no financial background who are about to deposit their savings in a cooperative.",
      bullets: [
        "Search a cooperative by name or tax ID and get one risk level for the next 12 months (low, watch or high), designed like the traffic-light labels on Ecuadorian food packaging.",
        "Each result is explained in words, variable by variable, against cooperatives of the same size.",
        "A simulator for anyone with the financial indicators, and a methodology section for anyone who wants to check the evidence.",
        "The three models run in the browser: no server, no database. The whole portal is a single HTML file.",
      ],
      dec2025: "Applied to December 2025: of 377 cooperatives, 345 low risk, 19 watch and 13 high.",
      cta: "Open the portal",
      imgAlt: "Alerta Temprana COAC portal: a cooperative's risk label, its risk over time and its indicators compared with similar cooperatives",
    },
    limits: {
      title: "Limitations",
      bullets: [
        "It's an academic estimate, not an official SEPS rating or investment advice.",
        "Liquidations are rare (1.4% of observations), so precision at the chosen threshold is low: it works as a screening tool, not a verdict.",
        "The test set has only 5 liquidated cooperatives, so its metrics have wide confidence intervals.",
        "Only cooperatives that reported between December 2018 and December 2025 are covered.",
      ],
    },
  },
  dashboardStudy: {
    docTitle: "Risk dashboard for Ecuador's private banks — Jose Fernando Balda",
    eyebrow: "Personal project · 2026",
    title: "Risk dashboard for Ecuador's private banks",
    subtitle:
      "A reproducible data pipeline on the Superintendency of Banks' public reports, from download to a four-page Power BI dashboard that follows the health of the 23 private banks month by month, from January 2018 to November 2026.",
    ctaPdf: "See the full dashboard (PDF)",
    roleValue: "Sole author: data engineering, SQL modelling, analysis and the Power BI dashboard",
    kpiBanks: "private banks",
    kpiBalances: "account balances in the model",
    kpiRecalculated: "official ratios recalculated with 0 mismatches",
    kpiTests: "automated tests (pytest)",
    goal: {
      title: "The goal",
      paragraphs: [
        "Every month the Superintendency of Banks (SB) publishes the financial statements of Ecuador's private banks, but as Excel files whose format changes over the years, with no simple way to follow one bank over time or compare it with its peers.",
        "I built the whole chain: a pipeline that downloads and validates the data, a PostgreSQL model that recalculates every indicator with the regulator's official formulas, and a Power BI dashboard that compares each bank with its size group and the system, and flags the segments where loan quality is getting worse.",
      ],
    },
    dashboard: {
      title: "The dashboard",
      lead: "Four pages, each chart titled with the question it answers. Data as of November 2026.",
      pages: {
        resumen: {
          tab: "Summary",
          title: "System summary",
          text: "Six headline indicators with their change over a year, the system's delinquency since 2017, who holds the loan book and how concentrated it is (HHI).",
        },
        calidad: {
          tab: "Loan quality",
          title: "Loan quality",
          text: "Delinquency by bank size, by segment and by bank, and an alert table for the segments whose delinquency rose three months in a row.",
        },
        rentabilidad: {
          tab: "Profitability",
          title: "Profitability and solvency",
          text: "The ROE ranking, system ROE and ROA on separate charts (their scales differ), each bank's solvency against the 9% requirement and the banks that keep reaching the top 3.",
        },
        comparador: {
          tab: "Comparator",
          title: "Bank comparator",
          text: "Pick a bank and an indicator and see it against its size group and the whole system. One bank at a time, so the blue line always means the same thing.",
        },
      },
      design:
        "Design rules: one Y axis per chart, never a dual axis, at most three coloured series plus grey for the system, and no total rows in tables of ratios (a column of percentages doesn't add up).",
      imgAlt: "Power BI dashboard page:",
      zoom: "Open full size",
    },
    findings: {
      title: "What the data shows",
      lead: "Five findings, with data as of November 2026.",
      items: [
        {
          value: "1.3–1.9×",
          text: "Small banks' delinquency compared with the large banks', at every year-end since 2018 (November 2026: 4.14% vs 2.98%). Mid-sized banks stayed below the large ones every time.",
        },
        {
          value: "62.0% → 65.3%",
          text: "The four largest banks' share of the loan book since December 2018. Concentration is rising: the HHI went from 1,328 to 1,397 for loans and from 1,377 to 1,514 for deposits. Guayaquil gained the most, +3.5 points.",
        },
        {
          value: "2.98%",
          text: "System delinquency, 0.22 points lower than a year earlier. It peaked at 4.07% in September 2020 and bottomed at 2.14% in December 2021. The cause of the peak isn't verified in this project, so I don't attribute one.",
        },
        {
          value: "80 of 119",
          text: "Months in which Citibank was among the three banks with the highest ROE. A bank with little equity distorts the ranking: Amibank's ROE reached −5,762% before its liquidation in 2025.",
        },
        {
          value: "8 banks",
          text: "With at least one segment whose delinquency rose three months in a row (11 alerts). Only Austro's total delinquency did (4.21%), driven by consumer loans. Without the size of the portfolio, a segment ranking misleads: Solidario's 100% mortgage delinquency is a $39 portfolio.",
        },
      ],
    },
    sources: {
      title: "The sources",
      items: [
        "Monthly financial bulletin: one ZIP per month since 2017, with file names that change several times over the period.",
        "Monthly series per bank: the whole history since 2003, harmonised to the current chart of accounts. The only downloadable source with capital adequacy.",
        "Regulatory capital report: behind a CAPTCHA, so it is downloaded by hand and registered with its hash.",
        "Technical Note 8: the official formulas for every indicator, with their account codes.",
      ],
      ingest:
        "The portal's file list isn't in its HTML: a SharePoint plugin loads it with JavaScript. The ingestion script replays those same requests, downloads each file without modifying it, records its SHA-256 in a manifest and never downloads again what hasn't changed.",
    },
    architecture: {
      title: "Architecture",
      lead: "PostgreSQL 18 in Docker, with Python only as the orchestrator: staging, a star schema, a quality schema and 10 analytical views that Power BI reads through a read-only user.",
      decisions: [
        "Wide to long: the Excel files have one column per month (287 of them); in long format they can be filtered and aggregated by date in SQL.",
        "The whole transformation runs in a single transaction: either the model is rebuilt completely, or nothing changes.",
        "A group's ratio is always the sum of numerators over the sum of denominators, with Technical Note 8's formulas, never an average of ratios.",
        "The Power BI model and its DAX measures are built by script and saved as a PBIP project, so the report lives in git like the rest of the code.",
      ],
    },
    quality: {
      title: "How I checked the numbers",
      lead: "Every figure in the dashboard can be traced back to the regulator's files, and was checked from the raw balances up to the final report:",
      findings: [
        "All 24,858 official ratios, recalculated from the balances with Technical Note 8's formulas, match the published values. That validates the formulas, the 281 accounts and the unit conversion at once.",
        "The sum of the banks matches the system total to the cent in 177,816 of 177,972 account-months. The differences fall in 11 months with SB restatements, all explained.",
        "Each quality rule has its decision recorded in the database: 9 are resolved by removing the value and 13 by keeping it, none by imputing. For example, 8,667 indicators the SB publishes as 0% when there is no portfolio to measure were removed: left in, Citibank would top a “lowest microcredit delinquency” ranking without lending a dollar.",
        "I found an error in the official April 2025 bulletin: in the liquidity row, values are shifted one column from Amibank onwards. The per-bank series has the right ones.",
        "A script runs 18 DAX queries against the Power BI model and compares them with the SQL views: all 18 match. For example, the combined delinquency of Pichincha and Produbanco is 3.23%; a simple average would wrongly give 3.14%.",
        "89 automated tests (pytest) on synthetic data, inside transactions that roll back, so they never touch the real database.",
      ],
    },
    limits: {
      title: "Limitations",
      bullets: [
        "Solvency can't be computed by size group: it needs regulatory capital and risk-weighted assets, which aren't in the series. It is shown per bank and for the system.",
        "ROE and ROA by group aren't computed: the SB builds them with each month's composition, and they couldn't be reproduced in 21–22 months per group.",
        "A few differences with the bulletins remain unexplained; they are recorded with their values instead of being forced to match.",
        "The alerts depend on a business rule I set: three consecutive rises of at least 0.01 points.",
        "Each run rebuilds everything (about 6 minutes), and the dashboard runs locally against PostgreSQL; it isn't published to the Power BI service.",
      ],
    },
  },
  footer: {
    builtWith: "Built with React, TypeScript and Tailwind CSS.",
  },
};

export type Translation = typeof en;

export const es: Translation = {
  nav: {
    projects: "Proyectos",
    about: "Sobre mí",
    cv: "CV",
    contact: "Contacto",
  },
  langToggle: {
    label: "Cambiar idioma",
    en: "EN",
    es: "ES",
  },
  hero: {
    badge: "Disponible para roles de análisis de datos",
    name: "Jose Fernando Balda",
    tagline: "Analista de Datos",
    intro:
      "Ingeniero en Ciencias de la Computación enfocado en riesgo financiero. Convierto los datos públicos de los reguladores financieros del Ecuador en modelos y tableros que anticipan los problemas antes de que ocurran.",
    viewWork: "Ver mis proyectos",
    downloadCv: "Descargar CV",
    scrollHint: "Desplázate al contenido",
  },
  common: {
    viewCode: "Ver código en GitHub",
    tableToggle: "Ver tabla de datos",
    back: "Volver al portafolio",
    roleLabel: "Mi rol",
    toolsLabel: "Herramientas",
    next: "¿Quieres conversar sobre este proyecto?",
    nextCta: "Contáctame",
    otherProject: "Siguiente proyecto",
  },
  featured: {
    eyebrow: "Proyectos principales",
    title: "Riesgo financiero con datos públicos",
    intro:
      "Dos proyectos sobre la misma pregunta, para las dos mitades del sistema financiero del Ecuador: qué entidades van camino a problemas y con cuánta anticipación podemos saberlo.",
  },
  thesisFeature: {
    tag: "Tesis de grado · UEES · 2026",
    title: "Predicción del riesgo de quiebra de cooperativas de ahorro y crédito, 12 meses antes",
    summary:
      "Entre 2018 y 2025 se liquidaron 51 cooperativas en el Ecuador y sus socios perdieron de un día a otro el acceso a sus ahorros. Construí un modelo de alerta temprana con los estados financieros públicos de la SEPS que identifica ese riesgo con un año de anticipación, y un portal web que lo explica en lenguaje sencillo.",
    kpiCooperatives: "cooperativas",
    kpiLiquidations: "liquidaciones forzosas",
    kpiMonths: "meses de anticipación",
    kpiAuc: "AUC en validación cruzada",
    ctaCase: "Leer el caso de estudio",
    ctaPortal: "Probar el portal",
    portalLang: "",
    imgAlt: "Captura del portal Alerta Temprana COAC con la etiqueta de riesgo de una cooperativa",
  },
  dashboardFeature: {
    tag: "Proyecto personal · 2026",
    title: "Dashboard de riesgo de la banca privada del Ecuador",
    summary:
      "Un pipeline de punta a punta sobre los reportes públicos de la Superintendencia de Bancos: Python los descarga, PostgreSQL los modela y valida, y un dashboard de cuatro páginas en Power BI sigue la morosidad, cobertura, liquidez, solvencia y rentabilidad de cada banco, con alertas donde la cartera se deteriora.",
    kpiBanks: "bancos privados, 2018–2026",
    kpiBalances: "saldos contables modelados",
    kpiRecalculated: "indicadores oficiales recalculados, 0 diferencias",
    kpiTests: "pruebas automatizadas",
    ctaCase: "Leer el caso de estudio",
    imgAlt: "Dashboard en Power BI, página de resumen del sistema: seis tarjetas de indicadores, la evolución de la morosidad desde 2017 y la cuota de cartera de cada banco",
  },
  pipeline: {
    source: "Portal SB",
    ingest: "Ingesta en Python",
    staging: "Staging",
    star: "Modelo en estrella",
    quality: "Controles de calidad",
    views: "Vistas SQL",
    powerbi: "Power BI",
  },
  stack: {
    eyebrow: "Herramientas",
    title: "Herramientas con las que trabajo",
    analysis: "Análisis y modelado",
    data: "Datos y BI",
    dev: "Desarrollo",
  },
  projects: {
    eyebrow: "Otros proyectos",
    title: "Antes de los datos",
    intro:
      "Antes de los datos construí aplicaciones web. Por eso puedo llevar un análisis hasta una herramienta que la gente realmente usa.",
    empty: "No hay proyectos disponibles",
    featuredTag: "Aplicación web full-stack",
    nene: {
      title: "Nene Cakes",
      summary:
        "Tienda en línea de una repostería artesanal ficticia de Guayaquil. Un front end en React y TypeScript sobre Firebase, con catálogo dinámico, cuentas de usuario, un carrito que te sigue entre dispositivos y un flujo de compra completo.",
      features: [
        "Catálogo servido desde Cloud Firestore, agrupado por categoría, con filtros y estados de carga.",
        "Inicio de sesión con correo y contraseña o con Google.",
        "Carrito guardado en el documento del usuario en Firestore: sobrevive al cierre de sesión y se sincroniza entre dispositivos.",
        "Checkout con datos de entrega, instrucciones por método de pago y validación de teléfonos ecuatorianos.",
      ],
      demoNote: "Proyecto demostrativo: la marca y los productos son ficticios y no se procesan pagos reales.",
      ctaSite: "Ver el sitio",
      imgAlt: "Página de inicio de Nene Cakes: portada de postres con enlaces al menú y a pedidos a medida",
    },
    alsoTitle: "También",
  },
  about: {
    title: "Sobre mí",
    text: "Soy Ingeniero en Ciencias de la Computación por la Universidad Espíritu Santo (UEES, promoción 2026) y me enfoco en el análisis de datos y la gestión de riesgo. Trabajo con datos públicos del sistema financiero ecuatoriano: en mi tesis predigo, con un año de anticipación, qué cooperativas de ahorro y crédito están en riesgo de liquidación, y construí un pipeline en PostgreSQL y un dashboard en Power BI que sigue el riesgo de los bancos privados. En mi pasantía en la UEES elaboré reportes en Power BI y gestioné consultas SQL para el Vicerrectorado, y mi experiencia en desarrollo web me permite llevar un análisis hasta una herramienta que cualquiera puede usar. Busco oportunidades como analista de datos.",
  },
  contactSection: {
    title: "Contacto",
    text: "¿Buscas a alguien que convierta datos desordenados en decisiones claras? Estoy disponible para roles y proyectos de análisis de datos. Escríbeme por el formulario, por correo o por LinkedIn.",
    cta: "Envíame un mensaje",
    emailPrefix: "o escríbeme directamente a",
  },
  contactPage: {
    back: "Volver al portafolio",
    title: "Envíame un mensaje",
    subtitle:
      "Cuéntame un poco sobre el puesto o proyecto y te responderé por correo.",
    notConnected: "Este formulario aún no está conectado — escríbeme directamente:",
    successTitle: "¡Mensaje enviado, gracias!",
    successBody: "Te responderé por correo lo antes posible.",
    sendAnother: "Enviar otro mensaje",
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    email: "Correo",
    emailPlaceholder: "tu@ejemplo.com",
    message: "Mensaje",
    messagePlaceholder: "Cuéntame sobre el puesto o proyecto",
    errorPrefix: "Algo salió mal al enviarlo — inténtalo de nuevo o escribe a",
    errorSuffix: "directamente.",
    sending: "Enviando…",
    submit: "Enviar mensaje",
    subject: "Nuevo mensaje desde tu portafolio",
  },
  caseStudy: {
    docTitle: "Riesgo de quiebra de cooperativas, 12 meses antes — Jose Fernando Balda",
    eyebrow: "Tesis de grado · UEES · 2026",
    title: "Predicción del riesgo de quiebra de cooperativas de ahorro y crédito del Ecuador, 12 meses antes",
    subtitle:
      "Un modelo de alerta temprana con machine learning, entrenado con los estados financieros públicos de la SEPS de 2018 a 2025, y un portal web que explica el riesgo de cada cooperativa en lenguaje sencillo.",
    ctaPortal: "Abrir el portal",
    portalLang: "",
    roleValue: "Autor único: recolección, limpieza, modelado, validación y portal",
    articleLabel: "Artículo",
    articleValue: "Artículo científico preparado para ICAT 2026 (formato Springer LNCS)",
    problem: {
      title: "El problema",
      paragraphs: [
        "Las cooperativas de ahorro y crédito (COAC) son la puerta al crédito de buena parte del Ecuador rural. Entre 2018 y 2025, la SEPS liquidó de forma forzosa a 51 de ellas, 43 en los segmentos 4 y 5, los más pequeños. Cuando eso ocurre, los socios no pueden retirar sus ahorros de un día para otro.",
        "Los estudios previos en el Ecuador analizaban un solo segmento o una sola provincia. Este modelo cubre los cinco segmentos y todo el país, y pregunta: ¿pueden los estados financieros públicos decirnos, con un año de anticipación, qué cooperativas van en esa dirección?",
      ],
    },
    data: {
      title: "Los datos",
      paragraphs: [
        "Todos los estados financieros mensuales y trimestrales y los catastros que la SEPS publicó entre diciembre de 2018 y diciembre de 2025: 13.207 observaciones trimestrales de 578 cooperativas.",
        "La mayor parte del trabajo fue volver confiables esos datos. Algunos de los problemas que encontré, documenté y resolví:",
      ],
      issues: [
        "Los archivos del Segmento 3 rotulados “Diciembre” contenían cifras de junio. El proceso siempre lee la fecha declarada dentro de la hoja, nunca el nombre del archivo.",
        "El boletín del Segmento 4 de diciembre de 2023 traía una sola cooperativa en lugar de las 130 a 160 habituales.",
        "Los segmentos 4 y 5 solo publican cuentas de 1 y 2 dígitos, así que la cartera improductiva no se puede calcular desde el balance. Validé una ruta alternativa con la hoja de clasificación de cartera: coincidió con el total oficial en 44 de 44 cooperativas, al centavo.",
        "Las cooperativas cambian de nombre entre archivos, así que todas las fuentes se cruzaron por RUC.",
      ],
    },
    method: {
      title: "Método",
      steps: [
        {
          title: "Panel de indicadores",
          text: "Nueve razones financieras tipo CAMELS por cooperativa y trimestre, con las fórmulas oficiales de la SEPS: morosidad, cobertura de cartera problemática, activos improductivos, suficiencia patrimonial, capitalización neta, ROA, ROE, eficiencia operativa y liquidez.",
        },
        {
          title: "Definición del evento",
          text: "Un trimestre está “en riesgo” si la cooperativa fue liquidada y dejó de reportar dentro de los cuatro trimestres siguientes (12 meses): 185 observaciones, el 1,4 % del panel. Las fusiones y absorciones no cuentan como quiebra.",
        },
        {
          title: "Selección de variables",
          text: "Los nueve indicadores candidatos se validaron con una encuesta a expertos y se redujeron a cinco con Lasso, Ridge y regresión logística de Firth (pensada para eventos raros).",
        },
        {
          title: "Validación sin fugas de información",
          text: "La partición 90/10 se hizo por cooperativas, no por filas, para que ninguna aparezca en entrenamiento y prueba a la vez. Los hiperparámetros se eligieron con validación cruzada de 5 particiones agrupadas por cooperativa, y las métricas de prueba llevan intervalos de confianza por bootstrap agrupado por cooperativa.",
        },
        {
          title: "Tres modelos, una elección",
          text: "Regresión logística, Random Forest y XGBoost se entrenaron de la misma forma. La regresión logística quedó como modelo principal: detectó más trimestres en riesgo, tuvo las probabilidades mejor calibradas (9,0 % predicho frente a 9,6 % observado en el grupo de mayor riesgo) y cada coeficiente se puede explicar.",
        },
      ],
    },
    results: {
      title: "Resultados",
      lead: "Los tres modelos distinguen las liquidaciones futuras del resto con un AUC cercano a 0,90 en validación cruzada. Solo el 1,4 % de las observaciones está en riesgo, así que además reporto PR-AUC y el puntaje de Brier. La muestra de prueba tiene 5 cooperativas liquidadas, por eso sus intervalos son amplios.",
      headModel: "Modelo",
      headAucCv: "AUC (VC)",
      headAucTest: "AUC (prueba) · IC 95%",
      headPrAuc: "PR-AUC (prueba)",
      headBrier: "Brier",
      headSensitivity: "Sensibilidad (prueba)",
      modelNames: {
        logit: "Regresión logística",
        random_forest: "Random Forest",
        xgboost: "XGBoost",
      },
      mainTag: "principal",
      sensitivity:
        "Con un umbral de 1,11 %, la regresión logística detecta 17 de los 20 trimestres en riesgo de la muestra de prueba (85 %) y descarta correctamente el 77 % de los casos sanos.",
      prAuc:
        "Su PR-AUC de prueba (0,24) es 15 veces la tasa base del 1,6 %: el modelo concentra el riesgo real en un grupo pequeño de cooperativas.",
    },
    drivers: {
      title: "Qué explica el riesgo",
      lead: "La señal más fuerte, por mucho, es la proporción de activos que no generan ingresos: una desviación estándar más duplica las probabilidades de liquidación (odds ratio de 2,10). Las pérdidas (ROE bajo), el patrimonio negativo y la falta de datos de cobertura también elevan el riesgo.",
      statAtRisk: "de los activos eran improductivos en la cooperativa mediana durante los 12 meses previos a su liquidación",
      statRest: "en el resto de cooperativas",
      chartTitle: "Odds ratio por desviación estándar, con intervalo de confianza del 95%",
      chartNote: "Regresión logística. Por encima de 1 sube el riesgo, por debajo lo reduce. Escala logarítmica.",
      noEffect: "sin efecto",
      variables: {
        nonProductive: "Activos improductivos / activos totales",
        coverageMissing: "Sin dato de cobertura de cartera problemática",
        roeMissing: "ROE no calculable (patrimonio ≤ 0)",
        efficiency: "Gastos operativos / activos",
        roe: "Rentabilidad sobre el patrimonio (ROE)",
      },
    },
    anticipation: {
      title: "¿Con cuánta anticipación?",
      text: "El AUC se mantiene entre 0,86 y 0,93 de 3 a 12 meses antes de la liquidación, y apenas baja a 0,84 a dos años, fuera del horizonte con el que se entrenó el modelo. Es más débil en el segmento 5, el de las cooperativas más pequeñas, que además publican los estados financieros menos detallados.",
      chartTitle: "Detección anticipada: AUC según los meses antes de la liquidación",
      chartNote: "Regresión logística, validación cruzada. 0,5 equivale a lanzar una moneda; 1 es una separación perfecta.",
      horizon: "horizonte del modelo",
      axisTitle: "Meses antes de dejar de reportar",
      chance: "azar",
      monthsBefore: "meses antes",
      segmentTitle: "AUC por segmento de la SEPS",
      segment: "Segmento",
      segmentNote: "El segmento 1 agrupa a las cooperativas más grandes y el 5 a las más pequeñas.",
    },
    portal: {
      title: "Del modelo al producto",
      text: "Un modelo que nadie puede usar no protege a nadie. La tesis termina en un portal web estático pensado para personas sin formación financiera que están por depositar sus ahorros en una cooperativa.",
      bullets: [
        "Busca una cooperativa por nombre o RUC y obtén un solo nivel de riesgo para los próximos 12 meses (bajo, vigilancia o alto), diseñado como la etiqueta de semáforo de los alimentos.",
        "Cada resultado se explica en palabras, variable por variable, frente a cooperativas del mismo tamaño.",
        "Un simulador para quien tiene los indicadores financieros y una sección de metodología para quien quiera revisar la evidencia.",
        "Los tres modelos corren en el navegador: sin servidor ni base de datos. Todo el portal es un solo archivo HTML.",
      ],
      dec2025: "Aplicado a diciembre de 2025: de 377 cooperativas, 345 en riesgo bajo, 19 en vigilancia y 13 en riesgo alto.",
      cta: "Abrir el portal",
      imgAlt: "Portal Alerta Temprana COAC: etiqueta de riesgo de una cooperativa, su evolución y sus indicadores frente a cooperativas similares",
    },
    limits: {
      title: "Limitaciones",
      bullets: [
        "Es una estimación académica, no una calificación oficial de la SEPS ni un consejo de inversión.",
        "Las liquidaciones son raras (1,4 % de las observaciones), así que la precisión con el umbral elegido es baja: sirve para priorizar revisiones, no como veredicto.",
        "La muestra de prueba tiene solo 5 cooperativas liquidadas, así que sus métricas tienen intervalos de confianza amplios.",
        "Solo cubre cooperativas que reportaron entre diciembre de 2018 y diciembre de 2025.",
      ],
    },
  },
  dashboardStudy: {
    docTitle: "Dashboard de riesgo de la banca privada del Ecuador — Jose Fernando Balda",
    eyebrow: "Proyecto personal · 2026",
    title: "Dashboard de riesgo de la banca privada del Ecuador",
    subtitle:
      "Un pipeline de datos reproducible sobre los reportes públicos de la Superintendencia de Bancos, desde la descarga hasta un dashboard de cuatro páginas en Power BI que sigue la salud de los 23 bancos privados mes a mes, de enero de 2018 a noviembre de 2026.",
    ctaPdf: "Ver el dashboard completo (PDF)",
    roleValue: "Autor único: ingeniería de datos, modelado en SQL, análisis y el dashboard en Power BI",
    kpiBanks: "bancos privados",
    kpiBalances: "saldos contables en el modelo",
    kpiRecalculated: "indicadores oficiales recalculados con 0 diferencias",
    kpiTests: "pruebas automatizadas (pytest)",
    goal: {
      title: "El objetivo",
      paragraphs: [
        "Cada mes la Superintendencia de Bancos (SB) publica los estados financieros de los bancos privados del Ecuador, pero en archivos de Excel cuyo formato cambia con los años y sin una forma sencilla de seguir a un banco en el tiempo ni de compararlo con sus pares.",
        "Construí toda la cadena: un pipeline que descarga y valida los datos, un modelo en PostgreSQL que recalcula cada indicador con las fórmulas oficiales del regulador y un dashboard en Power BI que compara a cada banco con su grupo de tamaño y con el sistema, y señala los segmentos donde la cartera se está deteriorando.",
      ],
    },
    dashboard: {
      title: "El dashboard",
      lead: "Cuatro páginas, y cada gráfico lleva como título la pregunta que responde. Datos a noviembre de 2026.",
      pages: {
        resumen: {
          tab: "Resumen",
          title: "Resumen del sistema",
          text: "Seis indicadores principales con su variación en un año, la morosidad del sistema desde 2017, quién tiene la cartera y qué tan concentrada está (índice HHI).",
        },
        calidad: {
          tab: "Cartera",
          title: "Calidad de cartera",
          text: "La morosidad por tamaño de banco, por segmento y por banco, y una tabla de alertas con los segmentos cuya morosidad subió tres meses seguidos.",
        },
        rentabilidad: {
          tab: "Rentabilidad",
          title: "Rentabilidad y solvencia",
          text: "El ranking de ROE, el ROE y el ROA del sistema en gráficos separados (sus escalas son distintas), la solvencia de cada banco frente al 9 % exigido y los bancos que repiten en el top 3.",
        },
        comparador: {
          tab: "Comparador",
          title: "Comparador de bancos",
          text: "Eliges un banco y un indicador y lo ves frente a su grupo de tamaño y a todo el sistema. Un banco a la vez, para que la línea azul siempre signifique lo mismo.",
        },
      },
      design:
        "Reglas de diseño: un solo eje Y por gráfico, nunca doble eje, como máximo tres series de color más el gris del sistema, y sin filas de totales en tablas de ratios (una columna de porcentajes no se suma).",
      imgAlt: "Página del dashboard en Power BI:",
      zoom: "Abrir en tamaño completo",
    },
    findings: {
      title: "Qué muestran los datos",
      lead: "Cinco hallazgos, con datos a noviembre de 2026.",
      items: [
        {
          value: "1,3–1,9×",
          text: "La morosidad de los bancos pequeños frente a la de los grandes, en cada cierre de año desde 2018 (noviembre de 2026: 4,14 % frente a 2,98 %). Los medianos estuvieron por debajo de los grandes en todos los cierres.",
        },
        {
          value: "62,0 % → 65,3 %",
          text: "La cuota de cartera de los cuatro bancos más grandes desde diciembre de 2018. La banca se concentra: el HHI subió de 1.328 a 1.397 en cartera y de 1.377 a 1.514 en depósitos. Guayaquil fue el que más ganó: +3,5 puntos.",
        },
        {
          value: "2,98 %",
          text: "La morosidad del sistema, 0,22 puntos menos que hace un año. Su máximo fue 4,07 % en septiembre de 2020 y su mínimo, 2,14 % en diciembre de 2021. La causa del pico no está verificada en este proyecto, así que no se la atribuyo a nada.",
        },
        {
          value: "80 de 119",
          text: "Meses en los que Citibank estuvo entre los tres bancos con mayor ROE. Un banco con poco patrimonio distorsiona el ranking: el ROE de Amibank llegó a −5.762 % antes de su liquidación en 2025.",
        },
        {
          value: "8 bancos",
          text: "Con al menos un segmento cuya morosidad subió tres meses seguidos (11 alertas). Solo en Austro subió la morosidad total (4,21 %), arrastrada por consumo. Sin el tamaño de la cartera, un ranking por segmento engaña: el 100 % de morosidad inmobiliaria de Solidario corresponde a una cartera de 39 USD.",
        },
      ],
    },
    sources: {
      title: "Las fuentes",
      items: [
        "Boletín financiero mensual: un ZIP por mes desde 2017, con nombres de archivo que cambian varias veces en el periodo.",
        "Series mensuales por banco: toda la historia desde 2003, homologada al catálogo de cuentas vigente. Es la única fuente descargable con la solvencia.",
        "Reporte de patrimonio técnico: protegido con CAPTCHA, así que se descarga a mano y se registra con su hash.",
        "Nota Técnica 8: las fórmulas oficiales de cada indicador, con sus códigos de cuenta.",
      ],
      ingest:
        "La lista de archivos del portal no está en su HTML: la carga un plugin de SharePoint con JavaScript. El script de ingesta reproduce esas mismas peticiones, descarga cada archivo sin modificarlo, guarda su huella SHA-256 en un manifiesto y no vuelve a bajar lo que no cambió.",
    },
    architecture: {
      title: "Arquitectura",
      lead: "PostgreSQL 18 en Docker, con Python solo como orquestador: staging, un modelo en estrella, un esquema de calidad y 10 vistas analíticas que Power BI lee con un usuario de solo lectura.",
      decisions: [
        "De formato ancho a largo: los Excel traen una columna por mes (287 en total); en formato largo se pueden filtrar y agregar por fecha en SQL.",
        "Toda la transformación corre en una sola transacción: o se reconstruye el modelo completo, o no cambia nada.",
        "El ratio de un grupo es siempre la suma de numeradores sobre la suma de denominadores, con las fórmulas de la Nota Técnica 8, nunca un promedio de ratios.",
        "El modelo de Power BI y sus medidas DAX se construyen por script y se guardan como proyecto PBIP, así el informe vive en git como el resto del código.",
      ],
    },
    quality: {
      title: "Cómo comprobé los números",
      lead: "Cada cifra del dashboard se puede rastrear hasta los archivos del regulador, y se comprobó desde los saldos contables hasta el informe final:",
      findings: [
        "Los 24.858 indicadores oficiales, recalculados desde los saldos con las fórmulas de la Nota Técnica 8, coinciden con los publicados. Eso valida a la vez las fórmulas, las 281 cuentas y la conversión de unidades.",
        "La suma de los bancos cuadra al centavo con el total del sistema en 177.816 de 177.972 cuenta-mes. Las diferencias caen en 11 meses con reexpresiones de la SB, todas explicadas.",
        "Cada regla de calidad tiene su decisión registrada en la base: 9 se resuelven eliminando el dato y 13 dejándolo, ninguna imputando. Por ejemplo, se eliminaron 8.667 indicadores que la SB publica como 0 % cuando no hay cartera que medir: si se quedaban, Citibank encabezaría un ranking de “menor morosidad en microcrédito” sin haber prestado un dólar.",
        "Encontré un error en el boletín oficial de abril de 2025: en la fila de liquidez, los valores están corridos una columna desde Amibank. La serie por banco tiene los correctos.",
        "Un script ejecuta 18 consultas DAX contra el modelo de Power BI y las compara con las vistas SQL: coinciden las 18. Por ejemplo, la morosidad conjunta de Pichincha y Produbanco es 3,23 %; un promedio simple daría, mal, 3,14 %.",
        "89 pruebas automatizadas (pytest) con datos sintéticos, dentro de transacciones que se deshacen, para no tocar nunca la base real.",
      ],
    },
    limits: {
      title: "Limitaciones",
      bullets: [
        "La solvencia no se puede calcular por grupo de tamaño: necesita patrimonio técnico y activos ponderados por riesgo, que no están en las series. Se muestra por banco y del sistema.",
        "El ROE y el ROA por grupo no se calculan: la SB los arma con la composición de cada mes y en 21–22 meses por grupo no se pudieron reproducir.",
        "Quedan algunas diferencias sin explicar contra los boletines; están registradas con sus valores en vez de forzarlas a cuadrar.",
        "Las alertas dependen de una regla de negocio fijada por mí: tres alzas seguidas de al menos 0,01 puntos.",
        "Cada corrida reconstruye todo (unos 6 minutos) y el dashboard funciona en local contra PostgreSQL; no está publicado en el servicio de Power BI.",
      ],
    },
  },
  footer: {
    builtWith: "Hecho con React, TypeScript y Tailwind CSS.",
  },
};

export const translations = { en, es };

export type Language = keyof typeof translations;
