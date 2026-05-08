'use client';
import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

const Lab = () => {
    const posts = [
        { title: "Entrenando Modelos de Lenguaje Locales", date: "Dec 15, 2024", tag: "AI Research" },
        { title: "Diseño de PCBs de Alta Frecuencia", date: "Nov 28, 2024", tag: "Hardware" },
        { title: "Arquitectura de Agentes Autónomos con Venory Core", date: "Oct 10, 2024", tag: "Venory AI" },
    ];

    return (
        <section id="lab" style={{ padding: '100px 0' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.0 }}
                    style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-primary)' }}
                >
                    Venory <span style={{ color: 'var(--accent-primary)' }}>Lab</span>
                </motion.h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {posts.map((post, idx) => (
                        <GlassCard key={idx} delay={idx * 0.2} direction="up" className="cursor-pointer hover:bg-white/5">
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>{post.tag}</span>
                            <h3 style={{ fontSize: '1.25rem', margin: '10px 0', color: '#fff' }}>{post.title}</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{post.date}</p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Lab;
