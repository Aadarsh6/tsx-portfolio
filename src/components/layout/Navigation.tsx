// src/components/layout/Navigation.tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navigation = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
    const handleScroll = () => {
        setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
    <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 right-0 z-50 p-6 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/80 backdrop-blur-sm' : ''
        }`}
    >
        <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-full bg-slate-800 border border-green-400/20 flex items-center justify-center text-green-400 hover:bg-green-400/10 transition-colors"
        >
        🌙
        </motion.button>
    </motion.nav>
    );
};

export default Navigation;