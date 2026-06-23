import elearning from "@/assets/project-elearning.jpg";
import hotel from "@/assets/project-hotel.jpg";
import ecommerce from "@/assets/project-ecommerce.jpg";
import dashboard from "@/assets/project-dashboard.jpg";
import delivery from "@/assets/project-delivery.jpg";
import crm from "@/assets/project-crm.jpg";

export type Project = {
  id: number;
  title: string;
  category: "Web" | "Mobile" | "Enterprise";
  tech: string[];
  image: string;
  description: string;
  features: string[];
  url?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "ANUBA",
    category: "Mobile",
    tech: ["Android", "Play Store"],
    image: delivery,
    description:
      "Application mobile ANUBA, disponible sur le Google Play Store. Une expérience mobile fluide et moderne.",
    features: ["Disponible sur Play Store", "Interface intuitive", "Performance optimisée"],
    url: "https://play.google.com/store/search?q=anuba&c=apps",
  },
  {
    id: 2,
    title: "EMEFA",
    category: "Mobile",
    tech: ["Android", "Play Store"],
    image: elearning,
    description:
      "Application mobile EMEFA, disponible sur le Google Play Store. Pensée pour la simplicité et la performance.",
    features: ["Disponible sur Play Store", "UX moderne", "Notifications en temps réel"],
    url: "https://play.google.com/store/search?q=emefa&c=apps",
  },
  {
    id: 3,
    title: "KBS Construct",
    category: "Web",
    tech: ["Web", "Responsive"],
    image: crm,
    description:
      "Site web officiel de KBS Construct, vitrine de l'entreprise de construction et services associés.",
    features: ["Site vitrine", "SEO optimisé", "Design moderne"],
    url: "https://kbsconstruct.com",
  },
  {
    id: 4,
    title: "KBS Afrique",
    category: "Web",
    tech: ["Web", "Responsive"],
    image: hotel,
    description:
      "Plateforme web de KBS Afrique, présentant les activités et services du groupe sur le continent.",
    features: ["Site institutionnel", "Multi-pages", "Optimisé mobile"],
    url: "https://kbs-afrique.com",
  },
  {
    id: 5,
    title: "Keina Group",
    category: "Web",
    tech: ["Web", "Responsive"],
    image: dashboard,
    description:
      "Site officiel de Keina Group, présentation des services numériques et du savoir-faire de l'entreprise.",
    features: ["Site corporate", "Design premium", "Performance"],
    url: "https://keinagroup.com",
  },
  {
    id: 6,
    title: "Aniek Group (Odoo ERP)",
    category: "Enterprise",
    tech: ["Odoo", "ERP", "Web"],
    image: ecommerce,
    description:
      "Site web et solution ERP Odoo pour Aniek Group : gestion intégrée des processus métiers et présence en ligne professionnelle.",
    features: ["ERP Odoo", "Gestion intégrée", "Site web corporate"],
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
