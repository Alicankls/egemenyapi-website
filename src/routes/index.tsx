import { createFileRoute } from "@tanstack/react-router";
import { ScrollHero } from "@/components/hero/ScrollHero";
import { About } from "@/components/sections/About";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";
import { useParallax } from "@/components/sections/motion";
import { Footer } from "@/components/sections/Footer";
import { Finale } from "@/components/sections/Finale";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Egemen Yapı | Seramik, granit ve banyo ürünleri" }],
  }),
  component: Home,
});

function Home() {
  useParallax();
  return (
    <>
      <ScrollHero>
        <About />
        <Finale />
        <Gallery />
        <Contact />
      </ScrollHero>
      <Footer />
    </>
  );
}
