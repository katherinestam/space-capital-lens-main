import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Platform() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".platform-content", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".platform-rule", {
        scaleX: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="platform"
      className="py-section lg:py-section-lg bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="platform-content grid lg:grid-cols-12 gap-8 lg:gap-16 mb-16">
          <div className="lg:col-span-3">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              SFIS PLATFORM
            </span>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-foreground leading-tight mb-6">
              Space Finance Intelligence System
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-3xl">
              An institutional intelligence platform for transforming space
              asset data into defensible underwriting and capital allocation
              decisions.
            </p>
          </div>
        </div>

        {/* Horizontal rule */}
        <div className="platform-rule h-px w-full bg-border dark:bg-divider origin-left mb-16" />

        {/* Core statement */}
        <div className="platform-content grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-3">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              Core Capability
            </span>
          </div>
          <div className="lg:col-span-7">
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">
              SarynSpace delivers underwriting intelligence through SFIS® — the
              Space Finance Intelligence System — enabling structured risk
              assessment, pricing discipline, and defensible capital allocation
              in space infrastructure markets.
            </p>
            <div className="mt-6">
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <li>
                  <h4 className="font-body text-sm uppercase text-foreground/50 tracking-wider mb-1">
                    Intelligence
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Asset-level intelligence across regulatory, financial, and
                    operational signals.
                  </p>
                </li>
                <li>
                  <h4 className="font-body text-sm uppercase text-foreground/50 tracking-wider mb-1">
                    Risk
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Structured, quantitative risk assessment translating
                    space-specific uncertainty into finance-grade metrics.
                  </p>
                </li>
                <li>
                  <h4 className="font-body text-sm uppercase text-foreground/50 tracking-wider mb-1">
                    Allocation
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Forward-looking analysis supporting pricing, structuring,
                    and capital allocation decisions.
                  </p>
                </li>
              </ul>
            </div>
            <div className="h-px w-16 bg-foreground/20" />
          </div>
        </div>
        {/* The Opportunity */}
        <div className="platform-content grid lg:grid-cols-12 gap-8 lg:gap-16 mt-12">
          <div className="lg:col-span-3">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              The Opportunity
            </span>
          </div>
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-foreground leading-tight mb-4">
              Space is becoming capital-intensive infrastructure
            </h3>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-4">
              Space is becoming capital-intensive infrastructure
            </p>
            <ul className="font-body text-lg text-muted-foreground list-disc list-inside space-y-2 mb-6">
              <li>Satellites and constellations</li>
              <li>Orbital platforms and stations</li>
              <li>Space-linked ground and network systems</li>
            </ul>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              Capital is available. Risk remains opaque.
            </p>
          </div>
        </div>

        {/* The Problem */}
        <div className="platform-content grid lg:grid-cols-12 gap-8 lg:gap-16 mt-12">
          <div className="lg:col-span-3">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              The Problem
            </span>
          </div>
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-foreground leading-tight mb-4">
              The Problem
            </h3>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-4">
              Space assets lack standardized financial risk structures
            </p>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-4">
              Risk exists across space infrastructure assets, but it is not
              structured into standardized financial constructs that capital
              markets can underwrite, trade, and price.
            </p>
            <ul className="font-body text-lg text-muted-foreground list-disc list-inside space-y-2 mb-6">
              <li>
                Investors struggle to compare assets across operators and orbits
              </li>
              <li>Lenders hesitate to deploy debt at scale</li>
              <li>Founders rely on equity capital longer than necessary</li>
            </ul>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-2">
              Capital is available. Discipline is not.
            </p>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              SarynSpace applies capital-markets discipline to space
              infrastructure risk.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
