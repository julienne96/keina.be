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
    title: "Plateforme E-learning",
    category: "Web",
    tech: ["React", "Node.js", "MongoDB"],
    image: elearning,
    description:
      "Plateforme complète d'apprentissage en ligne avec cours interactifs, suivi des progrès et certifications.",
    features: ["Cours vidéo", "Quiz interactifs", "Suivi des progrès", "Certifications"],
    url: "#",
  },
  {
    id: 2,
    title: "Application de gestion d'hôtel",
    category: "Enterprise",
    tech: ["React", "Laravel", "MySQL"],
    image: hotel,
    description:
      "Solution complète pour la gestion hôtelière: réservations, facturation, chambres et rapports.",
    features: ["Réservations", "Facturation", "Gestion des chambres", "Rapports analytiques"],
    url: "#",
  },
  {
    id: 3,
    title: "Site E-commerce",
    category: "Web",
    tech: ["Next.js", "Stripe", "PostgreSQL"],
    image: ecommerce,
    description: "Plateforme e-commerce moderne avec paiement sécurisé et gestion du catalogue.",
    features: ["Paiement Stripe", "Catalogue produits", "Panier", "Espace admin"],
    url: "#",
  },
  {
    id: 4,
    title: "Dashboard analytique",
    category: "Enterprise",
    tech: ["React", "D3.js", "Python"],
    image: dashboard,
    description: "Tableau de bord d'analyse temps réel avec visualisations interactives.",
    features: ["Temps réel", "Graphiques avancés", "Export PDF", "Multi-utilisateurs"],
    url: "#",
  },
  {
    id: 5,
    title: "App mobile de livraison",
    category: "Mobile",
    tech: ["Flutter", "Firebase", "Google Maps"],
    image: delivery,
    description: "Application mobile de livraison avec suivi GPS en temps réel.",
    features: ["Suivi GPS", "Notifications push", "Paiement intégré", "Notation chauffeurs"],
    url: "#",
  },
  {
    id: 6,
    title: "CRM Entreprise",
    category: "Enterprise",
    tech: ["Vue.js", "Node.js", "MongoDB"],
    image: crm,
    description: "CRM sur-mesure pour la gestion de la relation client et du pipeline commercial.",
    features: ["Pipeline commercial", "Suivi clients", "Reporting", "Automatisations"],
    url: "#",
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
  { name: "MySQL", color: "#4479A1" },
  { name: "MongoDB", color: "#47A248" },
  { name: "Docker", color: "#2496ED" },
];
