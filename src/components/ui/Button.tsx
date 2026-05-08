import { motion, HTMLMotionProps } from 'framer-motion';
import React from 'react';

interface ButtonProps extends HTMLMotionProps<'button'> {
    variant?: 'primary' | 'secondary' | 'outline';
    children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', style: propStyle, ...props }) => {
    const baseStyles = {
        padding: '12px 24px',
        borderRadius: '8px',
        border: 'none',
        cursor: 'pointer',
        fontSize: '1rem',
        fontWeight: 600,
        outline: 'none',
        position: 'relative' as const,
        overflow: 'hidden',
    };

    const variants = {
        primary: {
            background: 'linear-gradient(45deg, #00f2ea, #4facfe)',
            color: '#0a0a0a',
            boxShadow: '0 0 15px rgba(0, 242, 234, 0.3)',
        },
        secondary: {
            background: 'rgba(255, 255, 255, 0.1)',
            color: '#ffffff',
            border: '1px solid rgba(255, 255, 255, 0.2)',
        },
        outline: {
            background: 'transparent',
            color: '#00f2ea',
            border: '1px solid #00f2ea',
        }
    };

    const style = { ...baseStyles, ...variants[variant], ...propStyle };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            style={style}
            className={className}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
