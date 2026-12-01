
import { useRef } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/home/Hero";
import ValueProposition from "../components/home/ValueProposition";
import FeaturesSection from "../components/home/FeaturesSection";
import HowItWorks from "../components/home/HowItWorks";
import BenefitsSection from "../components/home/BenefitsSection";

import useScrollReveal from "../components/animations/useScrollReveal";

export default function Home() {
  const pageRef = useRef(null);

  useScrollReveal(pageRef);

  return (
    <div ref={pageRef} className="min-h-screen overflow-hidden">
      <Navbar />

      <main>
        <Hero />
        <ValueProposition />
        <FeaturesSection />
        <HowItWorks />
        <BenefitsSection />
      </main>

      <Footer />
    </div>
  );
}
