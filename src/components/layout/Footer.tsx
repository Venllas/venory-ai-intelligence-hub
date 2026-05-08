'use client';
import styles from './Footer.module.css';
import { Github, Twitter, Mail, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.info}>
                        <h3 className={styles.brand}>VENORY AI<span style={{ color: 'var(--accent-primary)' }}>.</span></h3>
                        <p>Forjando el futuro de la Inteligencia Artificial y la Electrónica.</p>
                    </div>
                    <p className={styles.copyright}>© {new Date().getFullYear()} Gersson F. Ortiz Riveros. All rights reserved.</p>

                    <div className={styles.social}>
                        <a href="https://github.com/Venllas" target="_blank" rel="noopener noreferrer" aria-label="Github"><Github size={24} /></a>
                        <a href="https://linkedin.com/in/gersson-ortiz-riveros-23a429239" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={24} /></a>
                        <a href="mailto:gortizri19@gmail.com" aria-label="Email"><Mail size={24} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
