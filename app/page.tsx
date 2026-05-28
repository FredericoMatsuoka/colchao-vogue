import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ColecaoSection from "@/components/ColecaoSection";
import TecnologiaSection from "@/components/TecnologiaSection";
import SobreSection from "@/components/SobreSection";
import TestemunhosSection from "@/components/TestemunhosSection";
import CTASection from "@/components/CTASection";
import ContatoSection from "@/components/ContatoSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ColecaoSection />
        <TecnologiaSection />
        <SobreSection />
        <TestemunhosSection />
        <CTASection />
        <ContatoSection />
      </main>
      <Footer />
    </>
  );
}
