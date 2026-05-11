import ScrollProgress from "@/components/ScrollProgress";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import Process from "@/components/Process";
import Coverage from "@/components/Coverage";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";
import { ContentProvider } from "@/components/ContentProvider";

export default function Home() {
  return (
    <ContentProvider>
      <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
        <Stats />
        <Services />
        <Fleet />
        <Process />
        <Coverage />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
      </>
    </ContentProvider>
  );
}
