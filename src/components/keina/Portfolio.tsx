import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Eye, X } from "lucide-react";
import { projects, type Project } from "@/data/site";

const categories = ["Tous", "Web", "Mobile", "Enterprise"] as const;
type Category = (typeof categories)[number];

export function Portfolio() {
  const [filter, setFilter] = useState<Category>("Tous");
  const [active, setActive] = useState<Project | null>(null);

  const filtered =
    filter === "Tous" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Réalisations
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
            Nos <span className="text-gradient-primary">projets phares</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === c
                  ? "bg-gradient-primary text-white glow-green"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 hover:glow-green transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity grid place-items-center">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setActive(p)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-primary text-white text-sm font-medium"
                      >
                        <Eye size={16} /> Voir détails
                      </button>
                      {p.url && (
                        <a
                          href={p.url}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-foreground text-sm font-medium"
                        >
                          <ExternalLink size={16} /> Visiter
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">{p.title}</h3>
                    <span className="text-xs text-primary">{p.category}</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md text-xs bg-muted text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal détail */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/80 backdrop-blur-sm grid place-items-center p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[90vh] overflow-auto bg-card border border-border rounded-2xl"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full glass grid place-items-center hover:text-primary"
                aria-label="Fermer"
              >
                <X size={18} />
              </button>
              <img
                src={active.image}
                alt={active.title}
                className="w-full aspect-video object-cover"
              />
              <div className="p-7">
                <span className="text-xs text-primary uppercase tracking-wider">
                  {active.category}
                </span>
                <h3 className="mt-2 text-2xl font-bold">{active.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{active.description}</p>

                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-primary mb-2">Fonctionnalités</h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {active.features.map((f) => (
                      <li
                        key={f}
                        className="text-sm flex items-center gap-2 text-muted-foreground"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-primary mb-2">Stack technique</h4>
                  <div className="flex flex-wrap gap-2">
                    {active.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs bg-muted text-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {active.url && (
                  <a
                    href={active.url}
                    className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-white text-sm font-medium glow-green"
                  >
                    Visiter le projet <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
