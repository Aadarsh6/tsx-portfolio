// src/data/blogPosts.ts
export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  project: string;
  category: 'Learning' | 'Problem Solving' | 'Discovery' | 'Breakthrough';
  date: string;
  readTime: number;
  technologies: string[];
  challenge: string;
  solution: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  icon: string;
}

export const blogPostsData: BlogPost[] = [
  {
    id: 'post-1',
    title: 'The Day React State Clicked',
    subtitle: 'From setState confusion to hooks mastery',
    content: 'I remember staring at my screen for hours, wondering why my component wasn\'t re-rendering. The setState was there, the logic seemed right, but something was missing. That\'s when I discovered the asynchronous nature of setState and how it batches updates.',
    project: 'E-Commerce Platform',
    category: 'Learning',
    date: '2024-01-15',
    readTime: 5,
    technologies: ['React', 'JavaScript', 'Hooks'],
    challenge: 'Understanding why state updates weren\'t reflecting immediately in the UI',
    solution: 'Learned about React\'s batching mechanism and proper use of useEffect for side effects',
    codeSnippet: {
      language: 'javascript',
      code: `// Before: Confusing state updates
const [count, setCount] = useState(0);
const handleClick = () => {
  setCount(count + 1);
  console.log(count); // Still 0!
};

// After: Understanding the flow
const [count, setCount] = useState(0);
const handleClick = () => {
  setCount(prev => prev + 1);
};

useEffect(() => {
  console.log('Count updated:', count);
}, [count]);`
    },
    icon: '⚛️'
  },
  {
    id: 'post-2',
    title: 'Conquering the N+1 Query Monster',
    subtitle: 'Database optimization that saved 2 seconds per request',
    content: 'My API was crawling. Each product page took 3+ seconds to load, and I couldn\'t figure out why. Then I discovered my database was making 100+ queries for a single page. The N+1 problem had struck, and I needed a solution fast.',
    project: 'Task Management App',
    category: 'Problem Solving',
    date: '2024-02-08',
    readTime: 8,
    technologies: ['Node.js', 'PostgreSQL', 'Sequelize'],
    challenge: 'API responses were extremely slow due to inefficient database queries',
    solution: 'Implemented eager loading and query optimization, reducing response time by 85%',
    codeSnippet: {
      language: 'javascript',
      code: `// Before: N+1 Query Hell
const products = await Product.findAll();
for (const product of products) {
  const category = await Category.findById(product.categoryId);
  product.category = category;
}

// After: Single Optimized Query
const products = await Product.findAll({
  include: [{
    model: Category,
    attributes: ['name', 'slug']
  }]
});`
    },
    icon: '🐘'
  },
  {
    id: 'post-3',
    title: 'When CSS Grid Became My Best Friend',
    subtitle: 'From flexbox struggles to layout mastery',
    content: 'I was building a complex dashboard layout with nested components, and flexbox was fighting me every step of the way. Margins were breaking, items weren\'t aligning, and responsive design was a nightmare. Then I discovered CSS Grid, and everything changed.',
    project: 'API Analytics Dashboard',
    category: 'Discovery',
    date: '2024-02-20',
    readTime: 6,
    technologies: ['CSS', 'Grid', 'Responsive Design'],
    challenge: 'Complex dashboard layout was difficult to implement and maintain with flexbox',
    solution: 'Migrated to CSS Grid, creating a more maintainable and responsive layout system',
    codeSnippet: {
      language: 'css',
      code: `.dashboard {
  display: grid;
  grid-template-areas: 
    "header header header"
    "sidebar main widgets"
    "footer footer footer";
  grid-template-rows: 60px 1fr 40px;
  grid-template-columns: 250px 1fr 300px;
  min-height: 100vh;
  gap: 1rem;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.widgets { grid-area: widgets; }`
    },
    icon: '🎨'
  },
  {
    id: 'post-4',
    title: 'The WebSocket Real-time Revelation',
    subtitle: 'How I built instant collaboration without polling',
    content: 'Users wanted to see updates in real-time, but my polling solution was hammering the server every second. The user experience was janky, server costs were rising, and I knew there had to be a better way. WebSockets opened up a whole new world.',
    project: 'Task Management App',
    category: 'Breakthrough',
    date: '2024-03-05',
    readTime: 7,
    technologies: ['Socket.io', 'Node.js', 'Real-time'],
    challenge: 'Implementing real-time updates without overwhelming the server with constant polling',
    solution: 'Built a WebSocket-based system for instant bidirectional communication',
    codeSnippet: {
      language: 'javascript',
      code: `// Server: Setting up Socket.io
io.on('connection', (socket) => {
  socket.on('join-project', (projectId) => {
    socket.join(projectId);
  });

  socket.on('task-updated', (data) => {
    socket.to(data.projectId).emit('task-changed', data);
  });
});

// Client: Real-time updates
socket.on('task-changed', (data) => {
  setTasks(prevTasks => 
    prevTasks.map(task => 
      task.id === data.id ? { ...task, ...data } : task
    )
  );
});`
    },
    icon: '⚡'
  },
  {
    id: 'post-5',
    title: 'Docker Containers: From Fear to Confidence',
    subtitle: 'How containerization solved my deployment nightmares',
    content: 'Deploy day used to be terror day. "It works on my machine" was my constant refrain as production environments broke in mysterious ways. Dependencies conflicted, versions mismatched, and rollbacks were manual disasters. Docker changed everything.',
    project: 'E-Commerce Platform',
    category: 'Learning',
    date: '2024-03-18',
    readTime: 9,
    technologies: ['Docker', 'DevOps', 'Deployment'],
    challenge: 'Inconsistent environments causing deployment failures and difficult debugging',
    solution: 'Containerized the entire application stack for consistent, reproducible deployments',
    codeSnippet: {
      language: 'dockerfile',
      code: `FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy app source
COPY . .

# Build the app
RUN npm run build

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \\
  CMD curl -f http://localhost:3000/health || exit 1

CMD ["npm", "start"]`
    },
    icon: '🐳'
  }
];