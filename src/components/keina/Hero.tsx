import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-tech.jpg";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero pt-20"
    >
      {/* Background image with parallax-feel */}
      <div className="absolute inset-0 opacity-40">
        <img
          src={heroImg}
          alt=""
          className="w-full h-full object-cover"
          width={1536}
          height={1024}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              boxShadow: "0 0 12px var(--primary)",
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 4 + (i % 5),
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-primary mb-6">
              <Sparkles size={14} /> Agence digitale premium
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
              <span className="text-gradient-primary">Keina Group</span>
              <br />
              <span className="text-foreground">
                Transformons vos idées en{" "}
                <span className="text-gradient-primary">solutions digitales</span> innovantes
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed">
              Nous développons des applications web et mobiles modernes, sécurisées et performantes
              pour accompagner votre transformation digitale.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-primary text-white font-medium glow-green-lg hover:scale-105 transition-transform"
              >
                Découvrir nos services <ArrowRight size={18} />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass text-foreground font-medium hover:border-primary/50 transition-colors"
              >
                Voir nos réalisations
              </a>
            </div>
          </motion.div>

          {/* Floating cards illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[420px] hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-0 right-10 glass rounded-2xl p-5 w-64 glow-green"
            >
              <div className="text-xs text-muted-foreground mb-1">Performance</div>
              <div className="text-2xl font-bold text-gradient-primary">+98% Lighthouse</div>
              <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full w-[96%] bg-gradient-primary rounded-full" />
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 1 }}
              className="absolute top-32 left-0 glass rounded-2xl p-5 w-56"
            >
              <div className="text-xs text-muted-foreground mb-1">Projets livrés</div>
              <div className="text-3xl font-bold">50+</div>
              <div className="text-xs text-primary mt-1">+12 cette année</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }}
              className="absolute bottom-4 right-0 glass rounded-2xl p-5 w-72 glow-green"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-primary grid place-items-center">
                  <Sparkles size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-semibold">Sécurité avancée</div>
                  <div className="text-xs text-muted-foreground">Audit & monitoring 24/7</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
