import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import project1 from '@assets/project-1.jpg';
import project2 from '@assets/project-2.jpg';
import project3 from '@assets/project-3.jpg';
import project4 from '@assets/project-4.jpg';

const projects = [
  {
    id: 1,
    title: 'Neon Drift',
    category: 'Motion Design',
    image: project1,
    description: 'Abstract 3D motion sequence exploring light and form.'
  },
  {
    id: 2,
    title: 'Lumina',
    category: 'Brand Identity',
    image: project2,
    description: 'Minimalist brand system for a high-end architectural firm.'
  },
  {
    id: 3,
    title: 'Vogue Tech',
    category: 'Print Design',
    image: project3,
    description: 'Editorial layout for a conceptual tech fashion magazine.'
  },
  {
    id: 4,
    title: 'Soundscapes',
    category: 'Poster Design',
    image: project4,
    description: 'Typographic exploration for an electronic music festival.'
  }
];

export function SelectedProjects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center gap-4 mb-16 overflow-hidden">
          <motion.span 
            initial={{ x: -20, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent text-sm font-mono tracking-widest uppercase"
          >
            02
          </motion.span>
          <motion.h2 
            initial={{ y: "100%" }}
            animate={isInView ? { y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="text-3xl md:text-5xl font-display font-bold"
          >
            Selected Work
          </motion.h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ y: 50, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: index * 0.1 + 0.2 }}
              className="group relative flex flex-col gap-4 cursor-pointer"
            >
              <div className="relative w-full aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-sm bg-surface interactive">
                <div className="absolute inset-0 bg-black/50 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Hover Reveal Content */}
                <div className="absolute inset-0 p-8 z-20 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                  <p className="text-foreground text-sm mb-4 max-w-sm">
                    {project.description}
                  </p>
                  <div className="inline-flex items-center gap-2 text-accent font-medium">
                    View Project <span className="text-xl">&rarr;</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <h3 className="text-xl md:text-2xl font-display font-bold text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <span className="text-xs uppercase tracking-widest text-muted-foreground border border-white/10 px-3 py-1 rounded-full">
                  {project.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-20 flex justify-center"
        >
          <a href="#" className="inline-flex items-center gap-2 text-foreground font-medium hover:text-accent transition-colors pb-1 border-b border-white/20 hover:border-accent">
            View Archive <span className="text-xl">&rarr;</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
