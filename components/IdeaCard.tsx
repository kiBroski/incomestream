import React from 'react';
import { BusinessIdea, Timeframe } from '../types';
import * as Icons from 'lucide-react';

interface IdeaCardProps {
  idea: BusinessIdea;
  onClick: (idea: BusinessIdea) => void;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onClick }) => {
  // Dynamic icon rendering
  const IconComponent = (Icons as any)[idea.iconName] || Icons.Lightbulb;

  const timeframeColor = {
    [Timeframe.SHORT_TERM]: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    [Timeframe.MID_TERM]: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    [Timeframe.LONG_TERM]: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  };

  return (
    <div 
      onClick={() => onClick(idea)}
      className="group relative bg-slate-800 border border-slate-700 rounded-xl p-6 cursor-pointer hover:border-slate-500 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg ${timeframeColor[idea.timeframe]} bg-opacity-20`}>
          <IconComponent size={24} />
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${timeframeColor[idea.timeframe]}`}>
          {idea.timeframe}
        </span>
      </div>

      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
        {idea.title}
      </h3>
      
      <p className="text-slate-400 text-sm mb-4 flex-grow line-clamp-3">
        {idea.description}
      </p>

      <div className="mt-auto pt-4 border-t border-slate-700/50">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1">
             Potential: <span className="text-slate-300">{idea.potential}</span>
          </span>
          <span className="flex items-center text-indigo-400 group-hover:translate-x-1 transition-transform">
            Details <Icons.ChevronRight size={14} />
          </span>
        </div>
      </div>
    </div>
  );
};
