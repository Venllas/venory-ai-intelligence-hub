'use client';
import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

const About = () => {
    return (
        <section id="about" style={{ padding: '100px 0' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.0 }}
                    style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-primary)' }}
                >
                    Sobre <span style={{ color: 'var(--accent-primary)' }}>Mí</span>
                </motion.h2>

                <GlassCard direction="left">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'center' }}>
                        <div>
                            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                                Mi nombre es <strong style={{ color: '#fff' }}>Gersson F. Ortiz Riveros</strong>. Como Ingeniero Electrónico, he dedicado mi vida profesional al desarrollo de sistemas inteligentes, diseño web de vanguardia y microelectrónica.
                            </p>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                                Mi "Gran Obra" es <strong>Venory AI</strong>, una Inteligencia Artificial que desarrollo personalmente desde hace años. Mi trabajo es integral: desde el diseño de PCBs y circuitos hasta el entrenamiento de modelos de Machine Learning y Agentes Autónomos.
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                            {['Venory AI Core', 'Diseño Electrónico', 'IA Generativa', 'Web Design'].map((stat, i) => (
                                <div key={i} style={{ flex: '1 1 120px', borderLeft: '2px solid var(--accent-primary)', paddingLeft: '15px' }}>
                                    <h3 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '5px' }}>{stat}</h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Especialidad</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </GlassCard>
            </div>
        </section>
    );
};

export default About;
