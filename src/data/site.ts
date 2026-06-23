import kbsConstruct from "@/assets/project-kbsconstruct.jpg";
import kbsAfrique from "@/assets/project-kbsafrique.jpg";
import keinaSite from "@/assets/project-keinagroup.jpg";
import aniekSite from "@/assets/project-aniekgroup.jpg";

import emefa1 from "@/assets/emefa/1.webp";
import emefa2 from "@/assets/emefa/2.webp";
import emefa3 from "@/assets/emefa/3.webp";
import emefa4 from "@/assets/emefa/4.webp";
import emefa5 from "@/assets/emefa/5.webp";
import emefa6 from "@/assets/emefa/6.webp";

import anuba7 from "@/assets/anuba/7.webp";
import anuba8 from "@/assets/anuba/8.webp";
import anuba9 from "@/assets/anuba/9.webp";
import anuba10 from "@/assets/anuba/10.webp";

export type Project = {
  id: number;
  title: string;
  category: "Web" | "Mobile" | "Enterprise";
  tech: string[];
  image: string;
  /** Optional image gallery shown in the project modal as a carousel. */
  gallery?: string[];
  description: string;
  features: string[];
  url?: string;
};

const emefaGallery = [emefa1, emefa2, emefa3, emefa4, emefa5, emefa6];
const anubaGallery = [anuba7, anuba8, anuba9, anuba10];

export const projects: Project[] = [
  {
    id: 1,
    title: "EMEFA",
    category: "Mobile",
    tech: ["Flutter", "Android", "Play Store"],
    image: emefa1,
    gallery: emefaGallery,
    description:
      "Emefa est l'application qui simplifie vos courses et vos commandes de pièces de rechange. En quelques clics prenez une photo de la pièce mécanique à remplacer, ajoutez les informations essentielles et validez votre commande. Plus besoin de perdre du temps : vos achats sont organisés, suivis et traités en toute confiance.",
    features: [
      "Commande par photo en 1 clic",
      "Saisie rapide des références",
      "Suivi de commandes",
      "Disponible sur Play Store",
    ],
    url: "https://play.google.com/store/search?q=emefa&c=apps",
  },
  {
    id: 2,
    title: "ANUBA",
    category: "Mobile",
    tech: ["Flutter", "Android", "Play Store"],
    image: anuba7,
    gallery: anubaGallery,
    description:
      "Anuba est une application mobile innovante développée avec Flutter, conçue pour simplifier et accélérer la commande de pièces de rechange mécaniques. Pensée pour les professionnels comme pour les particuliers, elle permet de passer commande en quelques étapes simples : prenez une photo de la pièce, renseignez les informations essentielles, et envoyez le tout directement depuis votre smartphone.",
    features: [
      "Développée en Flutter",
      "Commande en quelques étapes",
      "Capture photo intégrée",
      "Pensée pour pros & particuliers",
    ],
    url: "https://play.google.com/store/search?q=anuba&c=apps",
  },
  {
    id: 3,
    title: "KBS Construct",
    category: "Web",
    tech: ["Web", "Responsive", "SEO"],
    image: kbsConstruct,
    gallery: [kbsConstruct],
    description:
      "KBS-Construct est une entreprise spécialisée en sécurité incendie et travaux industriels, avec 9 ans d'expérience. Elle intervient dans l'installation de systèmes incendie, la fourniture d'équipements de protection, la formation, l'étude de projets industriels et la tuyauterie pétrochimique. Certifiée VCA deux étoiles, elle garantit le respect des normes de sécurité, de santé et d'environnement.",
    features: [
      "Sécurité incendie",
      "Travaux industriels",
      "Certifiée VCA**",
      "9 ans d'expérience",
    ],
    url: "https://kbsconstruct.com",
  },
  {
    id: 4,
    title: "KBS Afrique",
    category: "Web",
    tech: ["Web", "Responsive"],
    image: kbsAfrique,
    gallery: [kbsAfrique],
    description:
      "Une expertise industrielle, au service de la sécurité. Depuis plus de quinze ans, KBS Afrique accompagne les entreprises industrielles, les collectivités et les acteurs économiques majeurs dans la mise en conformité de leurs installations et la protection de leurs équipes.",
    features: [
      "Expertise industrielle",
      "Mise en conformité",
      "+15 ans d'expérience",
      "Protection des équipes",
    ],
    url: "https://kbs-afrique.com",
  },
  {
    id: 5,
    title: "Keina Group",
    category: "Web",
    tech: ["Web", "E-commerce", "Multi-langue"],
    image: keinaSite,
    gallery: [keinaSite],
    description:
      "KEINAGROUP est une entreprise basée à Lomé, spécialisée dans la fourniture d'équipements informatiques, industriels et professionnels. Nous accompagnons les entreprises, organisations et particuliers avec des solutions fiables, adaptées à leurs besoins et à leur budget.",
    features: [
      "Équipements informatiques",
      "Équipements industriels",
      "Solutions sur-mesure",
      "Basée à Lomé",
    ],
    url: "https://keinagroup.com",
  },
  {
    id: 6,
    title: "Aniek Group (Odoo ERP)",
    category: "Enterprise",
    tech: ["Odoo", "ERP", "Web"],
    image: aniekSite,
    gallery: [aniekSite],
    description:
      "AniekGroup, officiellement connue sous le nom d'ANIEK & AYO SARL, est une entreprise basée à Lomé, au Togo, spécialisée dans la fourniture de pièces de rechange industrielles, d'équipement et d'habillements industriels, ainsi que dans les services de représentation. Fondée en 2018, l'entreprise est de type privé et compte entre 2 et 10 employés. Nous sommes composés de passionnés dont l'objectif est d'améliorer la vie de chacun grâce à des produits innovants. Nous nous engageons à vous fournir le meilleur.",
    features: [
      "Pièces de rechange industrielles",
      "Équipements & habillements",
      "Services de représentation",
      "ERP Odoo intégré",
    ],
    url: "https://aniekgroup.com",
  },
];

export const testimonials = [
  {
    name: "Aïcha Mensah",
    company: "Directrice, Mensah Hotels",
    avatar: "https://i.pravatar.cc/120?img=47",
    text: "Excellent travail, équipe très professionnelle. Notre application de gestion fonctionne parfaitement.",
  },
  {
    name: "Kossi Adjovi",
    company: "CEO, AdjoviTech",
    avatar: "https://i.pravatar.cc/120?img=12",
    text: "Keina Group a livré au-delà de nos attentes. Communication fluide et résultat premium.",
  },
  {
    name: "Sandra Koffi",
    company: "Fondatrice, Koffi Boutique",
    avatar: "https://i.pravatar.cc/120?img=32",
    text: "Notre site e-commerce a transformé notre business. Je recommande sans hésiter.",
  },
  {
    name: "Edem Lawson",
    company: "DSI, Lawson Group",
    avatar: "https://i.pravatar.cc/120?img=15",
    text: "Une équipe rigoureuse, à l'écoute, qui maîtrise les enjeux de sécurité et de performance.",
  },
];

export const technologies = [
  { name: "React", color: "#61DAFB" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "Flutter", color: "#02569B" },
  { name: "Node.js", color: "#339933" },
  { name: "Odoo", color: "#714B67" },
  { name: "MySQL", color: "#4479A1" },
  { name: "MongoDB", color: "#47A248" },
  { name: "Docker", color: "#2496ED" },
];
