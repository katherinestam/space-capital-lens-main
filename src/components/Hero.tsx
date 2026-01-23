import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "./ui/button";
const heroBg = "/hero.jpg";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.from(".hero-line", {
        y: 60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
      })
        .from(
          ".hero-subhead",
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.2",
        )
        .from(
          ".hero-cta",
          {
            opacity: 0,
            y: 15,
            duration: 0.4,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.1",
        )
        .from(
          ".hero-note",
          {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.1",
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-transparent"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${heroBg})` }}
          aria-hidden
        />
        {/* lightweight neutral overlay controlled by CSS variables (same image in both themes) */}
        <div className="hero-overlay" aria-hidden />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Title */}
          <div className="mb-8">
            <div className="overflow-hidden mb-2">
              <h1 className="hero-line hero-heading hero-text-shadow text-primary-foreground dark:text-foreground">
                Risk Intelligence
                <br />
                for Space
                <br />
                Infrastructure Capital
              </h1>
            </div>
          </div>

          {/* Subtitle */}
          <div className="space-y-4 mb-10">
            <p className="hero-subhead font-body text-lg md:text-xl text-primary-foreground/80 dark:text-foreground/70 leading-relaxed max-w-2xl">
              Built for institutional investors, lenders, and insurers
              underwriting space assets.
            </p>
            <p className="hero-subhead font-body text-base md:text-lg text-primary-foreground/60 dark:text-foreground/60 leading-relaxed max-w-2xl">
              SarynSpace delivers underwriting intelligence through SFIS® — the
              Space Finance Intelligence System.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button className="hero-cta bg-primary-foreground text-primary hover:bg-primary-foreground/90 dark:bg-foreground dark:text-background dark:hover:bg-foreground/90 font-body uppercase text-xs h-14 px-8 tracking-widest rounded-sm">
              Request access to SFIS
            </Button>
            <Button
              variant="outline"
              className="hero-cta border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 dark:border-foreground/30 dark:text-foreground dark:hover:bg-foreground/10 font-body uppercase text-xs h-14 px-8 tracking-widest rounded-sm"
            >
              Join the SFIS waitlist
            </Button>
          </div>

          {/* Note */}
          <p className="hero-note font-body text-sm text-primary-foreground/50 dark:text-foreground/50">
            SFIS is available to a limited group of institutional partners.
          </p>
        </div>
      </div>

      {/* Decorative bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-foreground/20 dark:via-foreground/10 to-transparent" />
    </section>
  );
}
