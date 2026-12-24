import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import featuredProjectImage from '@assets/featured-project.jpg';

export function FeaturedProject() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="work" className="py-24 md:py-32 bg-background border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center gap-4 mb-12 overflow-hidden">
          <motion.span 
            initial={{ x: -20, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent text-sm font-mono tracking-widest uppercase"
          >
            01
          </motion.span>
          <motion.h2 
            initial={{ y: "100%" }}
            animate={isInView ? { y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="text-3xl md:text-5xl font-display font-bold"
          >
            Featured Project
          </motion.h2>
        </div>

        <motion.div 
          ref={ref}
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
          className="relative group w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden rounded-sm bg-surface"
        >
          <div className="absolute inset-0 bg-black/40 z-10 transition-colors duration-500 group-hover:bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10" />
          
          <img 
            src={featuredProjectImage} 
            alt="Aurelia Studio Brand Identity" 
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 z-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-accent text-sm tracking-widest uppercase mb-3 font-medium">Brand Identity</p>
              <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
                Aurelia Studio
              </h3>
              <p className="text-secondary-foreground text-base md:text-lg mb-0 max-w-xl">
                A complete visual identity system built for a luxury wellness brand. Logo, typography, color systems, and motion guidelines.
              </p>
            </div>
            
            <a 
              href="#" 
              className="inline-flex items-center gap-2 text-foreground font-medium hover:text-accent transition-colors pb-1 border-b border-white/20 hover:border-accent interactive"
            >
              View Case Study 
              <span className="text-xl">&rarr;</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
