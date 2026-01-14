import Image from "next/image";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="">


      <Hero />
      <div className=" px-8 md:px-18 xl:px-46">

        <Projects />
      </div>
      <About />
      <ContactSection />
      <Footer />
    </main>
  );
}
