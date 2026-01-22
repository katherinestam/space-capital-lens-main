import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Platform", href: "#platform" },
  { label: "SFIS", href: "#sfis" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Insights", href: "#insights" },
];

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".header-item", {
        y: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.2,
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-sm border-b border-divider"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <a href="/" className="header-item flex items-center gap-3">
            <svg
              className="h-8 w-auto text-foreground"
              viewBox="0 0 200 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Orbital arc with star */}
              <path
                d="M30 35 Q60 5, 90 10"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M88 8 L90 3 L92 8 L97 10 L92 12 L90 17 L88 12 L83 10 Z"
                fill="currentColor"
              />
              {/* SARYN text */}
              <text
                x="30"
                y="42"
                fontFamily="Georgia, serif"
                fontSize="28"
                fontWeight="500"
                fill="currentColor"
                letterSpacing="3"
              >
                SARYN
              </text>
            </svg>
          </a>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="header-item font-body text-sm text-foreground/70 hover:text-foreground transition-colors duration-200 tracking-wide"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a
              href="#request-access"
              className="header-item hidden sm:inline-flex items-center justify-center h-10 px-6 font-body text-xs uppercase tracking-widest bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-all duration-200"
            >
              Request Access
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
