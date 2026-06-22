import { useCountUp } from "@/hooks/use-count-up";
import { Award, Users, Clock, Headphones } from "lucide-react";

const stats = [
  { icon: Award, target: 50, suffix: "+", label: "Projets réalisés" },
  { icon: Users, target: 20, suffix: "+", label: "Clients satisfaits" },
  { icon: Clock, target: 5, suffix: "+", label: "Années d'expérience" },
  { icon: Headphones, target: 24, suffix: "/7", label: "Support rapide" },
];

function Stat({ s }: { s: (typeof stats)[0] }) {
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
      <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
    </div>
  );
}

export function WhyUs() {
  return (
    <section id="why" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Pourquoi nous choisir
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
            La <span className="text-gradient-primary">qualité</span> en chiffres
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s) => (
            <Stat key={s.label} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
