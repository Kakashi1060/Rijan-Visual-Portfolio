import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    quote: "Rijan didn't just design our logo; he translated our entire business strategy into a visual language. The motion guidelines were the cherry on top.",
    name: "Aria Chen",
    role: "Creative Director, Bloom Studio"
  },
  {
    quote: "Working with Rijan is like having a creative director and execution powerhouse in one. He pushes boundaries while respecting the brief.",
    name: "Marcus Webb",
    role: "Founder, Elevate Agency"
  },
  {
    quote: "The brand identity Rijan delivered completely changed how we position ourselves in the market. Absolute precision and exceptional taste.",
    name: "Zara Malik",
    role: "CEO, Luminary Brands"
  }
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-24 md:py-32 bg-background border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center gap-4 mb-16 overflow-hidden">
          <motion.span 
            initial={{ x: -20, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent text-sm font-mono tracking-widest uppercase"
          >
            06
          </motion.span>
          <motion.h2 
            initial={{ y: "100%" }}
            animate={isInView ? { y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="text-3xl md:text-5xl font-display font-bold"
          >
            What Clients Say
          </motion.h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ y: 50, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="p-8 md:p-10 bg-surface rounded-sm border border-white/5 flex flex-col justify-between h-full"
            >
              <div className="mb-8">
                <span className="text-4xl text-accent font-serif leading-none">"</span>
                <p className="text-foreground text-lg leading-relaxed mt-2">
                  {t.quote}
                </p>
              </div>
              <div>
                <p className="font-display font-bold text-foreground text-lg">{t.name}</p>
                <p className="text-sm text-secondary-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
