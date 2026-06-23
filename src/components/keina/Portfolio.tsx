import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Eye, X } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { projects, type Project } from "@/data/site";
import { useSettings } from "./settings-context";

const categories = ["All", "Web", "Mobile", "Enterprise"] as const;
type Category = (typeof categories)[number];

export function Portfolio() {
  const { t } = useSettings();
  const [filter, setFilter] = useState<Category>("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="section-badge">
            {t("portfolio.tag")}
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
            {t("portfolio.title1")}{" "}
            <span className="text-gradient-primary">{t("portfolio.title2")}</span>
          </h2>
          <p className="mt-4 text-muted-foreground">{t("portfolio.subtitle")}</p>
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
              {c === "All" ? t("portfolio.all") : c}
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
                        <Eye size={16} /> {t("portfolio.view")}
                      </button>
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
                    {p.tech.map((tt) => (
                      <span
                        key={tt}
                        className="px-2 py-0.5 rounded-md text-xs bg-muted text-muted-foreground"
                      >
                        {tt}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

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
                aria-label="Close"
              >
                <X size={18} />
              </button>
              {active.gallery && active.gallery.length > 1 ? (
                <Swiper
                  modules={[Autoplay, Navigation, Pagination]}
                  navigation
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 3500, disableOnInteraction: false }}
                  loop
                  className="w-full aspect-video bg-muted [&_.swiper-button-next]:text-primary [&_.swiper-button-prev]:text-primary [&_.swiper-pagination-bullet-active]:bg-primary"
                >
                  {active.gallery.map((src, i) => (
                    <SwiperSlide key={i}>
                      <img
                        src={src}
                        alt={`${active.title} – ${i + 1}`}
                        className="w-full h-full object-contain bg-muted"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              ) : (
                <img
                  src={active.image}
                  alt={active.title}
                  className="w-full aspect-video object-cover"
                />
              )}
              <div className="p-7">
                <span className="text-xs text-primary uppercase tracking-wider">
                  {active.category}
                </span>
                <h3 className="mt-2 text-2xl font-bold">{active.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{active.description}</p>

                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-primary mb-2">
                    {t("portfolio.features")}
                  </h4>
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
                  <div className="flex flex-wrap gap-2">
                    {active.tech.map((tt) => (
                      <span
                        key={tt}
                        className="px-3 py-1 rounded-full text-xs bg-muted text-foreground"
                      >
                        {tt}
                      </span>
                    ))}
                  </div>
                </div>

                {active.url && (
                  <a
                    href={active.url}
                    className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-white text-sm font-medium glow-green"
                  >
                    {t("portfolio.view")} <ExternalLink size={16} />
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
