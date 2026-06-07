import { useState } from "react";
import { ReactLenis } from "lenis/react";
import { Loader } from "./components/Loader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Portfolio } from "./components/Portfolio";
import { Process } from "./components/Process";
import { CTA } from "./components/CTA";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { FloatingActions } from "./components/FloatingActions";

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    return sessionStorage.getItem("gotopeak_visited") !== "true";
  });

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5 }}>
      {/* Premium Loader Screen */}
      {isLoading && (
        <Loader
          onComplete={() => {
            sessionStorage.setItem("gotopeak_visited", "true");
            setIsLoading(false);
          }}
        />
      )}

      {/* Main Website Structure */}
      {!isLoading && (
        <div className="relative min-h-screen bg-slate-950 text-white overflow-x-hidden selection:bg-brandBlue/30 selection:text-brandCyan">
          {/* Header Navigation */}
          <Navbar />

          {/* Main Sections */}
          <main className="relative z-10 w-full">
            <Hero />
            <Services />
            <WhyChooseUs />
            <Portfolio />
            <Process />
            <CTA />
            <Contact />
          </main>

          {/* Footer & Floating actions */}
          <Footer />
          <FloatingActions />
        </div>
      )}
    </ReactLenis>
  );
}

export default App;
