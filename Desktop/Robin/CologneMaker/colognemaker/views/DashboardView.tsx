
import React, { useState, useEffect } from 'react';
import { Droplet, Droplets, TrendingUp, AlertTriangle, Lightbulb, Clock, Sparkles } from 'lucide-react';
import { Oil, Recipe, NoteType } from '../types';
import { analyzeInventory } from '../services/geminiService';

interface DashboardViewProps {
  oils: Oil[];
  recipes: Recipe[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ oils, recipes }) => {
  const [aiInsights, setAiInsights] = useState<{
    recommendations: string[];
    possibleDupe: string;
    seasonalTrend: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchInsights = async () => {
      if (oils.length === 0) return;
      setLoading(true);
      try {
        const insights = await analyzeInventory(oils);
        setAiInsights(insights);
      } catch (err) {
        console.error("Failed to load AI insights", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInsights();
  }, [oils.length]);

  const stats = [
    { label: 'Bestand', value: oils.length, icon: Droplet, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Rezepte', value: recipes.length, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Volumen', value: `${oils.reduce((acc, curr) => acc + curr.quantity, 0)}ml`, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 tracking-tight">Atelier Übersicht</h2>
          <p className="text-slate-500 mt-1 font-medium">Willkommen zurück in Ihrem Labor.</p>
        </div>
        <div className="hidden sm:block bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
          <Sparkles className="text-amber-400 w-6 h-6 animate-pulse" />
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, idx) => (
          <div 
            key={stat.label} 
            className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center space-x-4 transition-all hover:shadow-md"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className={`${stat.bg} p-3 rounded-2xl`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900 leading-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* AI Section */}
          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
            <div className="flex items-center justify-between mb-8 relative z-10">
              <h3 className="text-xl font-bold flex items-center space-x-3">
                <div className="bg-amber-100 p-2 rounded-xl">
                  <Lightbulb className="text-amber-600 w-5 h-5" />
                </div>
                <span>KI-Analyst</span>
              </h3>
              {loading && <div className="flex items-center space-x-2 text-xs font-bold text-amber-600">
                <div className="w-2 h-2 bg-amber-600 rounded-full animate-ping"></div>
                <span>Berechne...</span>
              </div>}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Optimierungs-Vorschläge</h4>
                {aiInsights ? (
                  <ul className="space-y-3">
                    {aiInsights.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start space-x-3 text-slate-700 text-sm bg-slate-50/50 p-4 rounded-2xl border border-slate-100 transition-hover hover:bg-white">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></div>
                        <span className="font-medium leading-tight">{rec}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="space-y-3">
                    {[1, 2, 3].map(i => <div key={i} className="h-12 bg-slate-50 rounded-2xl animate-pulse"></div>)}
                  </div>
                )}
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Markt-Trends</h4>
                {aiInsights ? (
                  <div className="bg-amber-50/50 p-6 rounded-3xl border border-amber-100 relative group min-h-[160px] flex items-center">
                    <p className="text-sm text-amber-900 leading-relaxed font-serif italic relative z-10">
                      "{aiInsights.seasonalTrend}"
                    </p>
                    <Droplets className="absolute -bottom-6 -right-6 w-32 h-32 text-amber-100/30 group-hover:rotate-12 transition-transform duration-1000" />
                  </div>
                ) : (
                   <div className="h-40 bg-slate-50 rounded-3xl animate-pulse"></div>
                )}
              </div>
            </div>

            {aiInsights?.possibleDupe && (
              <div className="mt-8 pt-8 border-t border-slate-100 relative z-10">
                <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-amber-400 p-3 rounded-2xl shadow-lg shadow-amber-400/20">
                      <Sparkles className="text-amber-950 w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">Dupe-Bereitschaft</p>
                      <p className="text-lg font-bold">{aiInsights.possibleDupe}</p>
                    </div>
                  </div>
                  <button className="bg-white text-slate-900 px-8 py-3 rounded-2xl text-sm font-bold hover:bg-amber-400 hover:text-amber-950 transition-all active:scale-95 shadow-lg">
                    Rezept öffnen
                  </button>
                </div>
              </div>
            )}
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Zuletzt erstellt</h3>
              <button className="text-sm font-bold text-amber-700 hover:underline">Alle Rezepte</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recipes.length > 0 ? recipes.slice(0, 2).map((recipe) => (
                <div key={recipe.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center space-x-5 hover:border-amber-200 transition-colors cursor-pointer group">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors shrink-0">
                    <Droplet className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 truncate text-lg">{recipe.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{recipe.concentration}</p>
                  </div>
                </div>
              )) : (
                <div className="col-span-2 py-12 text-center bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                  <p className="text-slate-400 font-medium">Noch keine Rezepte gespeichert.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar / Stock Info */}
        <div className="space-y-8">
           <section className="bg-slate-900 rounded-[3rem] p-8 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <AlertTriangle className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="bg-rose-500/20 p-2 rounded-xl">
                    <AlertTriangle className="text-rose-400 w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold">Kritisches Lager</h3>
                </div>
                <div className="space-y-6">
                  {oils.filter(o => o.quantity < 20).length > 0 ? oils.filter(o => o.quantity < 20).slice(0, 4).map(oil => (
                    <div key={oil.id}>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="font-bold text-slate-300">{oil.name}</span>
                        <span className="text-rose-400 font-bold">{oil.quantity}ml</span>
                      </div>
                      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-rose-400 transition-all duration-1000" 
                          style={{ width: `${(oil.quantity / 100) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-6 text-slate-500 italic">
                      Alle Bestände sind optimal.
                    </div>
                  )}
                </div>
                <button className="w-full mt-10 bg-amber-400 text-slate-900 py-4 rounded-2xl font-bold transition hover:bg-amber-300 active:scale-95 shadow-xl shadow-amber-400/10">
                  Einkaufsliste exportieren
                </button>
              </div>
           </section>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
