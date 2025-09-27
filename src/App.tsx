// src/App.tsx - Complete Portfolio
import Navigation from './components/layout/Navigation';
import CodeGenesisHero from './components/Section/CodeGenesisHero';
import CraftsmanWorkshop from './components/Section/CraftsmanWorkshop';
import ProjectShowcase from './components/Section/ProjectShowcase';
import BuilderJourney from './components/Section/BuilderJourney';
import ContactCanvas from './components/Section/ContactCanvas';

export default function App() {
  return (
    <div className="font-sans bg-slate-950 text-white">
      <Navigation />
      <CodeGenesisHero />
      <CraftsmanWorkshop />
      <ProjectShowcase />
      <BuilderJourney />
      <ContactCanvas />
      
      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            Crafted with ❤️ by Aadarsh Mishra • {new Date().getFullYear()}
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Built with React, TypeScript, Tailwind CSS & Framer Motion
          </p>
        </div>
      </footer>
    </div>
  );
}