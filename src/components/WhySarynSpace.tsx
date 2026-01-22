import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function WhySarynSpace() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".why-content", {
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
      className="py-section lg:py-section-lg bg-muted/30 dark:bg-muted/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header Row */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-12 lg:mb-16">
          <div className="lg:col-span-3 why-content">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              The Opportunity
            </span>
          </div>
          <div className="lg:col-span-7 why-content">
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-foreground">
              Space is becoming capital-intensive infrastructure
            </h2>
          </div>
        </div>

        {/* Two column content */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-3" />

          <div className="lg:col-span-4 why-content">
            <p className="font-body text-base text-foreground/80 leading-relaxed mb-6">
              Space is no longer experimental. It is becoming institutional
              infrastructure:
            </p>
            <ul className="space-y-2">
              {[
                "Satellites",
                "Orbital platforms",
                "Stations",
                "Space-linked ground systems",
              ].map((item) => (
                <li
                  key={item}
                  className="font-body text-base text-foreground flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 why-content">
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-6">
              Capital is available, but risk remains opaque.
            </p>
            <p className="font-body text-base text-muted-foreground leading-relaxed">
              Most underwriting today relies on technical diligence and
              narrative assumptions. This limits comparability, restricts debt,
              and slows capital allocation.
            </p>
          </div>
        </div>

        {/* The Problem Section */}
        <div className="mt-16 lg:mt-24 pt-12 lg:pt-16 border-t border-border">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-3 why-content">
              <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
                The Problem
              </span>
            </div>

            <div className="lg:col-span-5 why-content">
              <h3 className="font-display text-2xl font-medium text-foreground mb-6">
                Space assets lack standardized financial risk structures
              </h3>
              <p className="font-body text-base text-muted-foreground leading-relaxed">
                Risk exists across space infrastructure assets, but it is not
                structured in a way that capital markets can underwrite, price,
                or compare.
              </p>
            </div>

            <div className="lg:col-span-3 why-content">
              <p className="font-body text-sm text-foreground/70 mb-4 uppercase tracking-wide">
                As a result:
              </p>
              <ul className="space-y-3">
                <li className="font-body text-sm text-foreground/80">
                  Investors struggle to compare assets across operators and
                  orbits
                </li>
                <li className="font-body text-sm text-foreground/80">
                  Lenders hesitate to deploy debt at scale
                </li>
                <li className="font-body text-sm text-foreground/80">
                  Founders rely on equity capital longer than necessary
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Capital/Discipline statement */}
        <div className="why-content mt-12 lg:mt-16 grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-3" />
          <div className="lg:col-span-5">
            <p className="font-display text-xl text-foreground">
              Capital is available.
            </p>
            <p className="font-display text-xl text-primary/80 dark:text-primary mt-1">
              Discipline is not.
            </p>
          </div>
        </div>

        {/* Solution statement */}
        <div className="why-content mt-10 lg:mt-12 max-w-2xl lg:ml-auto lg:mr-24">
          <p className="font-display text-lg text-muted-foreground">
            SarynSpace applies capital-markets discipline to space
            infrastructure risk.
          </p>
        </div>
      </div>
    </section>
  );
}
