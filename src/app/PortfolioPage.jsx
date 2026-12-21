import Hero from "../features/hero/Hero";
import Projects from "../features/projects/Projects";
import About from "../features/about/About";
import Experience from "../features/experience/Experience";
import ContactForm from "../features/contact/ContactForm";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";

export default function PortfolioPage() {
  return (
    <>
      <a className="fixed top-3 left-3 z-[100] px-4 py-3 bg-text text-background -translate-y-[200%] focus:translate-y-0" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
