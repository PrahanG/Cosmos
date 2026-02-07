'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import GlitchText from '@/components/ui/GlitchText';
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import ThemeToggle from '@/components/ui/ThemeToggle';
import RealmsExploration from '@/components/home/RealmsExploration';
import EventsTimeline from '@/components/home/EventsTimeline';
import Scene3D from '@/components/home/Scene3D';
import { useTheme } from '@/context/ThemeContext';

export default function Home() {
  const { theme } = useTheme();

  return (
    <main className="relative min-h-screen flex flex-col items-center overflow-x-hidden bg-background transition-colors duration-500">
      <ThemeToggle />
      <Scene3D theme={theme} />

      {/* Fog Background - Only visible in Upside Down via CSS opacity transition or class */}
      <div className="fog-container transition-opacity duration-1000 opacity-0 data-[theme='upside-down']:opacity-100">
        <div className="fog-img"></div>
        <div className="fog-img-2"></div>
      </div>

      {/* Background Gradient Spotlights */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-stranger-red/20 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-abyss-purple/20 blur-[120px] rounded-full mix-blend-screen animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 text-center px-4 max-w-5xl mx-auto space-y-12 min-h-screen flex flex-col justify-center relative"
      >
        <div className="relative">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-stranger-red tracking-[0.3em] text-sm md:text-lg font-bold uppercase mb-6 font-[family-name:var(--font-heading)]"
          >
            GDGOC GRIET PRESENTS
          </motion.div>

          <div className="relative">
            <GlitchText
              text="COSMOS"
              className="block text-7xl md:text-9xl font-bold text-stranger-red drop-shadow-[0_0_20px_rgba(229,9,20,0.6)] font-[family-name:var(--font-heading)]"
            />
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-lg md:text-2xl text-foreground/80 max-w-2xl mx-auto font-light tracking-widest font-[family-name:var(--font-heading)]"
        >
          ENTER THE REALMS. DECODE THE UNKNOWN.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="pt-8"
        >
          <Link href="/register">
            <Button size="lg" className="animate-float group">
              ENTER THE UNKNOWN
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Realms Section */}
      <RealmsExploration />

      {/* Timeline Section */}
      <EventsTimeline />

      {/* Decorative Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-0 right-0 text-center z-10 animate-pulse text-gray-500 text-xs tracking-[0.5em]"
      >
        SCROLL TO EXPLORE
      </motion.div>
    </main>
  );
}
