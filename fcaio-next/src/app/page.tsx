import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Thesis from "@/components/sections/Thesis";
import Definitions from "@/components/sections/Definitions";
import Audience from "@/components/sections/Audience";
import Process from "@/components/sections/Process";
import Areas from "@/components/sections/Areas";
import Agentic from "@/components/sections/Agentic";
import About from "@/components/sections/About";
import Portfolio from "@/components/sections/Portfolio";
import Urgency from "@/components/sections/Urgency";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Thesis />
        <Definitions />
        <Audience />
        <Process />
        <Areas />
        <Agentic />
        <About />
        <Portfolio />
        <Urgency />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
