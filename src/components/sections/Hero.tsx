'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import VenllasCore from '@/components/ui/VenllasCore';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <VenllasCore />
            <div className={styles.overlay} />
            <div className="container">
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                >
                    <motion.h2
                        className={styles.subtitle}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        style={{ fontWeight: 300, letterSpacing: '4px' }}
                    >
                        INGENIERO ELECTRÓNICO & AI ARCHITECT
                    </motion.h2>
                    <motion.h1
                        className={styles.title}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, delay: 0.8 }}
                    >
                        Creador de <span className={styles.highlight}>Venory AI</span><br />
                        Forjando Inteligencia
                    </motion.h1>
                    <motion.p
                        className={styles.description}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5, delay: 1.2 }}
                    >
                        Soy <strong>Gersson F. Ortiz Riveros</strong>. Fusiono la ingeniería electrónica con la Inteligencia Artificial Generativa para dar vida a sistemas autónomos.
                    </motion.p>
                    <motion.div
                        className={styles.actions}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.0, delay: 1.5 }}
                    >
                        <Button variant="primary">Ver Proyectos</Button>
                        <Button variant="secondary">Contactar</Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
