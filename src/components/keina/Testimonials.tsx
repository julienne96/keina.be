import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/site";
import { useSettings } from "./settings-context";

export function Testimonials() {
  const { t } = useSettings();
  const [i, setI] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-sm font-medium text-primary uppercase tracking-wider">
          {t("test.tag")}
        </span>
        <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
          {t("test.title1")}{" "}
          <span className="text-gradient-primary">{t("test.title2")}</span>
        </h2>

        <div className="relative mt-12 min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-2xl p-8 sm:p-10"
            >
              <Quote className="mx-auto text-primary mb-5" size={32} />
              <p className="text-lg sm:text-xl text-foreground leading-relaxed mb-7">
                "{testimonials[i].text}"
              </p>
              <div className="flex items-center justify-center gap-3">
                <img
                  src={testimonials[i].avatar}
                  alt={testimonials[i].name}
                  className="h-12 w-12 rounded-full object-cover border-2 border-primary"
                />
                <div className="text-left">
                  <div className="font-semibold">{testimonials[i].name}</div>
                  <div className="text-xs text-muted-foreground">{testimonials[i].company}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Testimonial ${k + 1}`}
              className={`h-2 rounded-full transition-all ${
                k === i ? "w-8 bg-primary" : "w-2 bg-muted"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
