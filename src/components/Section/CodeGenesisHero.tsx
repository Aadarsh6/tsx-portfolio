import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

const CodeGenesisHero = () => {
  const [currentText, setCurrentText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [showInterface, setShowInterface] = useState(false);

  const fullText = 'Aadarsh Mishra';
  const bioText = 'Creative Developer • Digital Craftsman • Binary Poet';

  useEffect(() => {
    let index = 0;
    const typeText = () => {
      if (index < fullText.length) {
        setCurrentText(fullText.slice(0, index + 1));
        index++;
        setTimeout(typeText, 120 + Math.random() * 80);
      } else {
        setIsTypingComplete(true);
        setTimeout(() => setShowInterface(true), 500);
      }
    };
    
    setTimeout(typeText, 1000);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-400 opacity-30"
            animate={{
              x: [0, Math.random() * 1920],
              y: [0, Math.random() * 1080],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%'
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* Terminal Cursor */}
        <div className="mb-8">
          <motion.span 
            className="text-green-400 text-xl font-mono"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {'>'} 
          </motion.span>
        </div>

        {/* Name Typography with Effects */}
        <div className="text-center">
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {currentText.split('').map((char, index) => (
              <motion.span
                key={index}
                className="inline-block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  textShadow: char === ' ' ? 'none' : '0 0 20px #00ff88' 
                }}
                transition={{ 
                  duration: 0.3,
                  delay: index * 0.1,
                }}
                whileHover={{
                  scale: 1.1,
                  color: '#00ff88',
                  transition: { duration: 0.2 }
                }}
              >
                {char}
              </motion.span>
            ))}
            {!isTypingComplete && (
              <motion.span
                className="inline-block w-1 h-20 bg-green-400 ml-2"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            )}
          </motion.h1>

          {/* Bio Text */}
          <AnimatePresence>
            {isTypingComplete && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-xl md:text-2xl text-gray-400 mt-6 tracking-wide"
              >
                {bioText}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Interface Expansion */}
        <AnimatePresence>
          {showInterface && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute inset-0 pointer-events-none"
            >
              {/* Geometric Lines */}
              <svg className="absolute inset-0 w-full h-full">
                <motion.line
                  x1="0" y1="50%" x2="100%" y2="50%"
                  stroke="#00ff88"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.3 }}
                  transition={{ duration: 2, delay: 0.5 }}
                />
                <motion.line
                  x1="50%" y1="0" x2="50%" y2="100%"
                  stroke="#00ff88"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.3 }}
                  transition={{ duration: 2, delay: 0.7 }}
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Indicator */}
        <AnimatePresence>
          {showInterface && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="cursor-pointer"
              >
                <ChevronDown className="w-8 h-8 text-green-400" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Social Links */}
        <AnimatePresence>
          {showInterface && (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute left-8 top-1/2 transform -translate-y-1/2 pointer-events-auto"
            >
              <div className="flex flex-col space-y-6">
                {[Github, Linkedin, Mail].map((Icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    className="text-gray-400 hover:text-green-400 transition-colors duration-300"
                    whileHover={{ scale: 1.2, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CodeGenesisHero;