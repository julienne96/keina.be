import { motion } from "framer-motion";
import { Code2, Smartphone, Wrench, Shield, Network, Database } from "lucide-react";
import { useSettings } from "./settings-context";
import type { TranslationKey } from "@/data/i18n";

const domains: { icon: typeof Code2; key: TranslationKey }[] = [
  { icon: Code2, key: "about.d1" },
  { icon: Smartphone, key: "about.d2" },
  { icon: Wrench, key: "about.d3" },
  { icon: Network, key: "about.d4" },
  { icon: Shield, key: "about.d5" },
  { icon: Database, key: "about.d6" },
];

export function About() {
  const { t } = useSettings();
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
            <span className="section-badge">
              {t("about.tag")}
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
              {t("about.title1")}{" "}
              <span className="text-gradient-primary">{t("about.title2")}</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">{t("about.p1")}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t("about.p2")}</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {domains.map((d, i) => (
              <motion.div
                key={d.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-5 hover:border-primary/40 hover:-translate-y-1 transition-all group"
              >
                <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center mb-3 group-hover:glow-green transition">
                  <d.icon size={20} className="text-white" />
                </div>
                <div className="text-sm font-medium">{t(d.key)}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
