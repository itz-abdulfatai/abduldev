import Comparison from "../components/home/Comparison";
import CTA from "../components/home/CTA";
import Footer from "../components/home/Footer";
import Hero from "../components/home/Hero";
import Navbar from "../components/home/Navbar";
import ServiceEcosystem from "../components/home/ServiceEcosystem";
import Stats from "../components/home/Stats";
import WallOfLove from "../components/home/WallOfLove";

export default function MarketingLanding() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen font-sans selection:bg-[#2962FF] selection:text-white">
      <Navbar />
      <Hero />
      <Comparison />
      <ServiceEcosystem />
      <Stats />
      <WallOfLove />
      <CTA />
      <Footer />
    </div>
  );
}
