"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import UseCases from "@/components/UseCases";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";
import DiagnosisModal from "@/components/DiagnosisModal";
import FAQ from "@/components/FAQ";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="min-h-screen relative overflow-hidden bg-background">
      <div className="noise-overlay" />
      <Navbar onOpenDiagnostico={() => setIsModalOpen(true)} />
      <Hero onOpenDiagnostico={() => setIsModalOpen(true)} />
      <Services />
      <UseCases />
      <About />
      <TechStack />
      <FAQ />
      <Footer />
      <DiagnosisModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
