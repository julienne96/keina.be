import { useCountUp } from "@/hooks/use-count-up";
import { Award, Users, Clock, Headphones, type LucideIcon } from "lucide-react";
import { useSettings } from "./settings-context";
import type { TranslationKey } from "@/data/i18n";

type StatDef = { icon: LucideIcon; target: number; suffix: string; key: TranslationKey };

const stats: StatDef[] = [
  { icon: Award, target: 50, suffix: "+", key: "why.stat1" },
  { icon: Users, target: 20, suffix: "+", key: "why.stat2" },
  { icon: Clock, target: 5, suffix: "+", key: "why.stat3" },
  { icon: Headphones, target: 24, suffix: "/7", key: "why.stat4" },
];

function Stat({ s }: { s: StatDef }) {
  const { t } = useSettings();
  const { value, ref } = useCountUp(s.target, 1800);
  return (
    <div
      ref={ref}
      className="relative rounded-2xl p-7 glass hover:border-primary/40 hover:-translate-y-1 transition-all text-center"
    >
      <div className="h-12 w-12 mx-auto rounded-xl bg-gradient-primary grid place-items-center mb-4">
        <s.icon size={22} className="text-white" />
      </div>
      <div className="text-5xl font-bold text-gradient-primary">
        {value}
        {s.suffix}
      </div>
      <div className="mt-2 text-sm text-muted-foreground">{t(s.key)}</div>
    </div>
  );
}

export function WhyUs() {
  const { t } = useSettings();
  return (
    <section id="why" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            {t("why.tag")}
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
            {t("why.title1")}{" "}
            <span className="text-gradient-primary">{t("why.title2")}</span>{" "}
            {t("why.title3")}
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s) => (
            <Stat key={s.key} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
