'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function ParticleEffects() {
    const [particles, setParticles] = useState<any[]>([]);

    useEffect(() => {
        const newParticles = [...Array(10)].map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 2,
            xOffset: Math.random() * 40 - 20,
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="absolute inset-0 pointer-events-none">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute w-1 h-1 bg-white rounded-full opacity-50"
                    animate={{
                        y: [0, -100],
                        x: p.xOffset,
                        opacity: [0, 0.8, 0],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay,
                    }}
                    style={{
                        left: p.left,
                        top: p.top,
                    }}
                />
            ))}
        </div>
    );
}
