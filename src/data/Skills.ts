export interface Skill {
    name: string;
    category: 'Frontend' | 'Backend' | 'Language' | 'Database' | 'DevOps' | 'Cloud' | 'Design' | 'Tools';
    level: number;
    icon: string;
    x: number; // position for constellation
    y: number; // position for constellation
}

export const skillsData: Skill[] = [
    { name: 'React', category: 'Frontend', level: 90, icon: '⚛️', x: 20, y: 30 },
    { name: 'Nextjs', category: 'Frontend', level: 90, icon: '⚛️', x: 20, y: 30 },
    { name: 'TypeScript', category: 'Language', level: 85, icon: '🔷', x: 70, y: 20 },
    { name: 'Node.js', category: 'Backend', level: 80, icon: '🟢', x: 60, y: 60 },
    { name: 'Python', category: 'Language', level: 85, icon: '🐍', x: 15, y: 70 },
    { name: 'PostgreSQL', category: 'Database', level: 75, icon: '🐘', x: 80, y: 45 },
    { name: 'MongoDB', category: 'Database', level: 75, icon: '🐘', x: 80, y: 45 },
    { name: 'Docker', category: 'DevOps', level: 70, icon: '🐳', x: 40, y: 80 },
    { name: 'AWS', category: 'Cloud', level: 75, icon: '☁️', x: 85, y: 75 },
    { name: 'Figma', category: 'Design', level: 80, icon: '🎨', x: 30, y: 15 },
    { name: 'Git', category: 'Tools', level: 90, icon: '📝', x: 50, y: 40 }
];