'use client';
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot } from 'lucide-react';
import GlassCard from './GlassCard';
import Button from './Button';

interface ChatWidgetProps {
    isOpen: boolean;
    onClose: () => void;
}

const KNOWLEDGE_BASE = [
    { keywords: ['hola', 'hi', 'start', 'inicio'], response: "¡Hola! Soy Venory AI v1.0. Puedo responderte sobre la experiencia de Gersson, sus proyectos o cómo contactarlo. ¿En qué te ayudo?" },
    { keywords: ['contacto', 'contact', 'email', 'correo'], response: "Puedes escribirle directamente a Gersson a su correo oficial (rellenar aquí) o usar el formulario de abajo." },
    { keywords: ['experiencia', 'cv', 'trabajo', 'skills'], response: "Gersson es Ingeniero Electrónico experto en IA, diseño de Hardware y Software. Tiene experiencia entrenando LLMs y diseñando PCBs." },
    { keywords: ['venory', 'venllas', 'ia', 'agente'], response: "¡Ese soy yo! Venory AI es una arquitectura de agente autónomo diseñada por Gersson para tareas complejas de razonamiento y memoria." },
    { keywords: ['precio', 'cotizacion', 'costo'], response: "Para cotizaciones de proyectos, por favor contacta directamente para agendar una reunión." },
];

const ChatWidget: React.FC<ChatWidgetProps> = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
        { text: "Hola, soy Venory AI. Pregúntame sobre Gersson.", isBot: true }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
        setInput("");
        setIsTyping(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg }),
            });

            if (!res.ok) throw new Error("Error en la red");

            const data = await res.json();
            setMessages(prev => [...prev, { text: data.response, isBot: true }]);
        } catch (error) {
            console.error(error);
            setMessages(prev => [...prev, { text: "Error de conexión con Venory Core. Intenta más tarde.", isBot: true }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 50, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    style={{
                        position: 'fixed',
                        bottom: '100px',
                        right: '30px',
                        width: '350px',
                        height: '500px',
                        zIndex: 99,
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <GlassCard className="h-full flex flex-col p-0" style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: 0 }}>
                        {/* Header */}
                        <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ position: 'relative' }}>
                                    <Bot size={24} color="var(--accent-primary)" />
                                    <span style={{ position: 'absolute', bottom: -2, right: -2, width: '8px', height: '8px', background: '#00ff00', borderRadius: '50%' }}></span>
                                </div>
                                <div>
                                    <span style={{ fontWeight: 600, display: 'block' }}>Venory Assistant</span>
                                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Powered by Venory Core</span>
                                </div>
                            </div>
                            <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={20} /></button>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {messages.map((msg, idx) => (
                                <div key={idx} style={{
                                    alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                                    background: msg.isBot ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                                    color: msg.isBot ? '#fff' : '#0a0a0a',
                                    padding: '10px 14px',
                                    borderRadius: '12px',
                                    borderBottomLeftRadius: msg.isBot ? '2px' : '12px',
                                    borderBottomRightRadius: msg.isBot ? '12px' : '2px',
                                    maxWidth: '85%',
                                    fontSize: '0.9rem',
                                    lineHeight: '1.5'
                                }}>
                                    {msg.text}
                                </div>
                            ))}

                            {isTyping && (
                                <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.1)', padding: '10px 14px', borderRadius: '12px', color: '#fff' }}>
                                    <motion.div
                                        initial={{ opacity: 0.3 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ repeat: Infinity, duration: 0.8 }}
                                        style={{ fontSize: '0.8rem' }}
                                    >
                                        Venory escribiendo...
                                    </motion.div>
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <div style={{ padding: '16px', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.2)' }}>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Pregunta sobre mis proyectos..."
                                style={{
                                    flex: 1,
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '8px',
                                    padding: '12px',
                                    color: '#fff',
                                    outline: 'none',
                                    fontSize: '0.9rem'
                                }}
                            />
                            <Button variant="primary" style={{ padding: '0 15px' }} onClick={handleSend}>
                                <Send size={18} />
                            </Button>
                        </div>
                    </GlassCard>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ChatWidget;
