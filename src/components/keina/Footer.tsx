import { Facebook, Linkedin } from "lucide-react";
import { Logo } from "./Logo";
import { useSettings } from "./settings-context";

const socials = [
  { icon: Facebook, href: "https://www.facebook.com/share/174ZG5eD7e/?mibextid=wwXIfr", label: "Facebook" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/keinagroup/", label: "LinkedIn" },
];

export function Footer() {
  const { t } = useSettings();

  const quickLinks = [
    { label: t("nav.home"), href: "#hero" },
    { label: t("nav.services"), href: "#services" },
    { label: t("nav.portfolio"), href: "#portfolio" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  return (
    <footer className="relative border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground max-w-md leading-relaxed">
              {t("footer.about")}
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 grid place-items-center rounded-full glass hover:bg-gradient-primary hover:glow-green transition-all"
                  aria-label={s.label}
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("footer.links")}</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("footer.contact")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Kalkoven 29, 1820 Melsbroek, Belgique</li>
              <li>+32 472 20 17 70</li>
              <li>keinagroup@keinagroup.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>{t("footer.rights")}</div>
          <div>{t("footer.made")}</div>
        </div>
      </div>
    </footer>
  );
}
