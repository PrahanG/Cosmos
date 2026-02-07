'use client';

import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="fixed top-6 right-6 z-50 p-2 rounded-full border border-white/10 backdrop-blur-md bg-black/30 transition-all hover:scale-110 group"
            aria-label="Toggle Reality"
        >
            <div className="relative w-14 h-8 bg-gray-800 rounded-full p-1 flex items-center">
                {/* Background styles for the switch */}
                <div className={`absolute inset-0 rounded-full transition-colors duration-500 ${theme === 'retro' ? 'bg-yellow-400/20' : 'bg-red-900/40'}`} />

                {/* The Knob */}
                <motion.div
                    className="w-6 h-6 rounded-full shadow-md flex items-center justify-center relative z-10"
                    animate={{
                        x: theme === 'retro' ? 0 : 24,
                        backgroundColor: theme === 'retro' ? '#fbbf24' : '#E50914',
                    }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                    <motion.div
                        initial={false}
                        animate={{ rotate: theme === 'retro' ? 0 : 180 }}
                    >
                        {theme === 'retro' ? (
                            <Sun className="w-4 h-4 text-white" />
                        ) : (
                            <Moon className="w-4 h-4 text-black" />
                        )}
                    </motion.div>
                </motion.div>
            </div>
            <span className="absolute top-10 right-0 text-[10px] font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity text-white w-24 text-right">
                {theme === 'retro' ? 'REALITY' : 'THE UPSIDE DOWN'}
            </span>
        </button>
    );
}
