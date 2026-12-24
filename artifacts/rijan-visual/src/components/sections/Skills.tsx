import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SiFigma, SiBlender } from 'react-icons/si';
import { Layers, PenTool, Clapperboard, Film, Box } from 'lucide-react';

const skills = [
  { name: 'Adobe Photoshop', icon: Layers, desc: 'Photo manipulation & compositing.' },
  { name: 'Adobe Illustrator', icon: PenTool, desc: 'Vector art & brand systems.' },
  { name: 'After Effects', icon: Clapperboard, desc: 'Motion graphics & animation.' },
  { name: 'Figma', icon: SiFigma, desc: 'UI/UX design & prototyping.' },
  { name: 'Premiere Pro', icon: Film, desc: 'Video editing & grading.' },
  { name: 'Blender', icon: SiBlender, desc: '3D modeling & rendering.', badge: 'Learning' },
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="skills" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -right-[20%] top-0 w-[50%] h-full bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex items-center gap-4 mb-16 overflow-hidden">
          <motion.span 
            initial={{ x: -20, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent text-sm font-mono tracking-widest uppercase"
          >
            04
          </motion.span>
          <motion.h2 
            initial={{ y: "100%" }}
            animate={isInView ? { y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="text-3xl md:text-5xl font-display font-bold"
          >
            Tools & Expertise
          </motion.h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ y: 30, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-sm bg-card border border-card-border hover:border-accent/50 transition-colors relative overflow-hidden"
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-4 bg-background rounded-sm text-foreground group-hover:text-accent transition-colors">
                      <Icon className="w-8 h-8" />
                    </div>
                    {skill.badge && (
                      <span className="text-[10px] uppercase tracking-widest px-2 py-1 border border-white/10 rounded-full text-muted-foreground">
                        {skill.badge}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-secondary-foreground">
                    {skill.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
