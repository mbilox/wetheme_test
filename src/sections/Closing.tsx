import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Closing() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Blur reveal for headline
      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { filter: "blur(10px)", opacity: 0 },
          {
            filter: "blur(0px)",
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headlineRef.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // CTA fade up
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ctaRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative w-full py-[160px] bg-we-dark overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,201,50,0.06) 0%, transparent 70%)",
          animation: "pulse-glow 6s ease-in-out infinite",
        }}
      />

      <div className="relative z-10 max-w-[900px] mx-auto px-6 lg:px-8 text-center">
        <h2
          ref={headlineRef}
          className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold uppercase leading-[1.2] text-white mb-12"
          style={{ opacity: 0 }}
        >
          SI TU EMPRESA NECESITA ORDENAR SU ECOSISTEMA DIGITAL, INTEGRAR PLATAFORMAS O ESCALAR SU MARKETING, PODEMOS AYUDARTE.
        </h2>

        <a
          ref={ctaRef}
          href="mailto:hola@wearewe.one"
          className="inline-flex items-center px-12 py-5 bg-we-primary text-we-dark text-[18px] font-semibold uppercase tracking-wide rounded-full hover:scale-105 transition-transform duration-300"
          style={{
            boxShadow: "0 0 40px rgba(255,201,50,0.3)",
            opacity: 0,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow =
              "0 0 60px rgba(255,201,50,0.5)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow =
              "0 0 40px rgba(255,201,50,0.3)";
          }}
        >
          HABLEMOS
        </a>
      </div>
    </section>
  );
}
