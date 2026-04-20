export type Language = "en" | "fr";

export interface Service {
  title: string;
  detail: string;
}
export interface Product {
  name: string;
  desc: string;
  spec: string;
  longDesc: string;
}
export interface FAQItem {
  q: string;
  a: string;
}

// NEW: Define the structure for About and Sectors to satisfy the compiler
export interface AboutContent {
  title: string;
  text: string;
  mission: string;
}

export interface Sector {
  name: string;
  icon: string;
}

export interface TranslationContent {
  nav: {
    products: string;
    services: string;
    sectors: string;
    company: string;
    contact: string;
  };
  hero: { title: string; subtitle: string; lead: string };
  stats: { label: string; value: string }[];
  products: { title: string; items: Product[] };
  services: { title: string; list: Service[] };
  sectors: { title: string; list: Sector[] }; // Added this
  process: { title: string; steps: { label: string; desc: string }[] };
  logistics: { title: string; text: string };
  about: AboutContent; // Added this (This is what caused the Vercel error)
  faq: { title: string; items: FAQItem[] };
  contact: {
    title: string;
    cta: string;
    office: string;
    availability: string;
    email: string;
  };
  rights: string;
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      products: "Systems",
      services: "Solutions",
      sectors: "Sectors",
      company: "Company",
      contact: "Inquiry",
    },
    hero: {
      title: "Engineered for Extremes",
      subtitle: "The Physical Standard for High-Performance Computing.",
      lead: "Aura Systems delivers mission-critical hardware architectures. We build the components that cannot afford to fail.",
    },
    stats: [
      { label: "Precision Latency", value: "0.2ms" },
      { label: "Global Deployments", value: "14k+" },
      { label: "MTBF Rating", value: "50y" },
    ],
    products: {
      title: "Hardware Portfolio",
      items: [
        {
          name: "Apex-1 Controller",
          spec: "Neural-Link v4",
          desc: "Industrial automation controller.",
          longDesc:
            "Integrated NPU optimized for sub-millisecond feedback loops.",
        },
        {
          name: "Core-Unit 9",
          spec: "Edge-Compute",
          desc: "Ruggedized modular node.",
          longDesc:
            "Designed for high-vibration environments with data-center grade power.",
        },
        {
          name: "Titan Heat Sink",
          spec: "Thermal-X",
          desc: "Vapor-chamber cooling.",
          longDesc:
            "Zero-maintenance passive system dissipating up to 250W TDP.",
        },
      ],
    },
    services: {
      title: "Core Capabilities",
      list: [
        {
          title: "Co-Design",
          detail:
            "Simultaneous optimization of kernel and silicon for max efficiency.",
        },
        {
          title: "PCB Engineering",
          detail:
            "HDI and high-speed digital board design with internal simulation labs.",
        },
        {
          title: "Stress Testing",
          detail:
            "Rigorous thermal cycling and vibration analysis for every prototype.",
        },
      ],
    },
    sectors: {
      title: "Industry Verticals",
      list: [
        { name: "Aerospace", icon: "01" },
        { name: "Autonomous Robotics", icon: "02" },
        { name: "Semiconductors", icon: "03" },
        { name: "Deep Sea Exploration", icon: "04" },
      ],
    },
    process: {
      title: "Development Lifecycle",
      steps: [
        {
          label: "Briefing",
          desc: "Technical requirement gathering and feasibility study.",
        },
        {
          label: "Design",
          desc: "Architectural mapping and schematic development.",
        },
        {
          label: "Prototype",
          desc: "In-house manufacturing and environmental stress testing.",
        },
        {
          label: "Deployment",
          desc: "Global logistics and field application engineering support.",
        },
      ],
    },
    about: {
      title: "The Firm",
      text: "Aura Systems was established to provide a physical foundation for the digital world.",
      mission:
        "We believe that software is only as powerful as the hardware it inhabits. Our mission is to push the boundaries of material science to support the next era of AI.",
    },
    logistics: {
      title: "Global Supply Chain",
      text: "Our facilities in Lyon and San Jose are ISO 9001 certified, ensuring project continuity regardless of geopolitical shifts.",
    },
    faq: {
      title: "Technical FAQ",
      items: [
        {
          q: "Certifications?",
          a: "CE, FCC, RoHS, and MIL-STD-810H compliant.",
        },
        {
          q: "Custom Silicon?",
          a: "End-to-end ASIC design for industrial partners.",
        },
        {
          q: "Security?",
          a: "Secure Supply Chain (SSC) with hardware anti-tamper.",
        },
        {
          q: "Lead Times?",
          a: "10 days for stock; 12-16 weeks for custom engineering.",
        },
      ],
    },
    contact: {
      title: "Inquiry",
      cta: "Initialize Technical Brief",
      office: "San Francisco / Paris / Tokyo",
      availability: "Engineering team available for Q4 2026 intake.",
      email: "solutions@aurasystems.com",
    },
    rights: "© 2026 Aura Systems. ISO Certified Hardware Manufacturer.",
  },
  fr: {
    nav: {
      products: "Systèmes",
      services: "Solutions",
      sectors: "Secteurs",
      company: "Entreprise",
      contact: "Contact",
    },
    hero: {
      title: "Conçu pour l'Extrême",
      subtitle: "Le Standard Physique pour l'Informatique Haute Performance.",
      lead: "Aura Systems livre des architectures matérielles critiques. Nous construisons les composants qui n'ont pas le droit à l'erreur.",
    },
    stats: [
      { label: "Latence de Précision", value: "0,2ms" },
      { label: "Déploiements Mondiaux", value: "14k+" },
      { label: "Évaluation MTBF", value: "50 ans" },
    ],
    products: {
      title: "Catalogue Matériel",
      items: [
        {
          name: "Contrôleur Apex-1",
          spec: "Neural-Link v4",
          desc: "Contrôleur d'automatisation.",
          longDesc:
            "NPU intégré optimisé pour les boucles de rétroaction ultra-rapides.",
        },
        {
          name: "Core-Unit 9",
          spec: "Edge-Compute",
          desc: "Nœud modulaire durci.",
          longDesc:
            "Conçu pour les fortes vibrations avec une puissance de classe centre de données.",
        },
        {
          name: "Titan Heat Sink",
          spec: "Thermal-X",
          desc: "Refroidissement vapeur.",
          longDesc: "Système passif sans entretien dissipant jusqu'à 250W TDP.",
        },
      ],
    },
    services: {
      title: "Capacités de Base",
      list: [
        {
          title: "Co-Conception Matériel-Logiciel",
          detail: "Optimisation simultanée du noyau et du silicium.",
        },
        {
          title: "Ingénierie PCB",
          detail: "Conception HDI avec laboratoires de simulation interne.",
        },
        {
          title: "Tests de Stress",
          detail: "Cycles thermiques et analyses de vibrations rigoureux.",
        },
      ],
    },
    sectors: {
      title: "Secteurs Industriels",
      list: [
        { name: "Aérospatial", icon: "01" },
        { name: "Robotique Autonome", icon: "02" },
        { name: "Semi-conducteurs", icon: "03" },
        { name: "Exploration Sous-Marine", icon: "04" },
      ],
    },
    process: {
      title: "Cycle de Développement",
      steps: [
        {
          label: "Briefing",
          desc: "Collecte des exigences techniques et étude de faisabilité.",
        },
        {
          label: "Design",
          desc: "Cartographie architecturale et développement de schémas.",
        },
        {
          label: "Prototype",
          desc: "Fabrication interne et tests de stress environnementaux.",
        },
        {
          label: "Déploiement",
          desc: "Logistique mondiale et support ingénierie terrain.",
        },
      ],
    },
    about: {
      title: "L'Agence",
      text: "Aura Systems a été créée pour fournir une fondation physique au monde numérique.",
      mission:
        "Notre mission est de repousser les limites de la science des matériaux pour soutenir la prochaine ère de l'IA.",
    },
    logistics: {
      title: "Chaîne Logistique",
      text: "Nos usines de Lyon et San Jose sont certifiées ISO 9001, garantissant la continuité des projets.",
    },
    faq: {
      title: "FAQ Technique",
      items: [
        { q: "Certifications ?", a: "Conforme CE, FCC, RoHS et MIL-STD-810H." },
        {
          q: "Silicium sur Mesure ?",
          a: "Conception ASIC de bout en bout pour partenaires.",
        },
        {
          q: "Sécurité ?",
          a: "Chaîne logistique sécurisée avec anti-altération matériel.",
        },
        {
          q: "Délais ?",
          a: "10 jours pour le stock ; 12-16 semaines pour le sur-mesure.",
        },
      ],
    },
    contact: {
      title: "Contact",
      cta: "Lancer le Brief Technique",
      office: "San Francisco / Paris / Tokyo",
      availability: "Ingénierie disponible pour le T4 2026.",
      email: "solutions@aurasystems.com",
    },
    rights: "© 2026 Aura Systems. Fabricant certifié ISO.",
  },
};
