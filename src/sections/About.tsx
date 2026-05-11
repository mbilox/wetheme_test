import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 500, prefix: "+", suffix: "%", label: "crecimiento en leads calificados" },
  { value: 60, prefix: "-", suffix: "%", label: "reducción en costos de adquisición en campañas" },
  { value: 50, prefix: "+", suffix: "", label: "sitios y ecosistemas digitales activos" },
];

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function useCountUp(
  target: number,
  triggered: boolean,
  duration = 2000
) {
  const [current, setCurrent] = useState(0);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    if (!triggered) return;

    let animationId: number;

    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);
      setCurrent(Math.floor(eased * target));

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [triggered, target, duration]);

  return current;
}

function StatItem({
  stat,
  triggered,
}: {
  stat: (typeof stats)[0];
  triggered: boolean;
}) {
  const count = useCountUp(stat.value, triggered);

  return (
    <div className="flex flex-col">
      <span className="text-[48px] sm:text-[56px] lg:text-[64px] font-extrabold text-we-primary leading-none">
        {stat.prefix}
        {count}
        {stat.suffix}
      </span>
      <p className="text-[15px] text-we-text-secondary mt-3 leading-relaxed max-w-[280px]">
        {stat.label}
      </p>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Line-by-line mask reveal for left column paragraphs
      if (leftRef.current) {
        const paragraphs = leftRef.current.querySelectorAll(".reveal-line");
        paragraphs.forEach((p) => {
          const text = p.innerHTML;
          p.innerHTML = "";
          const wrapper = document.createElement("span");
          wrapper.className = "inline-block overflow-hidden";
          const inner = document.createElement("span");
          inner.className = "line-inner inline-block";
          inner.innerHTML = text;
          inner.style.transform = "translateY(100%)";
          wrapper.appendChild(inner);
          p.appendChild(wrapper);
        });

        gsap.to(leftRef.current.querySelectorAll(".line-inner"), {
          y: "0%",
          duration: 0.8,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: leftRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
      }

      // Stats slide in
      if (statsRef.current) {
        const statItems = statsRef.current.children;
        gsap.fromTo(
          statItems,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
              onEnter: () => setTriggered(true),
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="nosotros"
      ref={sectionRef}
      className="relative w-full py-[120px] bg-we-dark-secondary overflow-hidden"
    >
      {/* Grid pattern background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `linear-gradient(rgba(255,201,50,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,201,50,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column */}
          <div ref={leftRef}>
            <p className="text-[12px] uppercase tracking-[0.2em] text-we-primary font-medium mb-4">
              Nosotros
            </p>
            <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-bold uppercase leading-[1.15] text-white mb-8">
              CONSTRUIMOS EL SISTEMA DIGITAL SOBRE EL QUE CRECE TU NEGOCIO.
            </h2>
            <p className="reveal-line text-[16px] lg:text-[17px] text-we-text-secondary leading-relaxed mb-6">
              En WE activamos la integración potenciando marca, marketing, tecnología y datos, para que cada acción tenga impacto y cada área trabaje en la misma dirección.
            </p>
            <p className="reveal-line text-[16px] lg:text-[17px] text-we-text-secondary leading-relaxed">
              Combinamos expertise técnico con visión de negocio, trabajando como parte de tu equipo extendido para resolver desafíos y potenciar tu crecimiento.
            </p>
          </div>

          {/* Right Column - Stats */}
          <div ref={statsRef} className="flex flex-col justify-center gap-12 lg:gap-14">
            {stats.map((stat) => (
              <StatItem key={stat.label} stat={stat} triggered={triggered} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
