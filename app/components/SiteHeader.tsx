"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 border-b transition-colors duration-200 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="container-enterprise h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
            F
          </div>
          <span className="font-bold text-xl tracking-tight text-primary">
            Fintech
          </span>
        </Link>

        {/* Desktop Nav - Minimal */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/platform" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Platform
          </Link>
          <Link href="/solutions" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Solutions
          </Link>
          <Link href="/developers" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Developers
          </Link>
          <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Pricing
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-foreground hover:text-primary transition-colors hidden sm:block">
            Sign In
          </Link>
          <Link
            href="/contact"
            className="h-9 px-4 rounded-full bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center transition-colors hover:bg-primary/90 btn-premium"
          >
            Contact Sales
          </Link>
        </div>
      </div>
    </header>
  );
}
