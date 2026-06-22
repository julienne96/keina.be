import { motion } from "framer-motion";
import { technologies } from "@/data/site";
import { useSettings } from "./settings-context";

export function Technologies() {
  const { t } = useSettings();
  return (
    <section id="tech" className="relative py-20 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-sm font-medium text-primary uppercase tracking-wider">
          {t("tech.tag")}
        </span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
          {t("tech.title1")}{" "}
          <span className="text-gradient-primary">{t("tech.title2")}</span>
        </h2>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">{t("tech.subtitle")}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ scale: 1.08 }}
              className="group relative px-6 py-4 rounded-xl glass hover:border-primary/50 hover:glow-green transition-all min-w-[140px]"
            >
              <div
                className="h-10 w-10 mx-auto rounded-lg mb-2 grid place-items-center text-sm font-bold text-white"
                style={{ background: tech.color }}
              >
                {tech.name.slice(0, 2)}
              </div>
              <div className="text-sm font-medium">{tech.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
