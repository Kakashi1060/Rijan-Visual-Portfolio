import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="font-display font-bold text-xl tracking-wider text-foreground z-50 relative">
            RIJAN VISUAL
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-secondary-foreground hover:text-accent transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="px-6 py-2 border border-accent/50 text-accent hover:bg-accent hover:text-black transition-all duration-300 rounded-sm text-sm font-medium ml-4"
            >
              Hire Me
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden flex flex-col justify-center gap-[6px] w-8 h-8 z-50 relative interactive"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className={`block w-full h-[2px] bg-foreground transition-transform duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[8px]' : ''}`} />
            <span className={`block w-full h-[2px] bg-foreground transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-full h-[2px] bg-foreground transition-transform duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`} />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={mobileMenuOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, pointerEvents: "auto", clipPath: "circle(150% at calc(100% - 40px) 40px)" },
          closed: { opacity: 0, pointerEvents: "none", clipPath: "circle(0% at calc(100% - 40px) 40px)" }
        }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 bg-surface z-40 flex flex-col justify-center px-12"
      >
        <nav className="flex flex-col gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-4xl font-display font-bold text-foreground hover:text-accent transition-colors"
              variants={{
                open: { y: 0, opacity: 1, transition: { delay: 0.1 * i + 0.2 } },
                closed: { y: 20, opacity: 0 }
              }}
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-8 text-xl text-accent border-b border-accent pb-1 w-fit"
            variants={{
              open: { y: 0, opacity: 1, transition: { delay: 0.7 } },
              closed: { y: 20, opacity: 0 }
            }}
          >
            Hire Me &rarr;
          </motion.a>
        </nav>
      </motion.div>
    </>
  );
}
