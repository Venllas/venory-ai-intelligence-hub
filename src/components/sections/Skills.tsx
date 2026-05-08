'use client';
import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { Send } from 'lucide-react';

const Skills = () => {
    const skills = [
        { category: 'Inteligencia Artificial', items: ['Machine Learning', 'IA Generativa', 'Entrenamiento de Modelos', 'Agentes Autónomos (Venllas)', 'Python / TensorFlow / PyTorch'] },
        { category: 'Ingeniería & Hardware', items: ['Diseño Electrónico', 'Microcontroladores', 'IoT', 'Sistemas Embebidos', 'Robótica'] },
        { category: 'Full Stack & Diseño', items: ['React / Next.js', 'Diseño Web Moderno', 'Arquitectura de Software', 'Prototipado', 'Motion Design'] },
    ];

    return (
        <section id="skills" style={{ padding: '100px 0' }}>
            <div className="container">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>

                    {/* Tech Stack Section (Horizontal Layout) */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--text-primary)', textAlign: 'center' }}
                        >
                            Tech <span style={{ color: 'var(--accent-primary)' }}>Stack</span>
                        </motion.h2>

                        <div className="glowing-container">
                            {/* Horizontal Scroll / Flex Container for Skill Groups */}
                            <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
                                {skills.map((skillGroup, index) => (
                                    <GlassCard key={index} delay={index * 0.1} direction="up" style={{ flex: '1 1 300px' }}>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--accent-primary)', textAlign: 'center' }}>{skillGroup.category}</h3>
                                        <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                                            {skillGroup.items.map((item, i) => (
                                                <li key={i} style={{ color: 'var(--text-secondary)', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 12px', borderRadius: '20px', fontSize: '0.9rem' }}>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </GlassCard>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Section (Centered) */}
                    <div id="contact" style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.0 }}
                            style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-primary)', textAlign: 'center' }}
                        >
                            Start a <span style={{ color: 'var(--accent-secondary)' }}>Project</span>
                        </motion.h2>
                        <GlassCard delay={0.4} direction="up">
                            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Nombre</label>
                                        <input type="text" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', outline: 'none' }} placeholder="Tu nombre" />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Email</label>
                                        <input type="email" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', outline: 'none' }} placeholder="tu@email.com" />
                                    </div>
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Mensaje</label>
                                    <textarea rows={4} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'vertical' }} placeholder="Cuéntame sobre tu proyecto..." />
                                </div>
                                <Button variant="primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                                    Enviar Mensaje <Send size={18} />
                                </Button>
                            </form>
                        </GlassCard>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Skills;
