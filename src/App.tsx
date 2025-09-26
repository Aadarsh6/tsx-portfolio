import Hero from './components/Hero';
import Navigation from './components/layout/Navigation';
import CodeGenesisHero from './components/Section/CodeGenesisHero';
import CraftsmanWorkshop from './components/Section/CraftsmanWorkshop';

export default function App() {
  return (
    <div className="font-sans bg-slate-950 text-white">
      <Navigation />
      <CodeGenesisHero />
      <CraftsmanWorkshop />
      <Hero/>
      
      {/* Next sections coming */}
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4">Project Showcase</h2>
          <p className="text-gray-400 text-xl">Coming next...</p>
        </div>
      </div>
    </div>
  );
}