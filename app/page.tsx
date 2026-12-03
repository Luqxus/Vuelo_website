import BarcodeStrip from "../components/BarcodeStrip";
import Everything from "../components/Everything";
import Faq from "../components/Faq";
import Features from "../components/Features";
import Footer from "../components/Footer";
import GetTheApp from "../components/GetTheApp";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Highlights from "../components/Highlights";
import Nutshell from "../components/Nutshell";
import ScrollAnimations from "../components/ScrollAnimations";
import TravelDay from "../components/TravelDay";

export default function HomePage() {
  return (
    <div className="page home">
      <Header home />
      <main id="top">
        <Hero />
        <BarcodeStrip />
        <Features />
        <TravelDay />
        <Highlights />
        <Nutshell />
        <Everything />
        <Faq />
        <GetTheApp />
      </main>
      <Footer />
      <ScrollAnimations />
    </div>
  );
}
