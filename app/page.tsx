import { SiteNav } from "./components/SiteNav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Statement } from "./components/Statement";
import { Work } from "./components/Work";
import { Expertise } from "./components/Expertise";
import { Contact } from "./components/Contact";
import { SiteFooter } from "./components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteNav current="home" />
      <main>
        <Hero />
        <Marquee />
        <Statement />
        <Work />
        <Expertise />
        <Contact />
      </main>
      <SiteFooter home />
    </>
  );
}
