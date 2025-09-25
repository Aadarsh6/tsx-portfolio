import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [currentLine, setCurrentLine] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  const codeLines = [
    "const developer = {",
    "  name: 'Aadarsh Mishra',",
    "  passion: 'Creative Development',",
    "  skills: ['Design', 'Code', 'Innovation'],",
    "  mindset: 'Binary meets Beauty'",
    "};"
  ];

  const bio = "I craft digital experiences where creativity meets code. From pixel-perfect interfaces to system-level optimizations, I speak both the language of design and the whispers of machines.";

  useEffect(() => {
    if (currentLine < codeLines.length) {
      const timer = setTimeout(() => {
        setCurrentLine(prev => prev + 1);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => setIsComplete(true), 1000);
    }
  }, [currentLine, codeLines.length]);

  // Cursor blinking effect
  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(cursorTimer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0
            }}
            animate={{
              opacity: [0, 0.3, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Side - Code Terminal */}
        <motion.div 
          className="order-2 lg:order-1"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="bg-dark-900/50 backdrop-blur-sm border border-dark-700 rounded-lg p-6 font-mono text-sm">
            {/* Terminal Header */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-dark-700">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <span className="text-dark-400 text-xs">portfolio.js</span>
            </div>

            {/* Code Animation */}
            <div className="space-y-2">
              {codeLines.slice(0, currentLine).map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center"
                >
                  <span className="text-dark-500 mr-3 w-4 text-right text-xs">
                    {index + 1}
                  </span>
                  <span className={getLineColor(line)}>{line}</span>
                </motion.div>
              ))}
              
              {/* Blinking Cursor */}
              {!isComplete && (
                <div className="flex items-center">
                  <span className="text-dark-500 mr-3 w-4 text-right text-xs">
                    {currentLine + 1}
                  </span>
                  <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
                    <span className="bg-primary-400 text-dark-950 px-1">_</span>
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right Side - Profile & Bio */}
        <div className="order-1 lg:order-2 text-center lg:text-left">
          
          {/* Name Animation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mb-8"
          >
            <h1 className="font-display text-6xl md:text-8xl font-bold leading-tight">
              <motion.span
                className="block text-primary-400 text-glow"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 2 }}
              >
                Aadarsh
              </motion.span>
              <motion.span
                className="block text-dark-100"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 2.3 }}
              >
                Mishra
              </motion.span>
            </h1>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isComplete ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            <p className="text-lg md:text-xl text-dark-300 leading-relaxed max-w-md mx-auto lg:mx-0">
              {bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <motion.button
                className="px-8 py-3 bg-primary-400 text-dark-950 font-medium rounded-lg hover:bg-primary-300 transition-all duration-300 border-glow"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work
              </motion.button>
              
              <motion.button
                className="px-8 py-3 border border-primary-400 text-primary-400 font-medium rounded-lg hover:bg-primary-400 hover:text-dark-950 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Let's Connect
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: isComplete ? 1 : 0 }}
        transition={{ delay: 4 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2 text-primary-400"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="font-mono text-sm">scroll_to_explore()</span>
          <div className="w-6 h-10 border-2 border-primary-400 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-primary-400 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Helper function to color-code different parts of the code
const getLineColor = (line: string) => {
  if (line.includes('const') || line.includes('{') || line.includes('}')) {
    return 'text-purple-400';
  }
  if (line.includes('name:') || line.includes('passion:') || line.includes('skills:') || line.includes('mindset:')) {
    return 'text-blue-300';
  }
  if (line.includes("'") && !line.includes(':')) {
    return 'text-green-400';
  }
  if (line.includes('[') || line.includes(']')) {
    return 'text-yellow-400';
  }
  return 'text-dark-200';
};

export default Hero;