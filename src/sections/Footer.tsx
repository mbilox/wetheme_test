import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const soluciones = [
  "Branding y Estrategia",
  "Plataformas Digitales",
  "Growth",
  "IA y Automatización",
];

const empresa = [
  { label: "Casos de Éxito", href: "#proyectos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const colsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      colsRef.current.forEach((col, i) => {
        if (!col) return;
        gsap.fromTo(
          col,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-we-dark border-t border-we-border"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div
            ref={(el) => { colsRef.current[0] = el; }}
            className="opacity-0"
          >
            <span className="text-[32px] font-bold text-we-primary tracking-tight">
              WE
            </span>
            <p className="text-[14px] text-we-text-muted mt-3 leading-relaxed max-w-[240px]">
              Motor digital para marcas que escalan.
            </p>
          </div>

          {/* Soluciones */}
          <div
            ref={(el) => { colsRef.current[1] = el; }}
            className="opacity-0"
          >
            <h4 className="text-[14px] uppercase tracking-[0.1em] text-white font-medium mb-6">
              Soluciones
            </h4>
            <ul className="space-y-3">
              {soluciones.map((item) => (
                <li key={item}>
                  <span className="text-[14px] text-we-text-secondary hover:text-we-primary hover:translate-x-1 transition-all duration-200 inline-block cursor-default">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div
            ref={(el) => { colsRef.current[2] = el; }}
            className="opacity-0"
          >
            <h4 className="text-[14px] uppercase tracking-[0.1em] text-white font-medium mb-6">
              Empresa
            </h4>
            <ul className="space-y-3">
              {empresa.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                    className="text-[14px] text-we-text-secondary hover:text-we-primary hover:translate-x-1 transition-all duration-200 inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div
            ref={(el) => { colsRef.current[3] = el; }}
            className="opacity-0"
          >
            <h4 className="text-[14px] uppercase tracking-[0.1em] text-white font-medium mb-6">
              ¿Empezamos?
            </h4>
            <a
              href="mailto:hola@wearewe.one"
              className="group inline-flex items-center text-[18px] font-bold text-we-primary hover:opacity-80 transition-opacity"
            >
              Iniciar un proyecto
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-6 border-t border-we-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[12px] text-we-text-muted">
            © 2025 WE. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-we-text-muted hover:text-we-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-we-text-muted hover:text-we-primary transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
