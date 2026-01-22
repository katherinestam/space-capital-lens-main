import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  {
    title: "Comparable Underwriting",
    description: "Standardized risk assessment across diverse space assets",
  },
  {
    title: "Structured WACC Inputs",
    description: "Finance-grade inputs for capital structure decisions",
  },
  {
    title: "Debt & Equity Confidence",
    description: "Greater certainty in deploying both debt and equity",
  },
  {
    title: "Faster Decisions",
    description: "Investment committee-ready analysis on demand",
  },
];

export function SFISEnables() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".enables-content", {
        opacity: 0,
        y: 25,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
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
          <div className="lg:col-span-3 enables-content">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              Capabilities
            </span>
          </div>
          <div className="lg:col-span-7 enables-content">
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-foreground">
              What SFIS Enables
            </h2>
          </div>
        </div>

        {/* Capabilities grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-3" />
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-px bg-border">
              {capabilities.map((cap, index) => (
                <div
                  key={index}
                  className="enables-content bg-background p-6 lg:p-8"
                >
                  <h3 className="font-display text-lg font-medium text-foreground mb-2">
                    {cap.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="enables-content mt-12 grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-3" />
          <div className="lg:col-span-7">
            <p className="font-body text-base text-muted-foreground">
              SFIS supports the full capital allocation workflow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
