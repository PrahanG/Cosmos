'use client';

import { motion } from 'framer-motion';
import GlitchText from '@/components/ui/GlitchText';
import Button from '@/components/ui/Button';
import { useState } from 'react';

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        college: '',
        year: '',
        branch: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // TODO: Add backend integration
    };

    return (
        <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-upside-down-bg py-10">
            {/* Fog Background */}
            <div className="fog-container">
                <div className="fog-img"></div>
                <div className="fog-img-2"></div>
            </div>

            {/* Background Gradient Spotlights */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-stranger-red/20 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-abyss-purple/20 blur-[120px] rounded-full mix-blend-screen animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            <div className="z-10 w-full max-w-md px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="bg-black/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-[0_0_30px_rgba(229,9,20,0.1)]"
                >
                    <div className="text-center mb-8">
                        <GlitchText
                            text="JOIN THE PARTY"
                            className="text-3xl md:text-4xl font-cinzel font-bold text-stranger-red mb-2"
                        />
                        <p className="text-gray-400 text-sm tracking-widest uppercase">Enter your details</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-stranger-red/50 focus:ring-1 focus:ring-stranger-red/50 transition-all font-light tracking-wide"
                                required
                            />
                        </div>

                        <div>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-stranger-red/50 focus:ring-1 focus:ring-stranger-red/50 transition-all font-light tracking-wide"
                                required
                            />
                        </div>

                        <div>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-stranger-red/50 focus:ring-1 focus:ring-stranger-red/50 transition-all font-light tracking-wide"
                                required
                            />
                        </div>

                        <div>
                            <input
                                type="text"
                                name="college"
                                placeholder="College Name"
                                value={formData.college}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-stranger-red/50 focus:ring-1 focus:ring-stranger-red/50 transition-all font-light tracking-wide"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="text"
                                name="year"
                                placeholder="Year"
                                value={formData.year}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-stranger-red/50 focus:ring-1 focus:ring-stranger-red/50 transition-all font-light tracking-wide"
                                required
                            />
                            <input
                                type="text"
                                name="branch"
                                placeholder="Branch"
                                value={formData.branch}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-stranger-red/50 focus:ring-1 focus:ring-stranger-red/50 transition-all font-light tracking-wide"
                                required
                            />
                        </div>

                        <div className="pt-4">
                            <Button type="submit" size="lg" className="w-full group">
                                REGISTER
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </main>
    );
}
