'use client';

import { useParams } from 'next/navigation';
import { events } from '@/data/events';
import Scene3D from '@/components/home/Scene3D';
import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import ParallaxIframe from '@/components/ui/ParallaxIframe';

export default function EventPage() {
    const { id } = useParams();
    const { theme } = useTheme();
    // Helper to find event (including sub-events)
    const findEvent = (id: string | string[]) => {
        const searchId = Array.isArray(id) ? id[0] : id;
        for (const evt of events) {
            if (evt.id === searchId) return evt;
            if (evt.subEvents) {
                const sub = evt.subEvents.find(s => s.id === searchId);
                if (sub) return sub;
            }
        }
        return undefined;
    };

    const event = findEvent(id || '');

    if (!event) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
                <h1 className="text-4xl font-bold">Event Not Found</h1>
            </div>
        );
    }

    // Determine which model to show directly from event data or logic
    // If it's the Upside Down main event, force castle_byers as requested
    let modelType = event.model as 'demogorgon' | 'abyss' | 'vecna' | 'hawkins' | undefined;


    if (event.id === 'the-upside-down') {
        modelType = 'vecna';
    }
    if (event.id === 'hawkins-lab-workshop') {
        modelType = 'hawkins';
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-background text-foreground transition-colors duration-500">
            {/* 3D Background - Only visible in Upside Down */}
            {event.sketchfabEmbedUrl ? (
                <ParallaxIframe src={event.sketchfabEmbedUrl} />
            ) : (
                <Scene3D theme={theme} model={modelType} />
            )}

            <div className="relative z-10 container mx-auto px-4 py-20">
                <Link href="/">
                    <Button variant="ghost" className="mb-8 group">
                        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                        BACK TO TIMELINE
                    </Button>
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto bg-transparent p-4"
                >
                    <div className="text-sm font-bold tracking-[0.3em] text-stranger-red mb-4 drop-shadow-md">
                        {event.year}
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-8 font-cinzel text-white drop-shadow-[0_0_15px_rgba(229,9,20,1)]">
                        {event.title}
                    </h1>

                    <div className="prose prose-invert max-w-none mb-12">
                        <p className="text-xl md:text-2xl leading-relaxed text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-medium">
                            {event.fullDescription || event.description}
                        </p>
                    </div>

                    {/* Sub-Events Render: Timeline Style */}
                    {event.subEvents && (
                        <div className="relative mt-20 max-w-6xl mx-auto">
                            {/* The Vein / Timeline Line */}
                            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-transparent via-stranger-red to-transparent opacity-80 shadow-[0_0_20px_#E50914]" />

                            <div className="space-y-20">
                                {event.subEvents.map((sub, idx) => (
                                    <motion.div
                                        key={sub.id}
                                        initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.8 }}
                                        className={`flex items-center justify-between w-full ${idx % 2 === 0 ? 'flex-row-reverse' : ''}`}
                                    >
                                        <div className="hidden md:block w-5/12" />

                                        {/* Center Node */}
                                        <div className="z-10 bg-black border-4 border-stranger-red w-12 h-12 flex items-center justify-center rounded-full shadow-[0_0_15px_rgba(229,9,20,0.8)] transform hover:scale-125 transition-transform duration-300">
                                            <span className="text-xl">{sub.icon}</span>
                                        </div>

                                        {/* Content Card */}
                                        <div className="w-full md:w-5/12 p-6 rounded-xl border border-white/10 bg-transparent backdrop-blur-sm shadow-[0_0_30px_rgba(229,9,20,0.1)] hover:bg-black/10 transition-all duration-300 group">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="text-xs font-bold tracking-widest text-stranger-red uppercase drop-shadow-md">
                                                    {sub.year}
                                                </div>
                                            </div>
                                            <h3 className="text-2xl font-cinzel text-white font-bold mb-3 drop-shadow-[0_0_10px_rgba(229,9,20,0.8)]">
                                                {sub.title}
                                            </h3>
                                            <p className="text-gray-100 text-lg leading-relaxed font-sans drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                                                {sub.fullDescription || sub.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-12 flex gap-4">
                        <Button size="lg" className="w-full md:w-auto">
                            REGISTER FOR EVENT
                        </Button>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
