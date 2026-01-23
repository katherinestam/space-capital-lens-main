import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Founders() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".founder-content", {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.15,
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
        <div className="founder-content grid lg:grid-cols-12 gap-8 lg:gap-16 mb-12">
          <div className="lg:col-span-3">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              Leadership
            </span>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-foreground">
              Built by capital markets practitioners
            </h2>
          </div>
        </div>

        {/* Single Founder */}
        <div className="founder-content grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-4">
            {/* Founder image: place the provided image at /founder.jpg (public folder) */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-sm overflow-hidden bg-muted">
                <img
                  src="/founder.jpg"
                  alt="Hauwa Umaru"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl lg:text-3xl font-medium text-foreground mb-1">
                  Hauwa Umaru
                </h3>
                <p className="font-body text-sm text-muted-foreground uppercase tracking-wider">
                  FCCA, MSc Finance, London Business School
                </p>
                <p className="font-body text-base text-primary/80 dark:text-primary/70 mt-1">
                  Founder & CEO
                </p>
                <p className="mt-2">
                  <a
                    href="https://www.linkedin.com/in/hauwaumaru/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-primary/80 hover:underline"
                  >
                    View LinkedIn profile
                  </a>
                </p>
              </div>

              <p className="font-body text-base lg:text-lg text-foreground/80 leading-relaxed">
                Hauwa Umaru brings deep expertise in investment management,
                private equity, and infrastructure finance. She holds an MSc
                Finance from London Business School and is a former senior
                investment professional at a sovereign investment authority,
                where she managed a $2.4B multi-asset portfolio spanning private
                equity, infrastructure, fixed income, and hedge funds.
              </p>

              <p className="font-body text-base text-muted-foreground leading-relaxed">
                Her background includes leading NAV valuations and capital calls
                for 38+ funds, supporting capital deployment in large-scale
                infrastructure projects, and serving as a technical advisor to
                the Executive Director.
              </p>

              {/* Credentials */}
              <div className="pt-4 border-t border-border">
                <div className="flex flex-wrap gap-6">
                  <div>
                    <p className="font-body text-xs uppercase tracking-wider text-muted-foreground mb-1">
                      Education
                    </p>
                    <p className="font-body text-sm text-foreground">
                      London Business School • Frankfurt School
                    </p>
                  </div>

                  <div>
                    <p className="font-body text-xs uppercase tracking-wider text-muted-foreground mb-1">
                      Credentials
                    </p>
                    <p className="font-body text-sm text-foreground">
                      FCCA • MSc Finance, London Business School
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
