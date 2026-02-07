'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface ParallaxIframeProps {
    src: string;
}

export default function ParallaxIframe({ src }: ParallaxIframeProps) {
    const ref = useRef<HTMLDivElement>(null);

    // Mouse position values
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring animation for the tilt
    const mouseX = useSpring(x, { stiffness: 50, damping: 20 });
    const mouseY = useSpring(y, { stiffness: 50, damping: 20 });

    // Map mouse position to rotation values
    // X position affects Y rotation (left/right tilt)
    // Y position affects X rotation (up/down tilt)
    const rotateX = useTransform(mouseY, [-0.5, 0.5], [5, -5]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-5, 5]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Normalize coordinates to -0.5 to 0.5
            const normX = (e.clientX / window.innerWidth) - 0.5;
            const normY = (e.clientY / window.innerHeight) - 0.5;

            x.set(normX);
            y.set(normY);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [x, y]);

    return (
        <div style={{ perspective: 1000 }} className="absolute inset-0 overflow-hidden bg-black">
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    scale: 1.2, // Scale up to hide edges when tilting
                }}
                className="w-full h-full"
            >
                <div className="absolute inset-0 pointer-events-none"> {/* Disable interaction for "Fixed" feel */}
                    <iframe
                        title="Background Model"
                        src={src}
                        className="w-full h-full border-none"
                        allow="autoplay; fullscreen; xr-spatial-tracking"
                    />
                </div>
            </motion.div>

            {/* Overlay to further hide embed "feel" (slight vignette/darkness) */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.3)_60%,rgba(0,0,0,0.8)_100%)]" />
        </div>
    );
}
