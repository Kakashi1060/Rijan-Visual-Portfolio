import React, { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { Navigation } from '@/components/sections/Navigation';
import { Hero } from '@/components/sections/Hero';
import { FeaturedProject } from '@/components/sections/FeaturedProject';
import { SelectedProjects } from '@/components/sections/SelectedProjects';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { CreativeProcess } from '@/components/sections/CreativeProcess';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

export default function Portfolio() {
  const [loading, setLoading] = useState(true);
  const handleLoadComplete = useCallback(() => setLoading(false), []);

  return (
    <div className="bg-background min-h-screen text-foreground relative selection:bg-accent selection:text-black">
      <CustomCursor />

      {/* Loading screen is a fixed overlay — main content always renders beneath it */}
      <AnimatePresence>
        {loading && (
          <LoadingScreen onComplete={handleLoadComplete} />
        )}
      </AnimatePresence>

      <main>
        <Navigation />
        <Hero />
        <FeaturedProject />
        <SelectedProjects />
        <About />
        <Skills />
        <CreativeProcess />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
