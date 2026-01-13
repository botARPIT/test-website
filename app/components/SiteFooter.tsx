import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "Global Payments", href: "#" },
    { label: "Platforms & Marketplaces", href: "#" },
    { label: "Issuing", href: "#" },
    { label: "Fraud Protection", href: "#" },
    { label: "Authentication", href: "#" },
    { label: "Terminal", href: "#" },
  ],
  Developers: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Status", href: "#" },
    { label: "Client Libraries", href: "#" },
    { label: "Test Cards", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Customers", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Environment", href: "#" },
    { label: "Partners", href: "#" },
  ],
  Resources: [
    { label: "Support", href: "#" },
    { label: "Contact Sales", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Guides", href: "#" },
    { label: "Events", href: "#" },
  ],
};

const legal = ["Privacy Policy", "Terms of Service", "Cookie Settings", "Compliance"];

export function SiteFooter() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8">
      <div className="container-enterprise">
        {/* Main Grid: Product, Devs, Company, Resources */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          
          {/* Brand Column (Mobile: Full width, Desktop: 1 col) */}
          <div className="col-span-2 lg:col-span-1 mb-8 lg:mb-0">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-6 h-6 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs">
                F
              </div>
              <span className="font-bold text-lg tracking-tight text-primary">
                Fintech
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Financial infrastructure for the internet. Building the economic rails of the future.
            </p>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="flex flex-col gap-4">
              <h4 className="font-semibold text-sm text-foreground tracking-wide">
                {category}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href} 
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar: Legal & Copyright */ }
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Fintech Inc. All rights reserved.
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            {legal.map((item) => (
              <Link 
                key={item} 
                href="#" 
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
