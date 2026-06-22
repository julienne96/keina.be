import { Toaster } from "sonner";
import { createFileRoute } from "@tanstack/react-router";
import { SettingsProvider } from "@/components/keina/settings-context";
import { Navbar } from "@/components/keina/Navbar";
import { Hero } from "@/components/keina/Hero";
import { About } from "@/components/keina/About";
import { Services } from "@/components/keina/Services";
import { WhyUs } from "@/components/keina/WhyUs";
import { Portfolio } from "@/components/keina/Portfolio";
import { Testimonials } from "@/components/keina/Testimonials";
import { Technologies } from "@/components/keina/Technologies";
import { Contact } from "@/components/keina/Contact";
import { Footer } from "@/components/keina/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Keina Group — Solutions digitales & développement logiciel" },
      {
        name: "description",
        content:
          "Keina Group, agence tech : développement web, applications mobiles, maintenance, réseaux et cybersécurité.",
      },
      { property: "og:title", content: "Keina Group — Solutions digitales innovantes" },
      {
        property: "og:description",
        content:
          "Nous développons des applications web et mobiles modernes, sécurisées et performantes.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SettingsProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <WhyUs />
          <Portfolio />
          <Testimonials />
          <Technologies />
          <Contact />
        </main>
        <Footer />
        <Toaster position="top-right" richColors />
      </div>
    </SettingsProvider>
  );
}
