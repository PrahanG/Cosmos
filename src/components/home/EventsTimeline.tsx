import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import ParticleEffects from '@/components/home/ParticleEffects';
import { events } from '@/data/events';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export default function EventsTimeline() {
    const { theme } = useTheme();

    return (
        <div className="relative py-20 px-4 max-w-6xl mx-auto">
            <h2 className={`text-4xl md:text-6xl font-cinzel font-bold text-center mb-16 ${theme === 'retro' ? 'text-blue-600 drop-shadow-md' : 'text-stranger-red drop-shadow-[0_0_15px_rgba(229,9,20,0.8)]'}`}>
                TIMELINE OF EVENTS
            </h2>

            <div className="relative">
                {/* The Vein / Timeline Line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-2 h-full bg-gradient-to-b from-transparent via-current to-transparent opacity-80"
                    style={{
                        background: theme === 'retro'
                            ? 'linear-gradient(180deg, transparent, #0984e3, transparent)'
                            : 'linear-gradient(180deg, transparent, #8B0000, transparent)',
                        boxShadow: theme === 'upside-down' ? '0 0 20px #E50914' : 'none'
                    }}
                />

                {/* Floating Particles / Spores for Upside Down */}
                {theme === 'upside-down' && (
                    <ParticleEffects />
                )}

                <div className="space-y-20">
                    {events.map((event, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className={`flex items-center justify-between w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
                        >
                            <div className="hidden md:block w-5/12" />

                            {/* Center Node */}
                            <div className="z-10 bg-black border-4 w-12 h-12 flex items-center justify-center transform hover:scale-125 transition-transform duration-300"
                                style={{
                                    borderColor: theme === 'retro' ? '#0984e3' : '#E50914',
                                    borderRadius: 'var(--radius)'
                                }}>
                                <span className="text-xl">{event.icon}</span>
                            </div>

                            {/* Content Card */}
                            <div className={`w-full md:w-5/12 p-6 border backdrop-blur-sm transition-all duration-500 hover:shadow-2xl flex flex-col items-start
                ${theme === 'retro'
                                    ? 'bg-white/90 border-blue-200 shadow-lg text-gray-800'
                                    : 'bg-black/60 border-red-900/50 shadow-[0_0_20px_rgba(229,9,20,0.2)] text-gray-200'
                                }`}
                                style={{
                                    borderRadius: 'var(--radius)',
                                    borderStyle: 'var(--border-style)'
                                }}
                            >
                                <div className={`text-sm font-bold tracking-widest mb-1 ${theme === 'retro' ? 'text-blue-500' : 'text-stranger-red'}`}>
                                    {event.year}
                                </div>
                                <h3 className={`text-2xl font-bold mb-2 ${theme === 'retro' ? 'text-gray-900' : 'text-white'}`}>
                                    {event.title}
                                </h3>
                                <p className={`mb-4 ${theme === 'retro' ? 'text-gray-600' : 'text-gray-400'}`}>
                                    {event.description}
                                </p>

                                <Link href={`/events/${event.id}`}>
                                    <Button size="sm" variant={theme === 'retro' ? 'outline' : 'primary'} className="group">
                                        KNOW MORE
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
