import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  RefreshCw,
  LifeBuoy,
  ShieldCheck,
  Database,
  type LucideIcon,
} from "lucide-react";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
};

const services: Service[] = [
  {
    icon: Code2,
    title: "Développement d'applications",
    description: "Création d'applications web et logicielles performantes et sur-mesure.",
    points: ["Architecture scalable", "Code propre & testé", "Livraison agile"],
  },
  {
    icon: Globe,
    title: "Développement de sites web",
    description: "Sites vitrines, plateformes, e-commerce et SaaS au design moderne.",
    points: ["Sites vitrines", "E-commerce", "SaaS & plateformes"],
  },
  {
    icon: RefreshCw,
    title: "Maintenance de site",
    description: "Garantissez la stabilité et la performance de votre site web dans le temps.",
    points: ["Correction de bugs", "Optimisation", "Mises à jour & sécurité"],
  },
  {
    icon: LifeBuoy,
    title: "Maintenance informatique",
    description: "Support, dépannage et installation pour votre parc informatique.",
    points: ["Support utilisateur", "Dépannage rapide", "Installation matérielle"],
  },
  {
    icon: ShieldCheck,
    title: "Réseaux & Cybersécurité",
    description: "Audit, sécurisation et monitoring de vos infrastructures réseau.",
    points: ["Audit de sécurité", "Sécurité réseau", "Monitoring 24/7"],
  },
  {
    icon: Database,
    title: "Gestion de bases de données",
    description: "Modélisation, optimisation et sauvegarde de vos données critiques.",
    points: ["SQL & NoSQL", "Optimisation requêtes", "Sauvegardes automatisées"],
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Nos services
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
            Des solutions <span className="text-gradient-primary">complètes</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            De la conception au déploiement, nous couvrons l'ensemble de vos besoins digitaux.
          </p>
        </motion.div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="group relative rounded-2xl p-7 bg-card border border-border hover:border-primary/50 hover:glow-green transition-all"
            >
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="h-12 w-12 rounded-xl bg-gradient-primary grid place-items-center mb-5">
                <s.icon size={22} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.description}</p>
              <ul className="space-y-1.5">
                {s.points.map((p) => (
                  <li key={p} className="text-sm flex items-center gap-2 text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
