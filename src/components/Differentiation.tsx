import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const differentiators = [
  {
    title: "Finance-first design",
    description:
      "Built around capital structure, pricing, and risk acceptance decisions.",
  },
  {
    title: "Underwriting-native architecture",
    description:
      "Designed to support credit, insurance, and investment committee workflows.",
  },
  {
    title: "Structured financial risk",
    description:
      "Risk translated into standardized, comparable, decision-ready metrics.",
  },
  {
    title: "Institutional governance",
    description:
      "Built for auditability, repeatability, and defensible capital decisions.",
  },
];

export function Differentiation() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      tl.from(".diff-header", {
        opacity: 0,
        y: 18,
        duration: 0.6,
        ease: "power2.out",
      })
        .from(
          ".diff-number",
          {
            opacity: 0,
            scale: 0.6,
            duration: 0.5,
            stagger: 0.12,
            ease: "back.out(1.6)",
          },
          "-=0.2",
        )
        .from(
          ".diff-item .diff-text",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
          },
          "-=" + 0.45,
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-section lg:py-section-lg bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-12">
          <div className="lg:col-span-3 diff-content">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              The Difference
            </span>
          </div>
          <div className="lg:col-span-7 diff-content diff-header">
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-foreground">
              What Makes SarynSpace Different
            </h2>
          </div>
        </div>

        {/* Differentiators */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-16">
          <div className="lg:col-span-3" />
          <div className="lg:col-span-7">
            <ul className="space-y-6">
              {differentiators.map((item, index) => (
                <li key={index} className="diff-item">
                  <div className="flex items-start gap-4">
                    <span className="diff-number inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-medium">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="diff-text">
                      <div className="font-body text-lg text-foreground/90 font-medium">
                        {item.title}
                      </div>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Core statement removed per content update */}

        {/* Why this matters */}
        <div className="diff-content mt-16 lg:mt-24 grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-3">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              Why This Matters
            </span>
          </div>
          <div className="lg:col-span-7">
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-4">
              Space capital markets are forming. Whoever defines how risk is
              measured will define how capital flows.
            </p>
            <p className="font-body text-lg text-foreground/90">
              SarynSpace positions itself as the underwriting intelligence layer
              for space infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
