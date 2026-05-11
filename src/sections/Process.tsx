import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Entendemos antes de hacer",
    description:
      "Sumergimos en tu negocio, tu industria y tu audiencia para construir sobre bases sólidas. Cada gran estrategia nace de una comprensión profunda.",
  },
  {
    number: "02",
    title: "Definimos una estrategia integral",
    description:
      "Diseñamos un plan de acción coherente que alinea marca, tecnología, marketing y datos bajo un mismo norte estratégico.",
  },
  {
    number: "03",
    title: "Implementamos de manera escalable",
    description:
      "Construimos plataformas, sistemas y flujos pensados para crecer. Tu infraestructura digital está lista para el siguiente nivel desde el día uno.",
  },
  {
    number: "04",
    title: "Activamos y escalamos",
    description:
      "Ponemos en marcha campañas, contenidos y automatizaciones que generan tráfico, leads y conversiones medibles desde el primer momento.",
  },
  {
    number: "05",
    title: "Acompañamos el crecimiento",
    description:
      "Trabajamos como tu equipo extendido, optimizando continuamente y adaptando la estrategia para mantener el crecimiento sostenido.",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title entrance
      if (titleRef.current) {
        const words = titleRef.current.innerText.split(" ");
        titleRef.current.innerHTML = words
          .map(
            (word) =>
              `<span class="inline-block overflow-hidden mr-[0.25em]"><span class="word-inner inline-block" style="transform:translateY(100%)">${word}</span></span>`
          )
          .join("");

        gsap.to(titleRef.current.querySelectorAll(".word-inner"), {
          y: "0%",
          duration: 0.8,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      }

      const slideElements = slidesRef.current.filter(Boolean) as HTMLDivElement[];
      const totalSlides = slideElements.length;
      if (totalSlides === 0) return;

      // Set initial states - only first slide visible
      slideElements.forEach((slide, i) => {
        gsap.set(slide, {
          opacity: i === 0 ? 1 : 0,
          xPercent: i === 0 ? 0 : 80,
          scale: i === 0 ? 1 : 0.85,
          filter: i === 0 ? "blur(0px)" : "blur(4px)",
        });
      });

      // Set progress bar to 0
      if (progressRef.current) {
        gsap.set(progressRef.current, { scaleX: 0 });
      }

      // Animate indicator numbers
      const indicatorNums = indicatorRef.current?.querySelectorAll(".step-num");
      if (indicatorNums) {
        gsap.set(indicatorNums, { opacity: 0.25 });
        gsap.set(indicatorNums[0], { opacity: 1 });
      }

      // Create the pinned scroll timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${window.innerHeight * 3.5}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      // Build slide transitions - AGGRESSIVE fade out
      for (let i = 0; i < totalSlides - 1; i++) {
        const current = slideElements[i];
        const next = slideElements[i + 1];
        const pos = i / (totalSlides - 1);

        // Current exits fast - opacity drops to near 0 quickly with blur
        tl.to(
          current,
          {
            opacity: 0,
            xPercent: -80,
            scale: 0.85,
            filter: "blur(8px)",
            duration: 0.15,
            ease: "power3.in",
          },
          pos
        );

        // Next enters from right - starts later when previous is almost gone
        tl.fromTo(
          next,
          { opacity: 0, xPercent: 80, scale: 0.85, filter: "blur(4px)" },
          {
            opacity: 1,
            xPercent: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.2,
            ease: "power2.out",
          },
          pos + 0.1
        );

        // Update indicator numbers
        if (indicatorNums) {
          tl.to(
            indicatorNums[i],
            { opacity: 0.25, duration: 0.05 },
            pos
          );
          tl.to(
            indicatorNums[i + 1],
            { opacity: 1, duration: 0.05 },
            pos + 0.1
          );
        }
      }

      // Progress bar grows across entire scroll
      if (progressRef.current) {
        tl.to(
          progressRef.current,
          { scaleX: 1, ease: "none", duration: 1 },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="proceso"
      ref={sectionRef}
      className="relative w-full bg-we-dark-secondary"
    >
      <div className="relative min-h-screen flex flex-col justify-center py-16 lg:py-24">
        {/* Section Header */}
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 mb-8 lg:mb-12">
          <p className="text-[12px] uppercase tracking-[0.2em] text-we-primary font-medium mb-4">
            Proceso
          </p>
          <h2
            ref={titleRef}
            className="text-[32px] sm:text-[40px] lg:text-[48px] font-bold uppercase leading-[1.15] text-white"
          >
            NUESTRO PROCESO
          </h2>
        </div>

        {/* Slider Container - Fixed height, no overflow */}
        <div
          ref={sliderRef}
          className="relative w-full max-w-[1280px] mx-auto px-6 lg:px-8"
          style={{ height: "420px" }}
        >
          {/* Slides - Each is position absolute, fills container */}
          {steps.map((step, i) => (
            <div
              key={step.number}
              ref={(el) => { slidesRef.current[i] = el; }}
              className="absolute inset-0 w-full h-full flex items-center"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
                {/* Left - Step Number & Title */}
                <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
                  <span className="text-[72px] sm:text-[96px] lg:text-[120px] font-extrabold text-we-primary leading-none mb-2 lg:mb-4">
                    {step.number}
                  </span>
                  <h3 className="text-[24px] sm:text-[28px] lg:text-[36px] font-bold text-white leading-tight">
                    {step.title}
                  </h3>
                </div>

                {/* Right - Description */}
                <div className="lg:col-span-7 lg:border-l lg:border-we-border lg:pl-12">
                  <p className="text-[15px] sm:text-[16px] lg:text-[18px] text-we-text-secondary leading-relaxed max-w-[540px]">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Controls */}
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 mt-8 lg:mt-12 w-full">
          {/* Step Number Indicator */}
          <div
            ref={indicatorRef}
            className="flex justify-between items-center mb-4"
          >
            {steps.map((step) => (
              <span
                key={step.number}
                className="step-num text-[14px] sm:text-[16px] font-bold text-we-primary transition-opacity duration-300"
                style={{ opacity: 0.25 }}
              >
                {step.number}
              </span>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="w-full h-[3px] bg-we-border rounded-full overflow-hidden">
            <div
              ref={progressRef}
              className="h-full bg-we-primary origin-left rounded-full"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
