import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Branding y Estrategia",
    description:
      "Definimos el sistema estratégico que ordena la marca y alinea equipos, operación y comunicación.",
    items: [
      "Brand Discovery",
      "Posicionamiento Estratégico de Marca",
      "Arquitectura de Marca",
      "Sistema Visual & Brand Guidelines",
      "Estrategia de Comunicación y Contenidos",
    ],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 text-we-primary">
        <path d="M24 4L4 14v20l20 10 20-10V14L24 4z" />
        <path d="M24 24v20" />
        <path d="M24 24L4 14" />
        <path d="M24 24l20-10" />
      </svg>
    ),
  },
  {
    title: "Plataformas Digitales",
    description:
      "Diseñamos y operamos la infraestructura digital que permite que el marketing funcione y escale.",
    items: [
      "Diseño y Desarrollo Web",
      "Mantenimiento Web",
      "Ciberseguridad",
      "Integraciones e infraestructura",
    ],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 text-we-primary">
        <rect x="6" y="8" width="36" height="28" rx="3" />
        <path d="M6 16h36" />
        <path d="M16 36l-4 8" />
        <path d="M32 36l4 8" />
        <path d="M14 44h20" />
        <path d="M12 12h4" />
        <path d="M20 12h2" />
      </svg>
    ),
  },
  {
    title: "Growth",
    description:
      "Activamos el ecosistema para generar tráfico, leads y resultados medibles.",
    items: [
      "Paid Media",
      "SEO & GEO",
      "CRO enfocados en leads",
      "Analytics & Reporting",
    ],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 text-we-primary">
        <path d="M4 40V24l10-8 10 12 10-20 10 8v24H4z" />
        <circle cx="14" cy="16" r="2" fill="currentColor" stroke="none" />
        <circle cx="24" cy="28" r="2" fill="currentColor" stroke="none" />
        <circle cx="34" cy="8" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "IA y Automatización",
    description:
      "Integramos datos, automatización e inteligencia para mejorar la escalar.",
    items: [
      "Agentbots",
      "GenAI para producción",
      "Workflows automatizados",
      "CRM",
    ],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 text-we-primary">
        <path d="M24 4c-8 8-8 16 0 24s16 8 16 16c0-8-8-16-16-16s-16 8-16 16c0-8 8-16 16-16s16-8 16-16c0 8-8 16-16 16S8 16 8 8c0 8 8 16 16 16z" />
        <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title word-by-word mask reveal
      if (titleRef.current) {
        const words = titleRef.current.innerText.split(" ");
        titleRef.current.innerHTML = words
          .map(
            (word) =>
              `<span class="inline-block overflow-hidden"><span class="word-inner inline-block">${word}</span></span>`
          )
          .join(" ");

        gsap.fromTo(
          titleRef.current.querySelectorAll(".word-inner"),
          { y: "100%" },
          {
            y: "0%",
            duration: 0.8,
            stagger: 0.08,
            ease: "power4.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 3D Card entrance
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          {
            rotateX: 15,
            rotateY: -10,
            z: -50,
            opacity: 0,
            transformPerspective: 1000,
          },
          {
            rotateX: 0,
            rotateY: 0,
            z: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="relative w-full py-[120px] bg-we-dark overflow-hidden"
    >
      {/* Floating geometric depth shapes */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div
          className="absolute top-[10%] left-[5%] w-[300px] h-[300px] border border-we-primary/5 rounded-lg"
          style={{ transform: "rotate(12deg)", animation: "float 10s ease-in-out infinite" }}
        />
        <div
          className="absolute top-[40%] right-[8%] w-[200px] h-[200px] border border-we-primary/5 rounded-lg"
          style={{ transform: "rotate(-8deg)", animation: "float 14s ease-in-out infinite 2s" }}
        />
        <div
          className="absolute bottom-[15%] left-[15%] w-[150px] h-[150px] border border-we-primary/5 rounded-full"
          style={{ animation: "float 12s ease-in-out infinite 4s" }}
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-[12px] uppercase tracking-[0.2em] text-we-primary font-medium mb-4">
            Servicios
          </p>
          <h2
            ref={titleRef}
            className="text-[36px] sm:text-[42px] lg:text-[48px] font-bold uppercase leading-[1.15] text-white"
          >
            ¿QUÉ HACEMOS?
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="group relative bg-we-dark-secondary border border-we-border rounded-lg p-8 lg:p-10 hover:border-we-primary hover:-translate-y-1 transition-all duration-300"
              style={{
                boxShadow: "0 0 0 rgba(0,0,0,0)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 20px 40px rgba(0,0,0,0.3), 0 0 20px rgba(255,201,50,0.05)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 0 rgba(0,0,0,0)";
              }}
            >
              {/* Icon */}
              <div className="mb-6">{service.icon}</div>

              {/* Title */}
              <h3 className="text-[20px] font-semibold text-white mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-[15px] text-we-text-secondary leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Items */}
              <ul className="space-y-3">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14px] text-we-text-muted"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-we-primary mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
