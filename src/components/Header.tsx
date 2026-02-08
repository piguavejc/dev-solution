"use client";

import { Code2, Menu, X } from "lucide-react";
import React, { useRef, useState } from "react";

import { Button } from "@/src/components/ui/Button";
import gsap from "gsap";
import { useRouter } from "next/navigation";

const navItems = [
  { label: "Inicio", href: "#hero" },
  { label: "Servicios", href: "#services" },
  { label: "Sobre mí", href: "#about" },
  { label: "Contacto", href: "#contact" },
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const navRef = useRef<HTMLDivElement>(null);

  // Animación con gsap al hacer click en los botones de navegación
  const animateNavClick = (target: HTMLElement | null) => {
    if (!target) return;
    gsap.fromTo(
      target,
      { scale: 1, boxShadow: "0 0 0 0 #3b82f6" },
      {
        scale: 1.12,
        boxShadow: "0 0 0 4px #3b82f6aa",
        duration: 0.18,
        yoyo: true,
        repeat: 1,
        ease: "power2.out",
        clearProps: "all",
      },
    );
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavigation = (
    href: string,
    e?: React.MouseEvent<HTMLButtonElement>,
  ) => {
    setIsOpen(false);
    if (e) animateNavClick(e.currentTarget);
    setTimeout(() => router.push(href), 180);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md shadow-lg border-b border-slate-800/40">
      <div
        ref={navRef}
        className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between"
      >
        <div
          onClick={() => router.push("/")}
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <Code2 className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-200" />
          <span className="font-bold text-xl hidden sm:block tracking-tight text-white group-hover:text-primary transition-colors">
            DevSolutions
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={(e) => handleNavigation(item.href, e)}
              className="text-sm font-semibold px-3 py-1 rounded-md transition-all duration-200 hover:text-primary hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/40 bg-transparent border-none cursor-pointer text-white shadow-none"
            >
              {item.label}
            </button>
          ))}
          <Button
            size="sm"
            className="ml-2 font-bold shadow-md"
            onClick={(e) => handleNavigation("#contact", e)}
          >
            Contratar
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-white hover:text-primary focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background/95 border-b border-slate-800/40 animate-in slide-in-from-top-5 shadow-lg">
          <div className="flex flex-col p-4 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={(e) => handleNavigation(item.href, e)}
                className="text-base font-semibold py-2 px-3 rounded-md hover:text-primary hover:bg-primary/10 text-left bg-transparent border-none text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                {item.label}
              </button>
            ))}
            <Button
              className="w-full font-bold shadow-md"
              onClick={(e) => handleNavigation("#contact", e)}
            >
              Contratar
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
