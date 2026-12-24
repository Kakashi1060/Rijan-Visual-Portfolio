import React from 'react';
import { motion } from 'framer-motion';
import { MagneticButton } from '../ui/MagneticButton';
import heroPortrait from '@assets/hero-portrait.jpg';

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col order-2 lg:order-1">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
            className="flex flex-col"
          >
            <h1 className="font-display font-bold text-[12vw] leading-[0.85] lg:text-[8rem] tracking-tighter uppercase text-foreground mb-4">
              <span className="block overflow-hidden">
                <motion.span 
                  initial={{ y: "100%" }} 
                  animate={{ y: 0 }} 
                  transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
                  className="block"
                >
                  RIJAN
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span 
                  initial={{ y: "100%" }} 
                  animate={{ y: 0 }} 
                  transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
                  className="block text-transparent stroke-text"
                  style={{ WebkitTextStroke: '1px var(--color-foreground)' }}
                >
                  VISUAL
                </motion.span>
              </span>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
              className="text-lg md:text-xl text-secondary-foreground font-medium mb-2 mt-4 max-w-xl"
            >
              Graphic Designer &middot; Motion Designer &middot; Brand Identity
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
              className="text-sm md:text-base text-muted-foreground uppercase tracking-widest mb-10"
            >
              Visuals That Tell Stories.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
              className="flex flex-wrap gap-4"
            >
              <MagneticButton href="#work" variant="primary">
                View My Work
              </MagneticButton>
              <MagneticButton href="#contact" variant="ghost">
                Download CV
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Portrait */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
            className="relative w-full max-w-md aspect-[3/4]"
          >
            <div className="absolute inset-0 border border-accent/30 rounded-sm translate-x-4 translate-y-4" />
            <div className="relative w-full h-full overflow-hidden rounded-sm bg-surface">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
              <img 
                src={heroPortrait} 
                alt="Rijan Visual - Designer Portrait" 
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>

      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-[1px] h-12 bg-white/10 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-accent absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
