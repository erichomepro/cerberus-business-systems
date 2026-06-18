import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <div className="atmosphere" />
      <Nav />
      <main id="top" className="relative z-[2]">
        <Hero />
        <Stats />
        <Services />
        <Industries />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
