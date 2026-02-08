import React, { useState, useMemo } from 'react';
import { BUSINESS_IDEAS } from './constants';
import { BusinessIdea, Timeframe } from './types';
import { IdeaCard } from './components/IdeaCard';
import { DetailModal } from './components/DetailModal';
import * as Icons from 'lucide-react';

const App: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<Timeframe | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIdea, setSelectedIdea] = useState<BusinessIdea | null>(null);

  const filteredIdeas = useMemo(() => {
    let ideas = BUSINESS_IDEAS;

    // Filter by Timeframe
    if (activeFilter !== 'All') {
      ideas = ideas.filter(idea => idea.timeframe === activeFilter);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      ideas = ideas.filter(idea => 
        idea.title.toLowerCase().includes(query) || 
        idea.description.toLowerCase().includes(query) ||
        idea.potential.toLowerCase().includes(query)
      );
    }

    return ideas;
  }, [activeFilter, searchQuery]);

  const FilterButton = ({ label, value }: { label: string, value: Timeframe | 'All' }) => (
    <button
      onClick={() => setActiveFilter(value)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
        activeFilter === value
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
          : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-20">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900 border-b border-slate-800">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="absolute top-0 right-0 p-10 opacity-20 pointer-events-none">
           <div className="w-64 h-64 bg-indigo-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/30 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wide mb-6">
              <Icons.TrendingUp size={14} /> 
              Online Income Roadmap
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
              50 Pathways to <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Digital Income</span>
            </h1>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Whether you need cash next week or wealth for a lifetime, discover 50 proven online business models and how AI can supercharge them.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto mb-8 relative">
              <Icons.Search className="absolute left-4 top-3.5 text-slate-500" size={20} />
              <input 
                type="text" 
                placeholder="Search ideas (e.g., 'Writing', 'Video', 'Passive')..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-full py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-3">
               <FilterButton label="All Ideas" value="All" />
               <FilterButton label="Short Term (Cash)" value={Timeframe.SHORT_TERM} />
               <FilterButton label="Mid Term (Growth)" value={Timeframe.MID_TERM} />
               <FilterButton label="Long Term (Wealth)" value={Timeframe.LONG_TERM} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-6 text-slate-400 text-sm">
          <span>Showing {filteredIdeas.length} ideas</span>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              Clear Search <Icons.X size={14} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIdeas.map((idea) => (
            <IdeaCard 
              key={idea.id} 
              idea={idea} 
              onClick={setSelectedIdea} 
            />
          ))}
        </div>

        {filteredIdeas.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <Icons.Search size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg">No ideas found matching "{searchQuery}"</p>
            <p className="text-sm mt-2">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </main>

      {/* Footer / Disclaimer */}
      <footer className="max-w-7xl mx-auto px-4 text-center text-slate-600 text-sm pb-8">
        <p>© {new Date().getFullYear()} Income Navigator. AI guidance provided by Google Gemini.</p>
        <p className="mt-2">Disclaimer: Financial outcomes vary. This tool provides ideas and strategies, not financial advice.</p>
      </footer>

      {/* Detail Modal */}
      {selectedIdea && (
        <DetailModal 
          idea={selectedIdea} 
          onClose={() => setSelectedIdea(null)} 
        />
      )}

    </div>
  );
};

export default App;
