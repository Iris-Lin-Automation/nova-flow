import { Cases } from "@/components/Cases";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Hero } from "@/components/Hero";
import { HowToStart } from "@/components/HowToStart";
import { Method } from "@/components/Method";
import { PainPoints } from "@/components/PainPoints";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhyChooseMe } from "@/components/WhyChooseMe";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <WhyChooseMe />
        <PainPoints />
        <Method />
        <Cases />
        <HowToStart />
        <FAQ />
        <FinalCTA />
      </main>
      <SiteFooter />
    </>
  );
}
