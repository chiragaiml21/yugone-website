import Loader from '@/components/Loader';
import Chrome from '@/components/Chrome';
import Footer from '@/components/Footer';
import SiteEngine from '@/components/SiteEngine';
import Hero from '@/components/sections/Hero';
import Manifesto from '@/components/sections/Manifesto';
import HowItWorks from '@/components/sections/HowItWorks';
import Compare from '@/components/sections/Compare';
import Divisions from '@/components/sections/Divisions';
import Automation from '@/components/sections/Automation';
import WhoItsFor from '@/components/sections/WhoItsFor';
import SalesAI from '@/components/sections/SalesAI';
import Services from '@/components/sections/Services';
import Process from '@/components/sections/Process';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Loader />
      <Chrome />
      <main id="top">
        <Hero />
        <Manifesto />
        <HowItWorks />
        <Compare />
        <Divisions />
        <Automation />
        <WhoItsFor />
        <SalesAI />
        <Services />
        <Process />
        <Projects />
        <Contact />
        <Footer />
      </main>
      <SiteEngine />
    </>
  );
}
