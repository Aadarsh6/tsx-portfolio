import  { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Users, Eye, Download, Star, ChevronDown } from 'lucide-react';
import { projectsData } from '../../data/project';

const ProjectShowcase = () => {
    const [expandedProjects, setExpandedProjects] = useState(false);
    const [hoveredProject, setHoveredProject] = useState<string | null>(null);
    
    const featuredProjects = projectsData.filter(project => project.featured);
    const additionalProjects = projectsData.filter(project => !project.featured);

    const additionalProjectsRef = useRef<HTMLDivElement | null>(null)

    const getAchievementIcon = (type: string) => {
    switch (type) {
        case 'visitors': return <Eye className="w-4 h-4" />;
        case 'users': return <Users className="w-4 h-4" />;
        case 'downloads': return <Download className="w-4 h-4" />;
        case 'stars': return <Star className="w-4 h-4" />;
        default: return <Eye className="w-4 h-4" />;
    }
  };

  //Scroll to view project

  useEffect(()=>{
    if(expandedProjects && additionalProjectsRef.current){
        const timeout = setTimeout(()=>{
            if(!additionalProjectsRef.current) return
            additionalProjectsRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
        }, 500)
        return ()=> clearTimeout(timeout)
    }
  },[expandedProjects])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-400/20 text-green-400 border-green-400/30';
      case 'In Progress': return 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30';
      case 'Maintenance': return 'bg-blue-400/20 text-blue-400 border-blue-400/30';
      default: return 'bg-gray-400/20 text-gray-400 border-gray-400/30';
    }
  };

  return (
    <section className="min-h-screen bg-slate-950 relative overflow-hidden py-20">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Digital Creations
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Each project tells a story of problems solved, challenges conquered, and ideas brought to life.
        </p>
      </motion.div>

      {/* Featured Projects Grid */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
            >
              {/* Project Card */}
              <motion.div
                className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden transition-all duration-300 group-hover:border-green-400/50"
                whileHover={{ y: -10 }}
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                  
                  {/* Placeholder for actual image */}
                  <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30">
                    💻
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-slate-800/80 text-gray-300 rounded-full text-xs font-medium border border-slate-600">
                      {project.category}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-green-400/10 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex gap-4">
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-green-400 text-slate-900 rounded-full hover:bg-green-300 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ExternalLink className="w-5 h-5" />
                        </motion.a>
                      )}
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="w-5 h-5" />
                      </motion.a>
                    </div>
                  </motion.div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-800 text-gray-300 rounded-full text-sm border border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-1 bg-slate-700 text-gray-400 rounded-full text-sm border border-slate-600">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Achievements */}
                  {project.achievements && (
                    <div className="flex items-center gap-4 pt-4 border-t border-slate-700">
                      {project.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-green-400">
                          {getAchievementIcon(achievement.type)}
                          <span className="text-sm font-medium">
                            {achievement.count.toLocaleString()}
                          </span>
                          <span className="text-xs text-gray-500">
                            {achievement.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Show More Projects Button */}
      {additionalProjects.length > 0 && (
        <div className="text-center mb-8">
          <motion.button
            onClick={() => setExpandedProjects(!expandedProjects)}
            className="px-8 py-4 bg-slate-800 border border-green-400/30 text-green-400 rounded-lg hover:bg-green-400/10 transition-all duration-300 flex items-center gap-3 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="font-medium">
              {expandedProjects ? 'Show Less' : `Show ${additionalProjects.length} More Projects`}
            </span>
            <motion.div
              animate={{ rotate: expandedProjects ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </div>
      )}

      {/* Additional Projects (Accordion) */}
      <AnimatePresence>
        {expandedProjects && (
          <motion.div
            ref={additionalProjectsRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="max-w-7xl mx-auto px-6 overflow-hidden"
          >
            <div className="grid md:grid-cols-2 gap-6">
              {additionalProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                //   ref={index === 0 ? additionalProjectsRef : null}
                  className="bg-slate-900/30 border border-slate-700 rounded-lg p-6 hover:border-green-400/30 transition-all duration-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    <div className="flex gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-green-400 transition-colors"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-green-400 transition-colors"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-400 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-slate-800 text-gray-300 rounded text-sm border border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.achievements && (
                    <div className="flex items-center gap-3 text-sm text-green-400">
                      {project.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-center gap-1">
                          {getAchievementIcon(achievement.type)}
                          <span>{achievement.count.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectShowcase;