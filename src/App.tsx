// src/App.tsx
import Navigation from './components/layout/Navigation';
import CodeGenesisHero from './components/Section/CodeGenesisHero';
import CraftsmanWorkshop from './components/Section/CraftsmanWorkshop';

export default function App() {
  return (
    <div className="font-sans bg-slate-950 text-white">
      <Navigation />
      <CodeGenesisHero />
      <CraftsmanWorkshop />
      
      {/* Project Showcase - Coming Next */}
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4 text-green-400">Project Showcase</h2>
          <p className="text-gray-400 text-xl">Ready to build the accordion magic...</p>
        </div>
      </div>
    </div>
  );
}