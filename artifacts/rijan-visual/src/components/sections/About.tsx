import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import aboutPortrait from '@assets/about-portrait.jpg';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="about" className="py-24 md:py-32 bg-surface">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Left: Portrait */}
          <div className="lg:col-span-5 relative">
            <motion.div
              ref={ref}
              initial={{ x: -50, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="relative w-full aspect-[3/4] rounded-sm overflow-hidden"
            >
              <div className="absolute inset-0 bg-black/20 z-10 mix-blend-overlay" />
              <img 
                src={aboutPortrait} 
                alt="Rijan working in studio" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              {/* Corner Accents */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-accent z-20" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-accent z-20" />
            </motion.div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-8 overflow-hidden">
              <motion.span 
                initial={{ x: -20, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-accent text-sm font-mono tracking-widest uppercase"
              >
                03
              </motion.span>
              <motion.h2 
                initial={{ y: "100%" }}
                animate={isInView ? { y: 0 } : {}}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                className="text-3xl md:text-5xl font-display font-bold"
              >
                About Me
              </motion.h2>
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6 text-secondary-foreground text-lg leading-relaxed"
            >
              <p>
                <strong className="text-foreground">I'm Rijan</strong> — a designer obsessed with the space where art meets strategy. I build brands that don't just look good, they feel right.
              </p>
              <p>
                With 4+ years of experience in graphic design, motion, and brand identity, I work with studios, agencies, and ambitious founders who want their brand to say something before anyone speaks.
              </p>
              
              <div className="my-8 p-6 md:p-8 border-l-2 border-accent bg-background/50 rounded-r-sm">
                <p className="text-foreground text-xl font-medium italic mb-2">
                  "My mission is to make the invisible visible — turning strategy into visuals that resonate."
                </p>
              </div>

              <p className="font-display text-2xl md:text-3xl text-foreground font-bold tracking-tight">
                Design isn't decoration. <br />
                <span className="text-accent">It's communication.</span>
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
