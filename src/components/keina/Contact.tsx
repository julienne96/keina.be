import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import { useSettings } from "./settings-context";

export function Contact() {
  const { t } = useSettings();
  const [loading, setLoading] = useState(false);

  const cards = [
    {
      icon: MapPin,
      title: t("contact.address"),
      lines: ["Kalkoven 29", "1820 Melsbroek, Belgique"],
    },
    {
      icon: Phone,
      title: t("contact.phone"),
      lines: ["+32 472 20 17 70"],
    },
    {
      icon: Mail,
      title: t("contact.email"),
      lines: ["contact@kbsconstruct.be"],
    },
    {
      icon: Clock,
      title: t("contact.hours"),
      lines: [t("contact.hoursVal1"), t("contact.hoursVal2")],
    },
  ];

  const services = [
    t("services.s1.t"),
    t("services.s2.t"),
    t("services.s3.t"),
    t("services.s4.t"),
    t("services.s5.t"),
  ];

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      (e.target as HTMLFormElement).reset();
      toast.success(t("contact.form.success"));
    }, 900);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            {t("contact.tag")}
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
            {t("contact.title1")}{" "}
            <span className="text-gradient-primary">{t("contact.title2")}</span>
          </h2>
          <p className="mt-4 text-muted-foreground">{t("contact.subtitle")}</p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
          <div className="grid sm:grid-cols-2 gap-4 content-start">
            {cards.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass rounded-2xl p-5 hover:border-primary/50 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center mb-3">
                  <c.icon size={18} className="text-white" />
                </div>
                <div className="font-semibold mb-1">{c.title}</div>
                {c.lines.map((l) => (
                  <div key={l} className="text-sm text-muted-foreground">
                    {l}
                  </div>
                ))}
              </motion.div>
            ))}
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={onSubmit}
            className="glass rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label={t("contact.form.name")} name="name" required />
              <Field label={t("contact.form.email")} name="email" type="email" required />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label={t("contact.form.phone")} name="phone" type="tel" />
              <div>
                <label className="block text-sm mb-1.5 text-muted-foreground">
                  {t("contact.form.service")}
                </label>
                <select
                  name="service"
                  required
                  className="w-full px-4 py-2.5 rounded-lg bg-muted/40 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
                >
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm mb-1.5 text-muted-foreground">
                {t("contact.form.message")}
              </label>
              <textarea
                name="message"
                rows={5}
                required
                className="w-full px-4 py-2.5 rounded-lg bg-muted/40 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm resize-none"
                placeholder={t("contact.form.placeholder")}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-primary text-white font-medium glow-green hover:scale-[1.02] transition-transform disabled:opacity-60"
            >
              {loading ? t("contact.form.sending") : t("contact.form.send")} <Send size={16} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-sm mb-1.5 text-muted-foreground">{label}</label>
      <input
        {...props}
        className="w-full px-4 py-2.5 rounded-lg bg-muted/40 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
      />
    </div>
  );
}
