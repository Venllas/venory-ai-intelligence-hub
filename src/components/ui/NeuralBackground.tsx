'use client';
import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 60; // Slightly reduced for triangle performance
const CONNECTION_DISTANCE = 3.5; // Increased connectivity
const SPEED = 0.3;

const TextureManager = {
    getGlowTexture: () => {
        if (typeof document === 'undefined') return null;
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const context = canvas.getContext('2d');
        if (context) {
            const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
            gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
            gradient.addColorStop(0.3, 'rgba(0, 242, 234, 0.8)'); // Cyan core
            gradient.addColorStop(0.6, 'rgba(0, 242, 234, 0.1)');
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            context.fillStyle = gradient;
            context.fillRect(0, 0, 64, 64);
        }
        return new THREE.CanvasTexture(canvas);
    }
};

const NeuralNetwork = ({ mode }: { mode: 'plexus' | 'grid' }) => {
    const pointsRef = useRef<THREE.Points>(null);
    const linesRef = useRef<THREE.LineSegments>(null);
    const meshRef = useRef<THREE.Mesh>(null);
    const gridRef = useRef<THREE.LineSegments>(null);

    // Initial Data
    const [particles] = useState(() => {
        return new Array(PARTICLE_COUNT).fill(0).map(() => ({
            position: new THREE.Vector3(
                (Math.random() - 0.5) * 25,
                (Math.random() - 0.5) * 25,
                (Math.random() - 0.5) * 10
            ),
            velocity: new THREE.Vector3(
                (Math.random() - 0.5) * SPEED,
                (Math.random() - 0.5) * SPEED,
                (Math.random() - 0.5) * SPEED
            ),
            phase: Math.random() * Math.PI * 2
        }));
    });

    const glowTexture = useMemo(() => TextureManager.getGlowTexture(), []);

    // 1. Points Geometry
    const pointsGeometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        const positions = new Float32Array(PARTICLE_COUNT * 3);
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        return geo;
    }, []);

    // 2. Lines Geometry
    const linesGeometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        // Max lines = N*(N-1)/2. For 60 that's 1770 lines. 2 verts per line = 3540 verts.
        const maxVerts = 5000 * 3;
        const positions = new Float32Array(maxVerts);
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        return geo;
    }, []);

    // 3. Triangles Geometry
    const meshGeometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        // Just use same max verts size for simplicity
        const maxVerts = 9000 * 3;
        const positions = new Float32Array(maxVerts);
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        return geo;
    }, []);

    useFrame((state, delta) => {
        const time = state.clock.getElapsedTime();

        // --- PLEXUS ANIMATION ---
        const positions = pointsGeometry.attributes.position.array as Float32Array;

        // Update Particles
        particles.forEach((p, i) => {
            p.position.addScaledVector(p.velocity, delta);
            p.position.y += Math.sin(time * 0.5 + p.phase) * 0.005;

            // Bounds
            if (Math.abs(p.position.x) > 14) p.velocity.x *= -1;
            if (Math.abs(p.position.y) > 14) p.velocity.y *= -1;
            if (Math.abs(p.position.z) > 8) p.velocity.z *= -1;

            positions[i * 3] = p.position.x;
            positions[i * 3 + 1] = p.position.y;
            positions[i * 3 + 2] = p.position.z;
        });
        pointsGeometry.attributes.position.needsUpdate = true;

        // Update Connections & Triangles
        const linePos = linesGeometry.attributes.position.array as Float32Array;
        const triPos = meshGeometry.attributes.position.array as Float32Array;

        let lineIdx = 0;
        let triIdx = 0;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            for (let j = i + 1; j < PARTICLE_COUNT; j++) {
                const distSq = particles[i].position.distanceToSquared(particles[j].position);
                const thresholdSq = CONNECTION_DISTANCE * CONNECTION_DISTANCE;

                if (distSq < thresholdSq) {
                    // Add Line
                    linePos[lineIdx++] = particles[i].position.x;
                    linePos[lineIdx++] = particles[i].position.y;
                    linePos[lineIdx++] = particles[i].position.z;

                    linePos[lineIdx++] = particles[j].position.x;
                    linePos[lineIdx++] = particles[j].position.y;
                    linePos[lineIdx++] = particles[j].position.z;

                    // Check for Triangles (k > j)
                    for (let k = j + 1; k < PARTICLE_COUNT; k++) {
                        const distJK = particles[j].position.distanceToSquared(particles[k].position);
                        const distKI = particles[k].position.distanceToSquared(particles[i].position);

                        if (distJK < thresholdSq && distKI < thresholdSq) {
                            // Add Triangle
                            triPos[triIdx++] = particles[i].position.x;
                            triPos[triIdx++] = particles[i].position.y;
                            triPos[triIdx++] = particles[i].position.z;

                            triPos[triIdx++] = particles[j].position.x;
                            triPos[triIdx++] = particles[j].position.y;
                            triPos[triIdx++] = particles[j].position.z;

                            triPos[triIdx++] = particles[k].position.x;
                            triPos[triIdx++] = particles[k].position.y;
                            triPos[triIdx++] = particles[k].position.z;
                        }
                    }
                }
            }
        }

        linesGeometry.setDrawRange(0, lineIdx / 3);
        linesGeometry.attributes.position.needsUpdate = true;

        meshGeometry.setDrawRange(0, triIdx / 3);
        meshGeometry.attributes.position.needsUpdate = true;
    });

    return (
        <group>
            {/* 1. Points */}
            <points ref={pointsRef} geometry={pointsGeometry}>
                <pointsMaterial
                    map={glowTexture || undefined}
                    color="#ffffff" // White core
                    size={0.5}
                    transparent
                    opacity={0.6} // Reduced from 0.9 (User Request: "bajale un poco la opacidad")
                    sizeAttenuation
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </points>

            {/* 2. Lines */}
            <lineSegments ref={linesRef} geometry={linesGeometry}>
                <lineBasicMaterial
                    color="#4facfe" // Electric Blue
                    transparent
                    opacity={0.08} // Reduced from 0.15 (User Request)
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </lineSegments>

            {/* 3. Triangles (Mesh) */}
            <mesh ref={meshRef} geometry={meshGeometry}>
                <meshBasicMaterial
                    color="#00f2ea" // Cyan tint
                    transparent
                    opacity={0.015} // Reduced from 0.03
                    side={THREE.DoubleSide}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
        </group>
    );
};

const NeuralBackground = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(circle at center, #0a0a0a 0%, #020617 100%)'
        }}>
            <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
                <NeuralNetwork mode="plexus" />
            </Canvas>
        </div>
    );
};

export default NeuralBackground;
