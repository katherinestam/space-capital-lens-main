import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export function AccessCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-content", {
        opacity: 0,
        y: 25,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-section lg:py-section-lg bg-primary/5 dark:bg-muted/20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-3 cta-content">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              Get Started
            </span>
          </div>

          <div className="lg:col-span-7">
            <div className="cta-content">
              <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-foreground mb-4">
                Access SFIS
              </h2>
              <p className="font-body text-base text-muted-foreground mb-8 max-w-xl">
                SFIS is currently available to a limited group of institutional
                partners. Access is granted on a rolling basis.
              </p>
            </div>

            <div className="cta-content flex flex-wrap gap-4">
              <Button size="lg" className="rounded-sm">
                Request access to SFIS
              </Button>
              <Button size="lg" variant="outline" className="rounded-sm">
                Join the SFIS waitlist
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
