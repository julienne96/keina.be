import { motion } from "framer-motion";
import { Code2, Smartphone, Wrench, Database, Shield, Network } from "lucide-react";

const domains = [
  { icon: Code2, label: "Développement web" },
  { icon: Smartphone, label: "Applications mobiles" },
  { icon: Wrench, label: "Maintenance" },
  { icon: Network, label: "Réseaux" },
  { icon: Shield, label: "Cybersécurité" },
  { icon: Database, label: "Base de données" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              À propos
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
              Une équipe passionnée par <span className="text-gradient-primary">l'innovation</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Keina Group est une entreprise spécialisée dans la création de solutions numériques
              innovantes pour les particuliers, entreprises et organisations. Notre mission : vous
              aider à concrétiser votre vision avec des produits robustes, élégants et performants.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              De la conception à la maintenance, nous couvrons l'intégralité du cycle de vie de vos
              produits digitaux.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {domains.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-5 hover:border-primary/40 hover:-translate-y-1 transition-all group"
              >
                <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center mb-3 group-hover:glow-green transition">
                  <d.icon size={20} className="text-white" />
                </div>
                <div className="text-sm font-medium">{d.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
