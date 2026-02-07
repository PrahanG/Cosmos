'use client';

import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, useAnimations } from '@react-three/drei';
import * as THREE from 'three';
import { useEffect } from 'react';

// Preload the models
useGLTF.preload('/models/stranger_things_demogorgon_animated.glb');
useGLTF.preload('/models/abyss.glb');
useGLTF.preload('/models/castle_byers.glb');

function Rig() {
    // fast mouse tracking using a ref to avoid re-renders
    const mouse = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            // Normalize mouse position to -1 to 1
            mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return useFrame((state) => {
        // Smoothly interpolate camera position based on mouse ref
        state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mouse.current.x * 2, 0.05);
        state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, mouse.current.y * 1, 0.05);
        state.camera.lookAt(0, 0, 0);
    });
}

function Model({ url, scale = 1, position = [0, 0, 0] }: { url: string; scale?: number; position?: [number, number, number] }) {
    const { scene, animations } = useGLTF(url);
    const { actions } = useAnimations(animations, scene);

    useEffect(() => {
        // Play the first animation found
        if (actions && Object.keys(actions).length > 0) {
            const firstAction = Object.keys(actions)[0];
            actions[firstAction]?.reset().fadeIn(0.5).play();
        }
    }, [actions]);

    return (
        <group position={new THREE.Vector3(...position)} scale={scale}>
            <primitive object={scene} />
        </group>
    );
}

interface Scene3DProps {
    theme: 'retro' | 'upside-down';
    model?: 'demogorgon' | 'abyss' | 'vecna' | 'hawkins';
}

export default function Scene3D({ theme, model = 'demogorgon' }: Scene3DProps) {
    // Determine model settings
    let modelUrl = '/models/stranger_things_demogorgon_animated.glb';
    let scale = 0.2;
    let position: [number, number, number] = [0, 0, -1];

    if (model === 'abyss') {
        modelUrl = '/models/abyss.glb';
        scale = 90; // Increased scale for full immersion
        position = [-1, -4, 3]; // Moved up to the top
    }
    if (model === 'hawkins') {
        modelUrl = '/models/apocalyptic_hospital_hallway_interior.glb';
        scale = 0.5; // Increased scale for full immersion
        position = [-10, -1, -1]; // Adjusted position
    }

    if (theme === 'retro') return null; // Only show in Upside Down mode

    return (
        <div className="absolute inset-0 z-0 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <Suspense fallback={null}>
                    {/* Lighting for the Upside Down */}
                    <ambientLight intensity={1.5} color="#E50914" />
                    <spotLight position={[10, 10, 10]} angle={0.5} penumbra={1} intensity={50} color="#6c5ce7" />
                    <pointLight position={[-10, 2, -5]} intensity={20} color="#ff0000" />
                    <directionalLight position={[0, 5, 5]} intensity={10} color="#ffffff" />

                    <Model url={modelUrl} scale={scale} position={position} />
                    <Rig />

                    <Environment preset="night" />
                </Suspense>
            </Canvas>

            {/* Vignette Overlay - Only for Abyss */}
            {model === 'abyss' && (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_40%,rgba(0,0,0,0.95)_100%)] pointer-events-none" />
            )}
        </div>
    );
}
