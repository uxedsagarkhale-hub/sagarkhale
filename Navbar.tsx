"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, HERO_FIRST_NAME } from "@/lib/constants";
import Image from "next/image";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const scrollingDown = currentScrollY > lastScrollY.current;
        const atTop = currentScrollY < 80;

        setIsAtTop(atTop);

        if (atTop) {
          // Always show full nav at top
          setIsVisible(true);
        } else if (scrollingDown && currentScrollY > 200) {
          // Hide when scrolling down past 200px
          setIsVisible(false);
        } else if (!scrollingDown) {
          // Show when scrolling up
          setIsVisible(true);
        }

        lastScrollY.current = currentScrollY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY,
          behavior: "smooth",
        });
      }
      setMobileOpen(false);
    }
  };

  return (
    <>
      {/* ── FULL NAV (at top of page) ── */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{
          y: isAtTop ? 0 : -100,
          opacity: isAtTop ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-transparent py-4"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="group block"
            data-cursor-hover
          >
            <div className="relative h-8 w-auto flex items-center transition-transform duration-300 group-hover:rotate-[5deg] group-hover:scale-110">
              <Image 
                src="/images/logo-sk.png"
                alt="Logo"
                width={80}
                height={32}
                className="h-8 w-auto object-contain"
                priority
              />
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 bg-surface/50 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/5 shadow-inner">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-muted-light hover:text-white transition-colors duration-200"
                data-cursor-hover
              >
                {link.label}
              </a>
            ))}
          </div>
          
          <div className="hidden md:block">
            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, "#contact")}
              className="px-5 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-accent hover:text-white transition-colors duration-300 shadow-md"
              data-cursor-hover
            >
              Get in touch
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 z-50 relative"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-cursor-hover
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-0.5 bg-white"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-0.5 bg-white"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-0.5 bg-white"
            />
          </button>
        </div>
      </motion.nav>

      {/* ── NOTCH PILL (appears when scrolled & scrolling up) ── */}
      <AnimatePresence>
        {!isAtTop && isVisible && (
          <motion.nav
            initial={{ y: -80, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -80, opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden md:block"
          >
            <div className="flex items-center gap-6 bg-[#1a1a1a]/90 backdrop-blur-2xl px-4 py-2.5 rounded-full border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              {/* Logo inside pill */}
              <a
                href="#hero"
                onClick={(e) => handleNavClick(e, "#hero")}
                className="group flex items-center"
                data-cursor-hover
              >
                <div className="relative h-6 w-auto flex items-center">
                  <Image 
                    src="/images/logo-sk.png"
                    alt="Logo"
                    width={60}
                    height={24}
                    className="h-6 w-auto object-contain"
                  />
                </div>
              </a>

              {/* Separator */}
              <div className="w-px h-5 bg-white/15" />

              {/* Nav links */}
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 whitespace-nowrap"
                  data-cursor-hover
                >
                  {link.label}
                </a>
              ))}

              {/* Separator */}
              <div className="w-px h-5 bg-white/15" />

              {/* CTA */}
              <a 
                href="#contact" 
                onClick={(e) => handleNavClick(e, "#contact")}
                className="px-4 py-1.5 rounded-full bg-accent text-white font-semibold text-sm hover:bg-accent/90 transition-colors duration-300 whitespace-nowrap"
                data-cursor-hover
              >
                Contact
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-bg pt-24 px-8 md:hidden flex flex-col"
          >
            <div className="flex flex-col gap-8 mt-12">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e as any, link.href)}
                  className="text-4xl font-bold text-text hover:text-accent transition-colors"
                  data-cursor-hover
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-8 mt-8 border-t border-border"
              >
                <a 
                  href="#contact" 
                  onClick={(e) => handleNavClick(e as any, "#contact")}
                  className="inline-flex px-8 py-4 rounded-full bg-accent text-white font-semibold text-lg"
                >
                  Get in touch
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
