'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useEffect, useState } from 'react';

export default function PortalTransition() {
    const { theme } = useTheme();
    const [isPresent, setIsPresent] = useState(false);

    useEffect(() => {
        // Trigger animation on theme change
        setIsPresent(true);
        const timer = setTimeout(() => setIsPresent(false), 1500);
        return () => clearTimeout(timer);
    }, [theme]);

    // Don't run on initial load if we want, or do. 
    // For now, let's keep it simple.

    return (
        <AnimatePresence>
            {isPresent && (
                <motion.div
                    className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center overflow-hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="absolute inset-0 bg-black/80"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />

                    <motion.div
                        className="absolute bg-red-600 rounded-full blur-[100px] mix-blend-screen"
                        initial={{ width: '0%', height: '2px' }}
                        animate={{ width: ['0%', '150%', '150%'], height: ['2px', '5px', '200vh'] }}
                        transition={{ duration: 1, ease: 'easeInOut' }}
                    />

                </motion.div>
            )}
        </AnimatePresence>
    );
}
