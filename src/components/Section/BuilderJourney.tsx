import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Code, Lightbulb, Zap, BookOpen, ChevronRight, Calendar } from 'lucide-react';
import { blogPostsData } from '../../data/blogPost';

const BuilderJourney = () => {
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  const [expandedCode, setExpandedCode] = useState<string | null>(null);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Learning': return <BookOpen className="w-5 h-5" />;
      case 'Problem Solving': return <Code className="w-5 h-5" />;
      case 'Discovery': return <Lightbulb className="w-5 h-5" />;
      case 'Breakthrough': return <Zap className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Learning': return 'text-blue-400 border-blue-400/30 bg-blue-400/10';
      case 'Problem Solving': return 'text-orange-400 border-orange-400/30 bg-orange-400/10';
      case 'Discovery': return 'text-purple-400 border-purple-400/30 bg-purple-400/10';
      case 'Breakthrough': return 'text-green-400 border-green-400/30 bg-green-400/10';
      default: return 'text-gray-400 border-gray-400/30 bg-gray-400/10';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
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
          The Builder's Journey
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Every line of code tells a story. These are the moments when confusion turned to clarity, 
          problems became solutions, and challenges became breakthroughs.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-4xl mx-auto px-6">
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-green-400 via-blue-400 to-purple-400 opacity-30" />

          {/* Timeline Items */}
          {blogPostsData.map((post, index) => (
            <motion.div
              key={post.id}
              className="relative flex items-start mb-16 last:mb-0"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Timeline Dot */}
              <motion.div
                className="flex-shrink-0 w-16 h-16 bg-slate-800 border-2 border-green-400 rounded-full flex items-center justify-center text-2xl z-10 mr-8"
                whileHover={{ scale: 1.1, borderColor: '#00ff88' }}
                transition={{ duration: 0.2 }}
              >
                {post.icon}
              </motion.div>

              {/* Content Card */}
              <motion.div
                className={`flex-1 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 cursor-pointer transition-all duration-300 ${
                  selectedPost === post.id ? 'border-green-400/50 bg-slate-800/70' : 'hover:border-slate-600'
                }`}
                onClick={() => setSelectedPost(selectedPost === post.id ? null : post.id)}
                whileHover={{ y: -5 }}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border flex items-center gap-2 ${getCategoryColor(post.category)}`}>
                        {getCategoryIcon(post.category)}
                        {post.category}
                      </span>
                      <div className="flex items-center text-gray-400 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(post.date)}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-green-400 text-lg mb-3">{post.subtitle}</p>
                    <p className="text-gray-300 leading-relaxed">{post.content}</p>
                  </div>

                  <motion.div
                    className="ml-4 text-green-400"
                    animate={{ rotate: selectedPost === post.id ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronRight className="w-6 h-6" />
                  </motion.div>
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-6 text-sm text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime} min read
                  </div>
                  <span className="text-green-400">from {post.project}</span>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {post.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-700 text-gray-300 rounded-full text-sm border border-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Expanded Content */}
                <AnimatePresence>
                  {selectedPost === post.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="mt-6 pt-6 border-t border-slate-600"
                    >
                      {/* Challenge & Solution */}
                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div className="bg-red-400/10 border border-red-400/20 rounded-lg p-4">
                          <h4 className="font-semibold text-red-400 mb-2 flex items-center gap-2">
                            <span className="text-lg">🚧</span> The Challenge
                          </h4>
                          <p className="text-gray-300 text-sm">{post.challenge}</p>
                        </div>
                        <div className="bg-green-400/10 border border-green-400/20 rounded-lg p-4">
                          <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                            <span className="text-lg">💡</span> The Solution
                          </h4>
                          <p className="text-gray-300 text-sm">{post.solution}</p>
                        </div>
                      </div>

                      {/* Code Snippet */}
                      {post.codeSnippet && (
                        <div className="bg-slate-900/50 border border-slate-600 rounded-lg overflow-hidden">
                          <div className="flex items-center justify-between px-4 py-2 bg-slate-800/50 border-b border-slate-600">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            </div>
                            <span className="text-gray-400 text-sm">{post.codeSnippet.language}</span>
                          </div>
                          
                          <motion.div
                            className="relative"
                            initial={{ height: expandedCode === post.id ? 'auto' : '200px' }}
                            animate={{ height: expandedCode === post.id ? 'auto' : '200px' }}
                          >
                            <pre className="p-4 text-sm font-mono text-gray-300 overflow-auto">
                              <code>{post.codeSnippet.code}</code>
                            </pre>
                            
                            {expandedCode !== post.id && (
                              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-900/50 to-transparent flex items-end justify-center pb-2">
                                <motion.button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setExpandedCode(post.id);
                                  }}
                                  className="px-4 py-2 bg-green-400/20 text-green-400 rounded-lg text-sm hover:bg-green-400/30 transition-colors"
                                  whileHover={{ scale: 1.05 }}
                                >
                                  Show Full Code
                                </motion.button>
                              </div>
                            )}
                          </motion.div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-center mt-20"
      >
        <p className="text-gray-400 mb-6">
          Want to read more about my development journey?
        </p>
        <motion.button
          className="px-8 py-3 bg-green-400 text-slate-900 font-medium rounded-lg hover:bg-green-300 transition-colors"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          Follow My Blog
        </motion.button>
      </motion.div>
    </section>
  );
};

export default BuilderJourney;