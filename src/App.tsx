import Navigation from './components/layout/Navigation';
import BuilderJourney from './components/Section/BuilderJourney';
import CodeGenesisHero from './components/Section/CodeGenesisHero';
import CraftsmanWorkshop from './components/Section/CraftsmanWorkshop';
import ProjectShowcase from './components/Section/ProjectShowcase';

export default function App() {
  return (
    <div className="font-sans bg-slate-950 text-white">
      <Navigation />
      <CodeGenesisHero />
      <CraftsmanWorkshop />
      <ProjectShowcase />
      <BuilderJourney/>
      
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4 text-green-400">Project blog</h2>
          <p className="text-gray-400 text-xl">Ready to build the accordion magic...</p>
        </div>
      </div>
    </div>
  );
}