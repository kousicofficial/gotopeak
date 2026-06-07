import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight, Code, Cpu, Database, Smartphone, Zap, Sparkles } from "lucide-react";

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const videoOverlayRef = useRef<HTMLDivElement>(null);
  const floatingIconsRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    // 1. Text reveal timeline using GSAP
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Ensure the initial opacity is zero to prevent flash
    gsap.set([headlineRef.current, subheadlineRef.current, ctaRef.current, svgPathRef.current], {
      opacity: 0
    });

    // Make video background overlay fade in
    tl.to(videoOverlayRef.current, {
      opacity: 0.85,
      duration: 1.5,
    });

    // Animate Title
    const titleText = headlineRef.current;
    if (titleText) {
      gsap.set(titleText, { opacity: 1 });
      const words = titleText.innerText.split(" ");
      titleText.innerHTML = words
        .map((word) => `<span class="inline-block overflow-hidden"><span class="word inline-block translate-y-[100%]">${word}</span></span>`)
        .join(" ");

      tl.to(".word", {
        translateY: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power4.out",
      }, "-=1.0");
    }

    // Animate Subtitle
    tl.to(subheadlineRef.current, {
      opacity: 1,
      y: 0,
      yPercent: 0,
      startAt: { y: 30 },
      duration: 1.0,
      ease: "power3.out",
    }, "-=0.6");

    // Animate CTAs
    tl.to(ctaRef.current, {
      opacity: 1,
      y: 0,
      startAt: { y: 20 },
      duration: 0.8,
      ease: "power3.out",
    }, "-=0.6");

    // Animate growing SVG graph arrow matching company logo
    tl.to(svgPathRef.current, {
      opacity: 0.35,
      strokeDashoffset: 0,
      startAt: { strokeDashoffset: 800 },
      duration: 2.0,
      ease: "power2.out",
    }, "-=0.8");

    // Animate floating items (initial entrance)
    if (floatingIconsRef.current) {
      const icons = floatingIconsRef.current.children;
      tl.fromTo(
        Array.from(icons),
        { scale: 0, opacity: 0, y: 50 },
        { scale: 1, opacity: 0.7, y: 0, duration: 1.5, stagger: 0.15, ease: "back.out(1.7)" },
        "-=1.5"
      );

      // Keep them floating with slight sine wave
      Array.from(icons).forEach((icon, i) => {
        gsap.to(icon, {
          y: "+=15",
          rotation: i % 2 === 0 ? "+=8" : "-=8",
          duration: 3 + i,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      });
    }

    // 2. Mouse Parallax implementation
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { width, height } = containerRef.current.getBoundingClientRect();
      const xPos = (clientX / width - 0.5) * 2; // -1 to 1
      const yPos = (clientY / height - 0.5) * 2; // -1 to 1

      // Parallax floating icons
      if (floatingIconsRef.current) {
        const icons = floatingIconsRef.current.children;
        Array.from(icons).forEach((icon, index) => {
          const depth = (index + 1) * 15;
          gsap.to(icon, {
            x: xPos * depth,
            y: yPos * depth,
            duration: 1,
            ease: "power2.out",
            overwrite: "auto",
          });
        });
      }

      // Parallax background graph lines
      const graph = containerRef.current.querySelector(".hero-graph-svg");
      if (graph) {
        gsap.to(graph, {
          x: xPos * 10,
          y: yPos * 10,
          duration: 1.5,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-slate-950 pt-20"
    >
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/assets/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay for Readability */}
      <div
        ref={videoOverlayRef}
        className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/75 to-slate-950 z-10 opacity-0"
      />

      {/* Grid Pattern Accent Overlay */}
      <div className="absolute inset-0 grid-bg-overlay z-10 opacity-40 pointer-events-none" />

      {/* Background Glowing Ambient Accents */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-brandBlue/10 blur-[130px] -top-40 -left-40 z-10 pointer-events-none" />
      <div className="absolute w-[600px] h-[600px] rounded-full bg-brandCyan/5 blur-[120px] -bottom-40 -right-40 z-10 pointer-events-none" />

      {/* Premium SVG Graph Growing Effect (Matching Logo) */}
      <div className="absolute inset-0 z-10 flex items-end justify-center pointer-events-none overflow-hidden">
        <svg
          className="hero-graph-svg w-full max-w-[1200px] h-[50%] opacity-20"
          viewBox="0 0 1000 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main growing curve */}
          <path
            ref={svgPathRef}
            d="M 0 350 Q 250 320 500 200 T 1000 50"
            stroke="url(#heroGraphGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="800"
            strokeDashoffset="800"
            fill="none"
          />
          {/* Faded Fill Area Under Curve */}
          <path
            d="M 0 350 Q 250 320 500 200 T 1000 50 L 1000 400 L 0 400 Z"
            fill="url(#heroFillGrad)"
            className="opacity-5"
          />
          <defs>
            <linearGradient id="heroGraphGrad" x1="0" y1="400" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0066FF" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>
            <linearGradient id="heroFillGrad" x1="0" y1="400" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0066FF" stopOpacity="0" />
              <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.4" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating Interactive Tech Icons */}
      <div ref={floatingIconsRef} className="absolute inset-0 z-20 pointer-events-none hidden lg:block">
        <div className="absolute top-[20%] left-[10%] p-4 bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl text-brandBlue shadow-[0_0_20px_rgba(0,102,255,0.15)] flex items-center justify-center opacity-70">
          <Code className="w-8 h-8" />
        </div>
        <div className="absolute top-[60%] left-[15%] p-4 bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl text-brandCyan shadow-[0_0_20px_rgba(0,240,255,0.15)] flex items-center justify-center opacity-70">
          <Cpu className="w-6 h-6" />
        </div>
        <div className="absolute top-[25%] right-[12%] p-4 bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl text-brandCyan shadow-[0_0_20px_rgba(0,240,255,0.15)] flex items-center justify-center opacity-70">
          <Smartphone className="w-7 h-7" />
        </div>
        <div className="absolute top-[65%] right-[18%] p-4 bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl text-brandBlue shadow-[0_0_20px_rgba(0,102,255,0.15)] flex items-center justify-center opacity-70">
          <Database className="w-6 h-6" />
        </div>
        <div className="absolute top-[75%] left-[40%] p-3 bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-xl text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.1)] flex items-center justify-center opacity-60">
          <Zap className="w-5 h-5" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        {/* Faded Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 text-xs font-semibold tracking-wider uppercase text-brandCyan shadow-[0_0_15px_rgba(0,240,255,0.1)] animate-pulse-slow">
          <Sparkles className="w-3.5 h-3.5" />
          GotoPeak Technologies
        </div>

        {/* Large Headline */}
        <h1
          ref={headlineRef}
          className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-white font-sans max-w-4xl leading-[1.1] mb-6"
        >
          Transform Your Business With Technology
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="text-base sm:text-lg md:text-xl text-slate-300 font-light max-w-2xl leading-relaxed mb-10 opacity-0 translate-y-[30px]"
        >
          We build premium websites, software, mobile applications, and AI-powered automation systems that help businesses scale faster.
        </p>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto opacity-0 translate-y-[20px]"
        >
          <a
            href="https://wa.me/918778589938"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm text-slate-950 bg-gradient-to-r from-brandCyan to-brandBlue hover:from-white hover:to-brandCyan shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:shadow-[0_0_40px_rgba(0,240,255,0.6)] transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Get Started
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </a>

          <a
            href="https://kousic-s-portfolio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm text-white border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-0.5"
          >
            View Portfolio
          </a>
        </div>
      </div>
    </section>
  );
};
