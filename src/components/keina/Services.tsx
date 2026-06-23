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
import { useSettings } from "./settings-context";
import type { TranslationKey } from "@/data/i18n";

type Service = {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  points: [string, string, string];
  pointsEn: [string, string, string];
};

const services: Service[] = [
  {
    icon: Code2,
    titleKey: "services.s1.t",
    descKey: "services.s1.d",
    points: ["Architecture scalable", "Code propre & testé", "Livraison agile"],
    pointsEn: ["Scalable architecture", "Clean & tested code", "Agile delivery"],
  },
  {
    icon: Globe,
    titleKey: "services.s2.t",
    descKey: "services.s2.d",
    points: ["Sites vitrines", "E-commerce", "SaaS & plateformes"],
    pointsEn: ["Showcase sites", "E-commerce", "SaaS & platforms"],
  },
  {
    icon: RefreshCw,
    titleKey: "services.s3.t",
    descKey: "services.s3.d",
    points: ["Correction de bugs", "Optimisation", "Mises à jour & sécurité"],
    pointsEn: ["Bug fixes", "Optimization", "Updates & security"],
  },
  {
    icon: LifeBuoy,
    titleKey: "services.s4.t",
    descKey: "services.s4.d",
    points: ["Support utilisateur", "Dépannage rapide", "Installation matérielle"],
    pointsEn: ["User support", "Fast troubleshooting", "Hardware setup"],
  },
  {
    icon: ShieldCheck,
    titleKey: "services.s5.t",
    descKey: "services.s5.d",
    points: ["Audit de sécurité", "Sécurité réseau", "Monitoring 24/7"],
    pointsEn: ["Security audit", "Network security", "24/7 monitoring"],
  },
  {
    icon: Database,
    titleKey: "services.s6.t",
    descKey: "services.s6.d",
    points: ["Implémentation Odoo", "Modules sur-mesure", "Formation & support"],
    pointsEn: ["Odoo implementation", "Custom modules", "Training & support"],
  },
];

export function Services() {
  const { t, lang } = useSettings();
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
            {t("services.tag")}
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
            {t("services.title1")}{" "}
            <span className="text-gradient-primary">{t("services.title2")}</span>
          </h2>
          <p className="mt-4 text-muted-foreground">{t("services.subtitle")}</p>
        </motion.div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const points = lang === "en" ? s.pointsEn : s.points;
            return (
              <motion.div
                key={s.titleKey}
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
                <h3 className="text-xl font-semibold mb-2">{t(s.titleKey)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {t(s.descKey)}
                </p>
                <ul className="space-y-1.5">
                  {points.map((p) => (
                    <li key={p} className="text-sm flex items-center gap-2 text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
