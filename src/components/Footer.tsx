const footerLinks = {
  platform: [
    { label: "SFIS Overview", href: "#sfis" },
    { label: "Use Cases", href: "#use-cases" },
    { label: "Documentation", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Insights", href: "#insights" },
    { label: "Careers", href: "#" },
  ],
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-background border-t border-divider">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Logo & tagline */}
          <div className="lg:col-span-4">
            <svg
              className="h-8 w-auto text-foreground mb-6"
              viewBox="0 0 200 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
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
            <p className="font-body text-sm text-foreground/50 max-w-xs">
              The underwriting intelligence layer for space infrastructure
              capital.
            </p>
          </div>

          {/* Links */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <h4 className="font-body text-xs uppercase tracking-widest text-foreground/40 mb-4">
                  Platform
                </h4>
                <ul className="space-y-3">
                  {footerLinks.platform.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="font-body text-sm text-foreground/60 hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-body text-xs uppercase tracking-widest text-foreground/40 mb-4">
                  Company
                </h4>
                <ul className="space-y-3">
                  {footerLinks.company.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="font-body text-sm text-foreground/60 hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-body text-xs uppercase tracking-widest text-foreground/40 mb-4">
                  Legal
                </h4>
                <ul className="space-y-3">
                  {footerLinks.legal.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="font-body text-sm text-foreground/60 hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-divider flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-foreground/40">
            © {new Date().getFullYear()} SarynSpace. All rights reserved.
          </p>
          <p className="font-body text-xs text-foreground/40">
            SFIS is a registered trademark of SarynSpaceT.
          </p>
        </div>
      </div>
    </footer>
  );
}
