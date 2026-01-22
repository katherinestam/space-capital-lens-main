import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const audiences = [
  {
    id: "investors",
    title: "Investors & Funds",
    points: [
      "Faster underwriting cycles",
      "Comparable asset decisions",
      "Investment committee-ready analysis",
    ],
  },
  {
    id: "lenders",
    title: "Lenders & Credit Providers",
    points: [
      "Clear risk decomposition",
      "Accurate pricing and covenants",
      "Confidence to deploy debt",
    ],
  },
  {
    id: "founders",
    title: "Founders & Operators",
    points: [
      "Access to non-dilutive capital",
      "Lower cost of capital",
      "Institutional credibility",
    ],
  },
];

export function Audience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState("investors");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".audience-content", {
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

  const activeAudience = audiences.find((a) => a.id === activeTab);

  return (
    <section
      ref={sectionRef}
      className="py-section lg:py-section-lg bg-muted/30 dark:bg-muted/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-12">
          <div className="lg:col-span-3 audience-content">
            <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              Who It's For
            </span>
          </div>
          <div className="lg:col-span-7 audience-content">
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-foreground">
              Who SFIS Is For
            </h2>
          </div>
        </div>

        {/* Tab navigation and content */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-3" />
          <div className="lg:col-span-7">
            {/* Tabs */}
            <div className="audience-content flex flex-wrap gap-2 mb-8">
              {audiences.map((audience) => (
                <button
                  key={audience.id}
                  onClick={() => setActiveTab(audience.id)}
                  className={`font-body text-sm px-4 py-2 rounded-sm transition-colors ${
                    activeTab === audience.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {audience.title}
                </button>
              ))}
            </div>

            {/* Active content */}
            <div className="audience-content card-institutional rounded-sm p-8">
              <h3 className="font-display text-xl font-medium text-foreground mb-6">
                {activeAudience?.title}
              </h3>
              <ul className="space-y-4">
                {activeAudience?.points.map((point, index) => (
                  <li
                    key={index}
                    className="font-body text-base text-foreground/80 flex items-start gap-3"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
