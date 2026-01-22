import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function WhatIsSFIS() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sfis-intro-content", {
        opacity: 0,
        y: 25,
        duration: 0.6,
        stagger: 0.12,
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
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          {/* Left label */}
          <div className="lg:col-span-3 sfis-intro-content">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              What Is SFIS
            </span>
          </div>

          {/* Main content */}
          <div className="lg:col-span-7">
            <div className="sfis-intro-content">
              <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-foreground mb-8">
                Space Finance Intelligence System
              </h2>
            </div>

            <div className="sfis-intro-content space-y-6">
              <p className="font-body text-lg text-foreground/80 leading-relaxed">
                SFIS is SarynSpace's proprietary platform for underwriting,
                pricing, and allocating capital to space infrastructure assets.
              </p>

              <p className="font-body text-base text-muted-foreground leading-relaxed">
                SFIS integrates space-specific intelligence, structured risk
                systems, and advanced analytics into a single platform built for
                institutional decision-making.
              </p>
            </div>

            {/* Distinction statement */}
            <div className="sfis-intro-content mt-10 pt-8 border-t border-border">
              <p className="font-display text-xl text-foreground italic">
                SFIS is not a data dashboard.
              </p>
              <p className="font-display text-xl text-primary/80 dark:text-primary mt-2">
                It is an underwriting intelligence system.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
