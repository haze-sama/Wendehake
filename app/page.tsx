import FogBackground from "@/components/FogBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "./sections/Hero";
import Capabilities from "./sections/Capabilities";
import Services from "./sections/Services";
import Portfolio from "./sections/Portfolio";
import Blog from "./sections/Blog";
import SocialProof from "./sections/SocialProof";
import Contact from "./sections/Contact";

export default function Home() {
  return (
    <>
      <FogBackground />
      <Navbar />
      <main className="relative text-white">
        <Hero />
        <Capabilities />
        <Services />
        <Portfolio />
        <Blog />
        <SocialProof />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
