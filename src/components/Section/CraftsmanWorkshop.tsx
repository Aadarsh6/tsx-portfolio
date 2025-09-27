// src/components/Section/CraftsmanWorkshop.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../../data/Skills';

const CraftsmanWorkshop = () => {
    const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        });
    };

    return (
        <section className="min-h-screen bg-slate-900 relative overflow-hidden py-20">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-20"
            >
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                    The Digital Workshop
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Every craftsman has their tools. Here are mine—forged through code, tested in production.
                </p>
            </motion.div>

            {/* Skills Constellation */}
            <div 
                className="relative w-full h-96 max-w-6xl mx-auto"
                onMouseMove={handleMouseMove}
            >
                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    {skillsData.map((skill, i) => (
                        skillsData.slice(i + 1).map((otherSkill, j) => {
                            const distance = Math.sqrt(
                                Math.pow(skill.x - otherSkill.x, 2) + 
                                Math.pow(skill.y - otherSkill.y, 2)
                            );
                            if (distance < 40) {
                                return (
                                    <motion.line
                                        key={`${i}-${j}`}
                                        x1={`${skill.x}%`}
                                        y1={`${skill.y}%`}
                                        x2={`${otherSkill.x}%`}
                                        y2={`${otherSkill.y}%`}
                                        stroke="#00ff88"
                                        strokeWidth="1"
                                        animate={{
                                            opacity: hoveredSkill === skill.name || hoveredSkill === otherSkill.name ? 0.6 : 0.1
                                        }}
                                        transition={{ duration: 0.3 }}
                                    />
                                );
                            }
                            return null;
                        })
                    )).flat()}
                </svg>

                {/* Skills Nodes */}
                {skillsData.map((skill, index) => (
                    <motion.div
                        key={skill.name}
                        className="absolute cursor-pointer"
                        style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ scale: 1.3 }}
                        onHoverStart={() => setHoveredSkill(skill.name)}
                        onHoverEnd={() => setHoveredSkill(null)}
                    >
                        {/* Skill Circle */}
                        <div className="relative">
                            <motion.div
                                className="w-16 h-16 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center text-2xl relative z-10"
                                animate={{
                                    borderColor: hoveredSkill === skill.name ? '#00ff88' : '#475569',
                                    backgroundColor: hoveredSkill === skill.name ? '#1e293b' : '#1e293b'
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                {skill.icon}
                            </motion.div>

                            {/* Pulsing Ring */}
                            <motion.div
                                className="absolute inset-0 rounded-full border-2 border-green-400"
                                animate={{
                                    scale: hoveredSkill === skill.name ? [1, 1.5, 1] : 1,
                                    opacity: hoveredSkill === skill.name ? [1, 0, 1] : 0
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />

                            {/* Skill Info Tooltip */}
                            <AnimatePresence>
                                {hoveredSkill === skill.name && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.8 }}
                                        className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-slate-800 border border-green-400/20 rounded-lg px-4 py-2 whitespace-nowrap z-20"
                                    >
                                        <div className="text-white font-semibold">{skill.name}</div>
                                        <div className="text-green-400 text-sm">{skill.category}</div>
                                        <div className="w-full bg-slate-600 rounded-full h-1 mt-1">
                                            <div 
                                                className="bg-green-400 h-1 rounded-full transition-all duration-500"
                                                style={{ width: `${skill.level}%` }}
                                            />
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                ))}

                {/* Floating Mouse Particles */}
                <motion.div
                    className="absolute w-2 h-2 bg-green-400 rounded-full pointer-events-none"
                    animate={{
                        x: mousePos.x - 4,
                        y: mousePos.y - 4,
                        opacity: hoveredSkill ? 1 : 0
                    }}
                    transition={{ type: "spring", damping: 30, stiffness: 200 }}
                />
            </div>

            {/* Skills Categories */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-20 flex flex-wrap justify-center gap-4 px-6"
            >
                {['Frontend', 'Backend', 'Database', 'DevOps', 'Design'].map((category) => (
                    <motion.span
                        key={category}
                        whileHover={{ scale: 1.05, color: '#00ff88' }}
                        className="px-4 py-2 bg-slate-800 rounded-full text-gray-300 border border-slate-600 hover:border-green-400/50 transition-colors cursor-pointer"
                    >
                        {category}
                    </motion.span>
                ))}
            </motion.div>
        </section>
    );
};

export default CraftsmanWorkshop;