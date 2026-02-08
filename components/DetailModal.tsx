import React, { useState, useEffect } from 'react';
import { BusinessIdea, AiResponseState } from '../types';
import { generateActionPlan } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import * as Icons from 'lucide-react';

interface DetailModalProps {
  idea: BusinessIdea;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ idea, onClose }) => {
  const [aiState, setAiState] = useState<AiResponseState>({
    loading: false,
    content: null,
    error: null,
  });

  // Reset state when idea changes (though modal usually unmounts)
  useEffect(() => {
    setAiState({ loading: false, content: null, error: null });
  }, [idea.id]);

  const handleGeneratePlan = async () => {
    setAiState({ loading: true, content: null, error: null });
    try {
      const plan = await generateActionPlan(idea);
      setAiState({ loading: false, content: plan, error: null });
    } catch (err) {
      setAiState({ loading: false, content: null, error: "Failed to generate plan. Please check your connection." });
    }
  };

  const IconComponent = (Icons as any)[idea.iconName] || Icons.Lightbulb;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={onClose}
      />
      <div className="relative bg-slate-900 border border-slate-700 w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="bg-slate-800/50 p-6 border-b border-slate-700 flex justify-between items-center sticky top-0 z-10 backdrop-blur-md">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                <IconComponent size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{idea.title}</h2>
                <p className="text-slate-400 text-sm">{idea.timeframe} Opportunity</p>
              </div>
           </div>
           <button 
             onClick={onClose}
             className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-800 rounded-full"
           >
             <Icons.X size={24} />
           </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-8 custom-scrollbar">
          
          {/* Main Description */}
          <section>
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <Icons.Info size={20} className="text-indigo-400"/> About this Method
            </h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              {idea.description}
            </p>
          </section>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Earning Potential</div>
                <div className="text-emerald-400 font-bold text-lg">{idea.potential}</div>
             </div>
             <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Difficulty Level</div>
                <div className={`font-bold text-lg ${
                  idea.difficulty === 'Low' ? 'text-green-400' :
                  idea.difficulty === 'Medium' ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {idea.difficulty}
                </div>
             </div>
          </div>

          {/* AI Helper Section */}
          <section className="bg-gradient-to-r from-indigo-900/20 to-purple-900/20 rounded-xl p-6 border border-indigo-500/20">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <Icons.Bot size={20} className="text-pink-400"/> How AI Accelerates This
            </h3>
            <p className="text-slate-300 italic mb-6">
              "{idea.aiRole}"
            </p>

            {!aiState.content && !aiState.loading && (
              <button 
                onClick={handleGeneratePlan}
                className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                <Icons.Sparkles size={18} />
                Generate My 5-Step Action Plan
              </button>
            )}

            {aiState.loading && (
              <div className="flex items-center gap-3 text-indigo-300 bg-indigo-900/20 p-4 rounded-lg animate-pulse">
                <Icons.Loader2 size={20} className="animate-spin" />
                <span>Consulting Gemini for your strategy...</span>
              </div>
            )}

            {aiState.error && (
              <div className="p-4 bg-red-900/20 text-red-300 rounded-lg border border-red-500/20 text-sm">
                {aiState.error}
              </div>
            )}

            {aiState.content && (
              <div className="mt-6 bg-slate-900/50 rounded-lg p-6 border border-indigo-500/30">
                <div className="prose prose-invert prose-sm max-w-none prose-p:text-slate-300 prose-headings:text-indigo-200 prose-strong:text-white prose-li:text-slate-300">
                  <ReactMarkdown>{aiState.content}</ReactMarkdown>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-700/50 flex justify-end">
                  <button 
                     onClick={handleGeneratePlan}
                     className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    <Icons.RefreshCw size={12} /> Regenerate Plan
                  </button>
                </div>
              </div>
            )}
          </section>

        </div>
      </div>
    </div>
  );
};
