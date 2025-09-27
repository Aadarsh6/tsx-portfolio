// src/data/projects.ts
export interface Achievement {
  type: "visitors" | "users" | "downloads" | "stars";
  count: number;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl: string;
  imageUrl: string;
  achievements?: Achievement[];
  featured: boolean;
  category: "Web App" | "Mobile" | "Tool" | "API";
  status: "Completed" | "In Progress" | "Maintenance";
}

export const projectsData: Project[] = [
  {
    id: "project-1",
    title: "FocusZen",
    description: "Full-stack e-commerce solution with real-time inventory",
    longDescription:
      "A comprehensive e-commerce platform built with React and Node.js, featuring real-time inventory management, payment processing, and admin dashboard. Optimized for performance with lazy loading and caching.",
    technologies: ["React", "Node.js", "PostgreSQL", "Redis", "Stripe"],
    liveUrl: "https://focuszen.vercel.app/",
    githubUrl: "https://github.com/aadarsh/ecommerce-platform",
    imageUrl: "/projects/ecommerce-preview.jpg",
    achievements: [
      { type: "visitors", count: 2500, label: "Monthly Visitors" },
      { type: "users", count: 150, label: "Active Users" },
    ],
    featured: true,
    category: "Web App",
    status: "Completed",
  },
  {
    id: "project-2",
    title: "Task Management App",
    description: "Collaborative task management with real-time updates",
    longDescription:
      "A modern task management application with drag-and-drop kanban boards, real-time collaboration, and team management features. Built with React, TypeScript, and Socket.io for seamless real-time experience.",
    technologies: ["React", "TypeScript", "Socket.io", "MongoDB", "Express"],
    liveUrl: "https://taskflow-demo.example.com",
    githubUrl: "https://github.com/aadarsh/task-manager",
    imageUrl: "/projects/taskmanager-preview.jpg",
    achievements: [
      { type: "users", count: 89, label: "Teams Using" },
      { type: "downloads", count: 1200, label: "Downloads" },
    ],
    featured: true,
    category: "Web App",
    status: "In Progress",
  },
  {
    id: "project-3",
    title: "API Analytics Dashboard",
    description: "Real-time API monitoring and analytics platform",
    longDescription:
      "Comprehensive API analytics dashboard that tracks performance metrics, error rates, and usage patterns. Features interactive charts, alerting system, and detailed logs analysis.",
    technologies: ["Next.js", "D3.js", "Python", "FastAPI", "InfluxDB"],
    liveUrl: "https://api-analytics.example.com",
    githubUrl: "https://github.com/aadarsh/api-analytics",
    imageUrl: "/projects/analytics-preview.jpg",
    achievements: [
      { type: "visitors", count: 450, label: "Daily Users" },
      { type: "stars", count: 234, label: "GitHub Stars" },
    ],
    featured: true,
    category: "Tool",
    status: "Completed",
  },
  // Additional projects (for accordion)
  {
    id: "project-4",
    title: "Weather App",
    description: "Beautiful weather app with location-based forecasts",
    longDescription:
      "A sleek weather application that provides detailed forecasts with beautiful visualizations and location-based services.",
    technologies: ["React Native", "OpenWeather API", "Redux"],
    githubUrl: "https://github.com/aadarsh/weather-app",
    imageUrl: "/projects/weather-preview.jpg",
    featured: false,
    category: "Mobile",
    status: "Completed",
  },
  {
    id: "project-5",
    title: "Code Snippet Manager",
    description: "Organize and share code snippets with syntax highlighting",
    longDescription:
      "A developer tool for organizing, sharing, and discovering code snippets with advanced search and syntax highlighting.",
    technologies: ["Vue.js", "Firebase", "Prism.js"],
    githubUrl: "https://github.com/aadarsh/snippet-manager",
    imageUrl: "/projects/snippets-preview.jpg",
    achievements: [{ type: "downloads", count: 890, label: "Downloads" }],
    featured: false,
    category: "Tool",
    status: "Maintenance",
  },
];
