import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#020617] text-gray-200 font-sans antialiased selection:bg-purple-500 selection:text-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
