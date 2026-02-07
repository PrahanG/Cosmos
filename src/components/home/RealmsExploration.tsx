'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useState } from 'react';

const realms = [
    {
        id: 'right-side-up',
        name: 'RIGHT SIDE UP',
        subtitle: 'THE HAWKINS LAB',
        description: 'The normal human world representing structured learning, foundational concepts, and scientific exploration.',
        color: '#0984e3', // Blue
        icon: '🔬',
    },
    {
        id: 'upside-down',
        name: 'THE UPSIDE DOWN',
        subtitle: 'A DARK REFLECTION',
        description: 'A dark, infected mirror of reality representing complex problem-solving, creativity, ideation, and advanced challenges.',
        color: '#E50914', // Red
        icon: '🕸️',
    },
    {
        id: 'abyss',
        name: 'THE ABYSS',
        subtitle: 'THE VOID',
        description: 'A psychic realm influenced and controlled by human thought, technology, and unseen intelligence.',
        color: '#4b0082', // Purple
        icon: '🔮',
    },
];

export default function RealmsExploration() {
    const { theme } = useTheme();
    const [hoveredRealm, setHoveredRealm] = useState<string | null>(null);

    return (
        <section className="relative py-24 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className={`text-4xl md:text-6xl font-cinzel font-bold mb-4 ${theme === 'retro' ? 'text-gray-900' : 'text-white'}`}>
                        EXPLORE THE REALMS
                    </h2>
                    <div className="h-1 w-24 mx-auto bg-current opacity-50" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {realms.map((realm) => (
                        <motion.div
                            key={realm.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.05, y: -10 }}
                            onHoverStart={() => setHoveredRealm(realm.id)}
                            onHoverEnd={() => setHoveredRealm(null)}
                            viewport={{ once: true }}
                            className={`relative h-[400px] p-8 border backdrop-blur-md overflow-hidden group cursor-pointer transition-all duration-500
                ${theme === 'retro'
                                    ? 'bg-white/80 border-gray-400 shadow-xl hover:shadow-2xl'
                                    : 'bg-black/40 border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]'
                                }
              `}
                            style={{
                                borderColor: hoveredRealm === realm.id ? realm.color : undefined,
                                boxShadow: hoveredRealm === realm.id ? `0 0 30px ${realm.color}40` : 'var(--shadow-glow)',
                                borderRadius: 'var(--radius)',
                                borderStyle: 'var(--border-style)',
                            }}
                        >
                            {/* Animated Background Effect */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                                style={{ background: realm.color }} />

                            {/* Icon */}
                            <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                {realm.icon}
                            </div>

                            {/* Text Content */}
                            <div className="relative z-10">
                                <h3 className="text-xl md:text-2xl font-bold mb-2 tracking-widest uppercase"
                                    style={{ color: theme === 'retro' ? '#2d3436' : '#fff' }}>
                                    {realm.name}
                                </h3>
                                <div className="text-xs font-bold tracking-[0.2em] mb-4 opacity-70"
                                    style={{ color: realm.color }}>
                                    {realm.subtitle}
                                </div>
                                <p className={`text-sm leading-relaxed ${theme === 'retro' ? 'text-gray-600' : 'text-gray-400'}`}>
                                    {realm.description}
                                </p>
                            </div>

                            {/* Decorative Elements based on Realm */}
                            {realm.id === 'upside-down' && (
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                                    <svg className="w-24 h-24" viewBox="0 0 100 100" fill="currentColor">
                                        <path d="M10,10 Q50,50 90,10 T90,90 T10,90" />
                                    </svg>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
