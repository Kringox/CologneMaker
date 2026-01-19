
import React, { useState } from 'react';
import { BarChart3, AlertCircle, CheckCircle2, FlaskConical, Scale, Zap } from 'lucide-react';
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
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <header className="mb-2">
        <h2 className="text-2xl md:text-3xl font-serif text-slate-900">Analyse</h2>
        <p className="text-sm text-slate-500 mt-0.5">Optimieren Sie Ihre Formeln.</p>
      </header>

      {/* Recipe Selector - Horizontal Scroll on Mobile */}
      <div className="flex overflow-x-auto no-scrollbar -mx-4 px-4 gap-3 pb-2 lg:flex-col lg:overflow-visible lg:mx-0 lg:px-0">
        <h3 className="hidden lg:block text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">Rezept auswählen</h3>
        {recipes.map(r => (
          <button 
            key={r.id}
            onClick={() => { setSelectedRecipe(r); setAnalysis(null); }}
            className={`min-w-[150px] lg:min-w-0 text-left p-4 rounded-2xl transition-all duration-300 border shrink-0 ${
              selectedRecipe?.id === r.id ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-white text-slate-600 border-slate-100 hover:border-slate-300'
            }`}
          >
            <p className="font-bold text-xs truncate">{r.name}</p>
            <p className={`text-[9px] uppercase font-bold tracking-wider mt-1 opacity-60`}>
              {r.ingredients.length} Öle
            </p>
          </button>
        ))}
      </div>

      <div className="lg:mt-0">
        {selectedRecipe ? (
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
             <div className="p-6 md:p-8 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-slate-50/50">
                <div className="flex items-center space-x-4">
                  <div className="bg-slate-900 p-3 rounded-2xl shadow-lg">
                    <FlaskConical className="text-amber-400 w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedRecipe.name}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Deep Analysis ready</p>
                  </div>
                </div>
                <button 
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="w-full sm:w-auto bg-amber-400 text-amber-950 px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-amber-500 transition active:scale-95 shadow-xl shadow-amber-400/10"
                >
                  {loading ? <div className="w-5 h-5 border-2 border-amber-950 border-t-transparent rounded-full animate-spin"></div> : <Zap className="w-5 h-5" />}
                  <span>KI Check</span>
                </button>
             </div>

             <div className="p-6 md:p-8">
                {analysis ? (
                  <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-8 text-center md:text-left">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Duft-Balance</h4>
                          <div className="flex justify-around md:justify-start md:space-x-8">
                             {[
                               { label: 'Kopf', pct: analysis.distribution.top, color: 'bg-blue-400' },
                               { label: 'Herz', pct: analysis.distribution.heart, color: 'bg-rose-400' },
                               { label: 'Basis', pct: analysis.distribution.base, color: 'bg-amber-400' },
                             ].map(d => (
                               <div key={d.label} className="w-16">
                                  <div className="h-32 bg-slate-50 rounded-2xl flex items-end overflow-hidden mb-3 border border-slate-100">
                                     <div className={`${d.color} w-full transition-all duration-1000 shadow-inner`} style={{ height: `${d.pct}%` }}></div>
                                  </div>
                                  <p className="text-[9px] font-bold text-slate-500 uppercase">{d.label}</p>
                                  <p className="text-xs font-bold text-slate-900">{d.pct}%</p>
                               </div>
                             ))}
                          </div>
                        </div>

                        <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100">
                          <h4 className="font-bold flex items-center space-x-2 text-slate-900 mb-4">
                            <AlertCircle className="w-5 h-5 text-amber-600" />
                            <span>KI-Urteil</span>
                          </h4>
                          <p className="text-slate-600 text-sm leading-relaxed italic">"{analysis.analysis}"</p>
                        </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Sicherheit (IFRA)</h4>
                          <div className="space-y-3">
                            {analysis.warnings.length > 0 ? analysis.warnings.map((w: string, i: number) => (
                              <div key={i} className="flex items-start space-x-3 bg-rose-50 p-5 rounded-3xl border border-rose-100">
                                <AlertCircle className="text-rose-600 w-5 h-5 shrink-0" />
                                <p className="text-xs text-rose-800 font-bold leading-tight">{w}</p>
                              </div>
                            )) : (
                              <div className="flex items-center space-x-3 bg-green-50 p-5 rounded-3xl border border-green-100">
                                <CheckCircle2 className="text-green-600 w-5 h-5 shrink-0" />
                                <p className="text-xs text-green-800 font-bold">Formel ist sicher</p>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Optimierung</h4>
                          <div className="space-y-2">
                            {analysis.suggestions.map((s: string, i: number) => (
                              <div key={i} className="flex items-center space-x-4 bg-white border border-slate-100 p-5 rounded-3xl shadow-sm">
                                <Scale className="text-amber-500 w-5 h-5 shrink-0" />
                                <span className="text-xs font-medium text-slate-700">{s}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                     </div>
                  </div>
                ) : (
                  <div className="py-20 text-center space-y-4 opacity-50">
                    <BarChart3 className="w-16 h-16 text-slate-200 mx-auto" />
                    <p className="text-sm font-medium text-slate-400">Wählen Sie oben einen Duft zur Prüfung.</p>
                  </div>
                )}
             </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-64 border-2 border-dashed border-slate-200 rounded-[2.5rem]">
            <p className="text-slate-400 text-sm italic">Keine Rezepte vorhanden.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisView;
