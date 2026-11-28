import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { CinematicHero } from '../hero/CinematicHero';
import { ServicesShowcaseSection } from './ServicesShowcaseSection';
import { TransformationsCoverflow } from './TransformationsCoverflow';
import { MeetOurStylists } from './MeetOurStylists';
import { AboutSection } from './AboutSection';
import { ReviewsCoverflow } from './ReviewsCoverflow';
import { GoogleMapRatingSection } from './GoogleMapRatingSection';

interface SectionTransitionProps {
  children: React.ReactNode;
  id?: string;
  isFirst?: boolean;
}

const ScrollSectionTransition: React.FC<SectionTransitionProps> = ({ children, id, isFirst }) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: isFirst ? ['start start', 'end start'] : ['start end', 'end start'],
  });

  // Coordinated scroll-linked transforms:
  // Outgoing section fades and glides upward; incoming section emerges smoothly
  const opacity = useTransform(
    scrollYProgress,
    isFirst ? [0, 0.6, 1] : [0, 0.22, 0.78, 1],
    isFirst ? [1, 1, 0.2] : [0.2, 1, 1, 0.2]
  );

  const y = useTransform(
    scrollYProgress,
    isFirst ? [0, 0.6, 1] : [0, 0.22, 0.78, 1],
    isFirst ? [0, 0, -30] : [35, 0, 0, -35]
  );

  const scale = useTransform(
    scrollYProgress,
    isFirst ? [0, 0.6, 1] : [0, 0.22, 0.78, 1],
    isFirst ? [1, 1, 0.98] : [0.98, 1, 1, 0.98]
  );

  if (shouldReduceMotion) {
    return (
      <div id={id} ref={ref} className="w-full">
        {children}
      </div>
    );
  }

  return (
    <div id={id} ref={ref} className="w-full relative">
      <motion.div
        style={{
          opacity,
          y,
          scale,
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface HomePageProps {
  isSplashComplete?: boolean;
}

export const HomePage: React.FC<HomePageProps> = () => {
  return (
    <div className="w-full bg-[#15110F] text-white select-none">
      {/* 1. Hero */}
      <ScrollSectionTransition id="section-hero" isFirst>
        <CinematicHero />
      </ScrollSectionTransition>

      {/* 2. Our Services: 3D Coverflow matching Transformations */}
      <ScrollSectionTransition id="section-services">
        <ServicesShowcaseSection />
      </ScrollSectionTransition>

      {/* 3. Signature Transformations: 3D Coverflow */}
      <ScrollSectionTransition id="section-transformations">
        <TransformationsCoverflow />
      </ScrollSectionTransition>

      {/* 4. Meet Our Experts: 3D Portrait Carousel */}
      <ScrollSectionTransition id="section-experts">
        <MeetOurStylists />
      </ScrollSectionTransition>

      {/* 5. About Perfect Shine: Philosophy & Atelier Ambience */}
      <ScrollSectionTransition id="section-about">
        <AboutSection />
      </ScrollSectionTransition>

      {/* 6. Client Reviews: Google Ratings & Verified Testimonials */}
      <ScrollSectionTransition id="section-reviews">
        <ReviewsCoverflow />
      </ScrollSectionTransition>

      {/* 7. Salon Location: Google Map Interactive Card */}
      <ScrollSectionTransition id="section-location">
        <GoogleMapRatingSection />
      </ScrollSectionTransition>
    </div>
  );
};
