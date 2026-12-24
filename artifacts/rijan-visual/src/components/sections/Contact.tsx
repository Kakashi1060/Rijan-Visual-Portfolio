import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MagneticButton } from '../ui/MagneticButton';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="contact" className="py-24 md:py-40 bg-surface relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          ref={ref}
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <span className="text-accent text-sm font-mono tracking-widest uppercase mb-6 inline-block">
            07 &mdash; Let's Create Together
          </span>
          
          <h2 className="text-5xl md:text-7xl lg:text-[6rem] font-display font-bold text-foreground leading-[1.1] mb-8 tracking-tighter">
            Have a project <br />
            in mind?
          </h2>
          
          <p className="text-xl text-secondary-foreground mb-12 max-w-2xl mx-auto">
            I'm currently available for freelance work. Reach out and let's build something worth remembering.
          </p>

          <MagneticButton href="mailto:rijan@rijanvisual.com" variant="primary" className="text-lg px-12 py-6 rounded-full mb-20">
            Start a Project
          </MagneticButton>

          {/* Social Links */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-12 border-t border-white/10 pt-12 w-full">
            <a href="mailto:rijan@rijanvisual.com" className="text-secondary-foreground hover:text-accent transition-colors font-medium">Email</a>
            <a href="#" className="text-secondary-foreground hover:text-accent transition-colors font-medium">Instagram</a>
            <a href="#" className="text-secondary-foreground hover:text-accent transition-colors font-medium">Behance</a>
            <a href="#" className="text-secondary-foreground hover:text-accent transition-colors font-medium">LinkedIn</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
