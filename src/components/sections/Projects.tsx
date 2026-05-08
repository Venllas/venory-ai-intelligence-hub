'use client';
import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import { Github, ExternalLink, Cpu, Brain, Layout } from 'lucide-react';

const projects = [
    {
        title: 'Venory Autonomous Agent',
        description: 'Arquitectura de agente IA capaz de realizar tareas complejas de planificación y ejecución. Integra memoria a largo plazo y razonamiento recursivo.',
        tags: ['Python', 'LangChain', 'OpenAI API', 'Vector DB'],
        icon: <Brain size={40} color="#00f2ea" />,
        link: '#'
    },
    {
        title: 'Neural PCB Controller',
        description: 'Diseño de PCB de alta densidad para control de robótica con procesamiento en el borde (Edge AI). Optimizado para baja latencia.',
        tags: ['Altium Designer', 'ESP32', 'C++'],
        icon: <Cpu size={40} color="#4facfe" />,
        link: '#'
    },
    {
        title: 'Generative UI System',
        description: 'Sistema de diseño web que se adapta dinámicamente al contenido generado por IA, creando interfaces fluidas en tiempo real.',
        tags: ['Next.js', 'React Three Fiber', 'Tailwind'],
        icon: <Layout size={40} color="#00f2ea" />,
        link: '#'
    }
];

const Projects = () => {
    return (
        <section id="projects" style={{ padding: '100px 0' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.0 }}
                    style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--text-primary)' }}
                >
                    Portafolio <span style={{ color: 'var(--accent-secondary)' }}>Selecto</span>
                </motion.h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                    {projects.map((project, index) => (
                        <GlassCard key={index} delay={index * 0.1} direction="up" className="project-card">
                            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '12px' }}>
                                    {project.icon}
                                </div>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                                    <a href={project.link} style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}><Github size={20} /></a>
                                    <a href={project.link} style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}><ExternalLink size={20} /></a>
                                </div>
                            </div>

                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#fff' }}>{project.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6', minHeight: '80px' }}>{project.description}</p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
                                {project.tags.map(tag => (
                                    <span key={tag} style={{
                                        fontSize: '0.8rem',
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        background: 'rgba(0, 242, 234, 0.05)',
                                        color: 'var(--accent-primary)',
                                        border: '1px solid rgba(0, 242, 234, 0.1)'
                                    }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
