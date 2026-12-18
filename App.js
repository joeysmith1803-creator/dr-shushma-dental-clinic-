import { Component, useEffect } from "react";
import Lenis from "lenis";
import "@/App.css";
import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import DoctorSection from "@/components/DoctorSection";
import Treatments from "@/components/Treatments";
import AppointmentWidget from "@/components/AppointmentWidget";
import Reviews from "@/components/Reviews";
import LocationFAQ from "@/components/LocationFAQ";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-alabaster p-8 text-center">
          <div>
            <h1 className="font-serif text-2xl font-bold text-teal">Something went wrong</h1>
            <p className="mt-2 text-sm text-steel">Please refresh the page to continue.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      if (href && href.length > 1 && document.querySelector(href)) {
        e.preventDefault();
        lenis.scrollTo(href, { offset: -96, duration: 1.2 });
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      document.removeEventListener("click", onClick);
    };
  }, []);
}

function App() {
  useSmoothScroll();
  return (
    <ErrorBoundary>
      <div
        className="min-h-screen bg-alabaster font-sans text-ink antialiased pb-[60px] md:pb-0"
        data-testid="home-page"
      >
        <TopBar />
        <main>
          <Hero />
          <Marquee />
          <DoctorSection />
          <Treatments />
          <AppointmentWidget />
          <Reviews />
          <LocationFAQ />
        </main>
        <Footer />
        <MobileActionBar />
      </div>
    </ErrorBoundary>
  );
}

export default App;
