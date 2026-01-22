import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const layers = [
  {
    id: "intelligence",
    label: "Intelligence Layer",
    description:
      "Space-specific asset intelligence. The Intelligence Layer continuously aggregates and structures verified information on space infrastructure assets. It integrates data from public, licensed, and trusted third-party sources to produce standardized, auditable intelligence outputs used throughout the SFIS platform.",
    outputs: [
      "Asset- and company-level intelligence profiles",
      "Continuous monitoring and event-driven alerts",
      "Normalized data structured for financial risk analysis",
    ],
  },
  {
    id: "risk",
    label: "Risk Layer",
    description:
      "Quantitative risk modeling and exposure assessment. The Risk Layer converts structured intelligence into standardized, finance-grade risk metrics suitable for institutional decision-making.",
  },
  {
    id: "allocation",
    label: "Allocation Layer",
    description:
      "Portfolio-level optimization and pricing discipline. The Allocation Layer translates risk and return metrics into actionable capital allocation and pricing guidance for debt and equity instruments.",
  },
];

export function SFISFramework() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate header
      gsap.from(".sfis-header", {
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Auto-sliding carousel animation
      if (trackRef.current) {
        gsap.to(trackRef.current, {
          xPercent: -50,
          duration: 20,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Duplicate layers for seamless loop
  const duplicatedLayers = [...layers, ...layers];

  return (
    <section
      ref={sectionRef}
      id="sfis"
      className="py-section lg:py-section-lg bg-muted dark:bg-card"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="sfis-header grid lg:grid-cols-12 gap-8 lg:gap-16 mb-20">
          <div className="lg:col-span-3">
            <span className="font-body text-xs uppercase tracking-widest text-foreground/50">
              SFIS Framework
            </span>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-foreground leading-tight">
              Space Finance Intelligence System
            </h2>
            <p className="font-body text-lg text-foreground/60 mt-4 max-w-2xl">
              SFIS is an institutional intelligence platform that structures
              space-asset risk for underwriting, pricing, and capital
              allocation. It operates through three integrated system layers.
            </p>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-px"
            style={{ width: "fit-content" }}
          >
            {duplicatedLayers.map((layer, index) => (
              <div
                key={`${layer.id}-${index}`}
                className="sfis-layer bg-background dark:bg-background p-8 lg:p-12 min-h-[280px] w-[320px] lg:w-[400px] flex-shrink-0 flex flex-col justify-between border-r border-border dark:border-divider last:border-r-0"
              >
                <div>
                  <span className="font-body text-xs uppercase tracking-widest text-foreground/40 mb-4 block">
                    0{(index % 3) + 1}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-foreground mb-4">
                    {layer.label}
                  </h3>
                  <p className="font-body text-sm text-foreground/60 leading-relaxed">
                    {layer.description}
                  </p>
                  {layer.outputs && (
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      {layer.outputs.map((out, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-display text-sm text-muted-foreground">
                            •
                          </span>
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Progress indicator */}
                <div className="mt-8">
                  <div className="h-px w-full bg-border dark:bg-divider relative">
                    <div
                      className="absolute left-0 top-0 h-px bg-foreground/30 transition-all duration-500"
                      style={{ width: `${(((index % 3) + 1) / 3) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-20 pt-12 border-t border-border dark:border-divider">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3" />
            <div className="lg:col-span-7">
              <blockquote className="font-display text-xl md:text-2xl text-foreground/80 italic leading-relaxed">
                "SarynSpace does not replace financial models.
                <br />
                It makes them defensible."
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
