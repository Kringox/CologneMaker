
import React, { useState } from 'react';
import { BarChart3, AlertCircle, CheckCircle2, FlaskConical, Scale, Zap, Info } from 'lucide-react';
import { Recipe, Oil, NoteType } from '../types';
import { analyzeRecipeBalance } from '../services/geminiService';

interface AnalysisViewProps {
  recipes: Recipe[];
  oils: Oil[];
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ recipes, oils }) => {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(recipes[0] || null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!selectedRecipe) return;
    setLoading(true);
    try {
      const result = await analyzeRecipeBalance(selectedRecipe, oils);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
      alert("Analyse fehlgeschlagen. Bitte API Key prüfen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-serif text-slate-900 tracking-tight">Duft-Analyse</h2>
        <p className="text-slate-500 mt-1 font-medium italic">Optimieren Sie die Architektur Ihrer Formeln.</p>
      </header>

      {/* Rezept-Selektor */}
      <div className="flex overflow-x-auto no-scrollbar -mx-4 px-4 gap-3 pb-2 lg:flex-row lg:overflow-visible lg:mx-0 lg:px-0">
        {recipes.map(r => (
          <button 
            key={r.id}
            onClick={() => { setSelectedRecipe(r); setAnalysis(null); }}
            className={`min-w-[160px] text-left p-6 rounded-[2rem] transition-all duration-300 border ${
              selectedRecipe?.id === r.id ? 'bg-slate-900 text-white border-slate-900 shadow-xl scale-105' : 'bg-white text-slate-600 border-slate-100 hover:border-amber-200'
            }`}
          >
            <p className="font-bold text-sm truncate">{r.name}</p>
            <p className="text-[9px] uppercase font-bold tracking-widest mt-1 opacity-60">
              {r.ingredients.length} Komponenten
            </p>
          </button>
        ))}
      </div>

      {selectedRecipe ? (
        <div className="bg-white rounded-[3.5rem] border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-8 md:p-12 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-8 bg-slate-50/30">
            <div className="flex items-center space-x-6">
              <div className="bg-slate-900 p-4 rounded-2xl shadow-xl">
                <FlaskConical className="text-amber-400 w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900">{selectedRecipe.name}</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Deep Scent Profile Analysis</p>
              </div>
            </div>
            <button 
              onClick={handleAnalyze}
              disabled={loading}
              className="bg-amber-400 text-amber-950 px-10 py-5 rounded-[2rem] font-bold flex items-center justify-center space-x-3 hover:bg-amber-300 transition active:scale-95 shadow-2xl shadow-amber-400/20 disabled:opacity-50"
            >
              {loading ? <div className="w-6 h-6 border-3 border-amber-950 border-t-transparent rounded-full animate-spin"></div> : <Zap className="w-6 h-6" />}
              <span className="text-lg">Labor-Check starten</span>
            </button>
          </div>

          <div className="p-8 md:p-12">
            {analysis ? (
              <div className="space-y-16 animate-in slide-in-from-bottom-8 duration-700">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                  {/* Pyramide */}
                  <div className="space-y-10">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] flex items-center">
                      <div className="w-6 h-[1px] bg-slate-200 mr-3"></div>
                      Duft-Pyramide
                    </h4>
                    <div className="flex justify-between items-end h-64 px-4">
                      {[
                        { label: 'Kopf', pct: analysis.distribution.top, color: 'bg-blue-400', desc: 'Flüchtig' },
                        { label: 'Herz', pct: analysis.distribution.heart, color: 'bg-rose-400', desc: 'Charakter' },
                        { label: 'Basis', pct: analysis.distribution.base, color: 'bg-amber-400', desc: 'Tiefe' },
                      ].map(d => (
                        <div key={d.label} className="w-24 group">
                          <div className="h-48 bg-slate-50 rounded-[1.5rem] flex items-end overflow-hidden mb-4 border border-slate-100">
                            <div 
                              className={`${d.color} w-full transition-all duration-1000 ease-out`} 
                              style={{ height: `${d.pct}%` }}
                            ></div>
                          </div>
                          <div className="text-center">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{d.desc}</p>
                            <p className="text-sm font-bold text-slate-900">{d.label}</p>
                            <p className="text-xl font-serif text-slate-900 mt-1">{d.pct}%</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* KI-Zusammenfassung */}
                  <div className="space-y-10">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] flex items-center">
                      <div className="w-6 h-[1px] bg-slate-200 mr-3"></div>
                      KI-Gutachten
                    </h4>
                    <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden group">
                       <SparklesIcon className="absolute -right-4 -top-4 w-24 h-24 text-white/5 group-hover:rotate-12 transition-transform duration-1000" />
                       <div className="flex items-center space-x-4 mb-6">
                         <div className="bg-amber-400 text-amber-950 p-3 rounded-2xl font-bold text-2xl font-serif">
                           {analysis.score}
                         </div>
                         <p className="text-sm font-medium text-slate-300">Gesamt-Harmonie Score</p>
                       </div>
                       <p className="text-lg font-serif italic leading-relaxed text-slate-100">
                         "{analysis.analysis}"
                       </p>
                    </div>
                  </div>
                </div>

                {/* Warnings & Suggestions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-rose-50/50 p-8 rounded-[2.5rem] border border-rose-100">
                    <h5 className="text-xs font-bold text-rose-700 uppercase tracking-widest mb-4 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-2" /> Kritische Hinweise
                    </h5>
                    <ul className="space-y-3">
                      {analysis.warnings.map((w: string, i: number) => (
                        <li key={i} className="text-sm text-rose-900 flex items-start space-x-2 font-medium">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0"></span>
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-emerald-50/50 p-8 rounded-[2.5rem] border border-emerald-100">
                    <h5 className="text-xs font-bold text-emerald-700 uppercase tracking-widest mb-4 flex items-center">
                      <CheckCircle2 className="w-4 h-4 mr-2" /> Optimierungen
                    </h5>
                    <ul className="space-y-3">
                      {analysis.suggestions.map((s: string, i: number) => (
                        <li key={i} className="text-sm text-emerald-900 flex items-start space-x-2 font-medium">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center space-y-4">
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-slate-200">
                   <Scale className="w-10 h-10" />
                </div>
                <p className="text-slate-400 font-medium font-serif italic">Bereit für die molekulare Analyse.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="py-24 text-center bg-white rounded-[3rem] border border-dashed border-slate-200">
          <p className="text-slate-400">Keine Rezepte zur Analyse verfügbar.</p>
        </div>
      )}
    </div>
  );
};

const SparklesIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
  </svg>
);

export default AnalysisView;
