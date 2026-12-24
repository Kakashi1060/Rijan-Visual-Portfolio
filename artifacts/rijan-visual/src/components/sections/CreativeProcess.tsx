import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Research',
    desc: 'Deep diving into the brand, competitors, and target audience.',
  },
  {
    num: '02',
    title: 'Concept',
    desc: 'Exploring visual directions and structural frameworks.',
  },
  {
    num: '03',
    title: 'Design',
    desc: 'Crafting the visual identity, pixel by pixel.',
  },
  {
    num: '04',
    title: 'Motion',
    desc: 'Bringing the static designs to life with meaningful animation.',
  },
  {
    num: '05',
    title: 'Delivery',
    desc: 'Handing over polished assets and comprehensive guidelines.',
  }
];

export function CreativeProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section id="process" className="py-24 md:py-32 bg-surface" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center gap-4 mb-24 overflow-hidden">
          <motion.span 
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-accent text-sm font-mono tracking-widest uppercase"
          >
            05
          </motion.span>
          <motion.h2 
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="text-3xl md:text-5xl font-display font-bold"
          >
            How I Work
          </motion.h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Animated vertical line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-white/5 md:left-1/2 md:-translate-x-1/2" />
          <motion.div 
            className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-accent origin-top md:left-1/2 md:-translate-x-1/2"
            style={{ scaleY: scrollYProgress }}
          />

          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={step.num} className={`relative flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Number Dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-[0px] md:-translate-x-1/2 z-10 w-12 h-12 rounded-full bg-background border-2 border-accent flex items-center justify-center font-mono text-sm text-accent shadow-[0_0_15px_rgba(0,255,136,0.2)]">
                  {step.num}
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${index % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <h3 className="text-2xl font-display font-bold text-foreground mb-3">{step.title}</h3>
                    <p className="text-secondary-foreground text-lg max-w-sm ml-0 md:mx-0 md:inline-block">
                      {step.desc}
                    </p>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
