// src/components/Section/ContactCanvas.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Github, 
  Linkedin, 
  Twitter, 
  MessageCircle, 
  Send, 
  Coffee,
  Rocket,
  Code,
  Palette,
  Zap
} from 'lucide-react';

const ContactCanvas = () => {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    projectType: ''
  });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const conversationFlow = [
    "Hi there! 👋",
    "I'm always excited to connect with fellow creators, innovators, and dreamers.",
    "Whether you have a project in mind, want to collaborate, or just want to chat about code...",
    "Let's build something amazing together! 🚀"
  ];

  const projectTypes = [
    { id: 'web-app', label: 'Web Application', icon: <Code className="w-5 h-5" />, color: 'text-blue-400 border-blue-400/30 bg-blue-400/10' },
    { id: 'design', label: 'UI/UX Design', icon: <Palette className="w-5 h-5" />, color: 'text-purple-400 border-purple-400/30 bg-purple-400/10' },
    { id: 'optimization', label: 'Performance Optimization', icon: <Zap className="w-5 h-5" />, color: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10' },
    { id: 'consultation', label: 'Technical Consultation', icon: <MessageCircle className="w-5 h-5" />, color: 'text-green-400 border-green-400/30 bg-green-400/10' },
    { id: 'collaboration', label: 'Collaboration', icon: <Rocket className="w-5 h-5" />, color: 'text-red-400 border-red-400/30 bg-red-400/10' }
  ];

  const socialLinks = [
    { icon: <Github className="w-6 h-6" />, label: 'GitHub', href: 'https://github.com/aadarsh', color: 'hover:text-gray-300' },
    { icon: <Linkedin className="w-6 h-6" />, label: 'LinkedIn', href: 'https://linkedin.com/in/aadarsh', color: 'hover:text-blue-400' },
    { icon: <Twitter className="w-6 h-6" />, label: 'Twitter', href: 'https://twitter.com/aadarsh', color: 'hover:text-sky-400' },
    { icon: <Mail className="w-6 h-6" />, label: 'Email', href: 'mailto:aadarsh@example.com', color: 'hover:text-green-400' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      if (currentMessage < conversationFlow.length - 1) {
        setCurrentMessage(prev => prev + 1);
      } else {
        setTimeout(() => setShowForm(true), 1000);
        clearInterval(timer);
      }
    }, 2000);

    return () => clearInterval(timer);
  }, [currentMessage]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // You can integrate with your preferred form handling service here
  };

  return (
    <section 
      className="min-h-screen bg-slate-950 relative overflow-hidden py-20"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full opacity-20"
            animate={{
              x: [0, Math.random() * 1920],
              y: [0, Math.random() * 1080],
              opacity: [0, 0.3, 0],
              scale: [0, 1, 0]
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

      {/* Interactive Cursor */}
      <motion.div
        className="absolute w-4 h-4 bg-green-400 rounded-full pointer-events-none opacity-30 mix-blend-screen"
        animate={{
          x: mousePos.x - 8,
          y: mousePos.y - 8
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Let's Create Something
          </h2>
          <motion.span
            className="text-5xl md:text-6xl font-bold text-green-400"
            animate={{ 
              textShadow: ['0 0 20px #00ff88', '0 0 40px #00ff88', '0 0 20px #00ff88']
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Extraordinary
          </motion.span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side - Conversation Flow */}
          <div className="space-y-8">
            {/* Conversation Messages */}
            <div className="space-y-4">
              {conversationFlow.slice(0, currentMessage + 1).map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.3 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">
                    🧑‍💻
                  </div>
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl rounded-tl-sm px-6 py-4 max-w-md">
                    <p className="text-white leading-relaxed">{message}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: showForm ? 1 : 0, y: showForm ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-slate-800/30 border border-slate-700 rounded-xl p-6"
            >
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Coffee className="w-5 h-5 text-green-400" />
                Let's Connect
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-3 bg-slate-700/50 border border-slate-600 rounded-lg text-gray-400 transition-all duration-300 ${link.color}`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    {link.icon}
                    <span className="font-medium">{link.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side - Contact Form */}
          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-2xl p-8"
              >
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Start a Project</h3>
                  <p className="text-gray-400">Tell me about your vision, and let's make it reality.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Project Type Selection */}
                  <div>
                    <label className="block text-white font-medium mb-3">What are you looking to build?</label>
                    <div className="grid grid-cols-2 gap-3">
                      {projectTypes.map((type) => (
                        <motion.label
                          key={type.id}
                          className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all duration-300 ${
                            formData.projectType === type.id 
                              ? type.color 
                              : 'border-slate-600 text-gray-400 hover:border-slate-500'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <input
                            type="radio"
                            name="projectType"
                            value={type.id}
                            checked={formData.projectType === type.id}
                            onChange={handleInputChange}
                            className="sr-only"
                          />
                          {type.icon}
                          <span className="text-sm font-medium">{type.label}</span>
                        </motion.label>
                      ))}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white font-medium mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-green-400 focus:outline-none transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-white font-medium mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-green-400 focus:outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-white font-medium mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-green-400 focus:outline-none transition-colors resize-none"
                      placeholder="Tell me about your project, timeline, and any specific requirements..."
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-slate-900 font-bold rounded-lg hover:from-green-300 hover:to-blue-400 transition-all duration-300"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </motion.button>
                </form>

                {/* Response Time */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="mt-6 p-4 bg-green-400/10 border border-green-400/20 rounded-lg"
                >
                  <p className="text-green-400 text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    I typically respond within 24 hours. Looking forward to hearing from you!
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ContactCanvas;