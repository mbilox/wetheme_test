import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    client: "Danone",
    stat: "+25",
    statLabel: "sitios desarrollados",
    description: "Dentro de una arquitectura centralizada.",
    subStat: "-60% en CPC vs. Año anterior",
    services: ["Ecosistema Digital", "Diseño y Desarrollo Web", "Mantenimiento Web", "Implementación SEO"],
  },
  {
    client: "Huawei",
    stat: "+200%",
    statLabel: "clicks en sitio",
    description: "+69 MM impresiones +1 MM Clicks en impresiones",
    subStat: "+6.8 MM Engagement",
    services: ["Plataformas Digitales", "Paid Media", "SEO"],
  },
  {
    client: "Moody's",
    stat: "+15",
    statLabel: "sitios desarrollados",
    description: "Bajo una misma arquitectura digital.",
    subStat: "Desarrollo de software a medida + Ciberseguridad",
    services: ["Plataformas Digitales", "Diseño y Desarrollo Web", "Desarrollo de Software a Medida", "Ciberseguridad"],
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [mousePositions, setMousePositions] = useState<{ x: number; y: number }[]>(
    projects.map(() => ({ x: 50, y: 50 }))
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title mask reveal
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

      // Diagonal wipe clip-path animation for cards
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          {
            clipPath: "polygon(0 100%, 0 100%, 0 100%, 0 100%)",
            opacity: 1,
          },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 1.2,
            delay: i * 0.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePositions((prev) => {
      const next = [...prev];
      next[index] = { x, y };
      return next;
    });
  };

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="relative w-full py-[120px] bg-we-dark overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-[12px] uppercase tracking-[0.2em] text-we-primary font-medium mb-4">
            Casos de Éxito
          </p>
          <h2
            ref={titleRef}
            className="text-[36px] sm:text-[42px] lg:text-[48px] font-bold uppercase leading-[1.15] text-white"
          >
            RESULTADOS QUE HABLAN
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.client}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="group relative bg-we-dark-secondary border border-we-border rounded-lg overflow-hidden min-h-[500px] flex flex-col p-8 lg:p-10 hover:border-we-primary transition-all duration-300 hover:scale-[1.02]"
              style={{
                clipPath: "polygon(0 100%, 0 100%, 0 100%, 0 100%)",
              }}
              onMouseMove={(e) => handleMouseMove(e, i)}
              onMouseLeave={() =>
                setMousePositions((prev) => {
                  const next = [...prev];
                  next[i] = { x: 50, y: 50 };
                  return next;
                })
              }
            >
              {/* Cursor spotlight */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(300px circle at ${mousePositions[i].x}% ${mousePositions[i].y}%, rgba(255,201,50,0.06), transparent)`,
                }}
              />

              {/* Noise texture overlay */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
              />

              <div className="relative z-10 flex flex-col h-full">
                {/* Client */}
                <div className="mb-auto">
                  <span className="text-[14px] uppercase tracking-[0.15em] text-we-text-muted font-medium">
                    {project.client}
                  </span>
                </div>

                {/* Stat */}
                <div className="my-8">
                  <span className="text-[64px] lg:text-[80px] font-extrabold text-we-primary leading-none">
                    {project.stat}
                  </span>
                  <p className="text-[14px] text-we-text-secondary mt-2 uppercase tracking-wide">
                    {project.statLabel}
                  </p>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <p className="text-[15px] text-we-text-secondary leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <p className="text-[14px] text-we-primary font-medium">
                    {project.subStat}
                  </p>
                </div>

                {/* Service Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.services.map((service) => (
                    <span
                      key={service}
                      className="px-3 py-1.5 text-[11px] font-medium text-we-primary bg-we-primary/10 border border-we-primary/20 rounded-full"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
