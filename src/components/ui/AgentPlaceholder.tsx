'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles } from 'lucide-react';
import ChatWidget from './ChatWidget';

const AgentPlaceholder = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <ChatWidget isOpen={isOpen} onClose={() => setIsOpen(false)} />
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2, type: 'spring' }}
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '30px',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 20px rgba(0, 242, 234, 0.4)',
                    cursor: 'pointer',
                    zIndex: 100
                }}
                title="Hablar con Venllas"
            >
                <Bot color="#0a0a0a" size={32} />
                <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ position: 'absolute', top: -5, right: -5 }}
                >
                    <Sparkles size={20} color="#fff" />
                </motion.div>
            </motion.div>
        </>
    );
};

export default AgentPlaceholder;
