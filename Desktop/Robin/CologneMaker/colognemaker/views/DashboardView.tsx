
import React, { useState, useEffect } from 'react';
import { Droplet, Droplets, TrendingUp, AlertTriangle, Lightbulb, Clock, Sparkles, ChevronRight, ShoppingCart } from 'lucide-react';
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
    <div className="space-y-8 md:space-y-12 animate-in fade-in duration-1000">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif text-slate-900 tracking-tight leading-tight">Maison Cologne</h2>
          <p className="text-slate-500 mt-2 font-medium italic text-lg">Exzellenz in jedem Tropfen.</p>
        </div>
        <div className="hidden sm:flex bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100 items-center space-x-3">
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Master Status</p>
            <p className="text-sm font-bold text-slate-900">Aktiviert</p>
          </div>
          <div className="bg-amber-100 p-2 rounded-2xl">
            <Sparkles className="text-amber-600 w-5 h-5 animate-pulse" />
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div 
            key={stat.label} 
            className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex items-center space-x-6 transition-all hover:shadow-xl hover:border-amber-100 group"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className={`${stat.bg} p-5 rounded-[1.5rem] group-hover:scale-110 transition-transform`}>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-[0.2em]">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-900 leading-tight mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {/* AI Section */}
          <section className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-700">
               <Sparkles className="w-64 h-64 text-slate-900" />
            </div>
            
            <div className="flex items-center justify-between mb-10 relative z-10">
              <h3 className="text-2xl font-bold flex items-center space-x-4">
                <div className="bg-amber-100 p-3 rounded-2xl">
                  <Lightbulb className="text-amber-600 w-6 h-6" />
                </div>
                <span className="font-serif">KI-Parfümeur Analyse</span>
              </h3>
              {loading && (
                <div className="flex items-center space-x-3 bg-amber-50 px-5 py-2 rounded-full border border-amber-100">
                  <div className="w-2 h-2 bg-amber-600 rounded-full animate-ping"></div>
                  <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">Berechne...</span>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
              <div className="space-y-6">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em] flex items-center">
                  <div className="w-4 h-[1px] bg-slate-200 mr-2"></div>
                  Beschaffungs-Strategie
                </h4>
                {aiInsights ? (
                  <ul className="space-y-4">
                    {aiInsights.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-center justify-between text-slate-700 bg-slate-50/50 p-5 rounded-3xl border border-slate-100 group/item hover:bg-white hover:shadow-md transition-all">
                        <span className="font-bold text-sm">{rec}</span>
                        <ShoppingCart className="w-4 h-4 text-slate-300 group-hover/item:text-amber-500 transition-colors" />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="space-y-4">
                    {[1, 2, 3].map(i => <div key={i} className="h-16 bg-slate-50 rounded-3xl animate-pulse"></div>)}
                  </div>
                )}
              </div>
              <div className="space-y-6">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em] flex items-center">
                  <div className="w-4 h-[1px] bg-slate-200 mr-2"></div>
                  Saisonale Trends
                </h4>
                {aiInsights ? (
                  <div className="bg-amber-50/40 p-8 rounded-[2.5rem] border border-amber-100 relative group min-h-[180px] flex items-center">
                    <p className="text-xl text-amber-950 leading-relaxed font-serif italic relative z-10">
                      "{aiInsights.seasonalTrend}"
                    </p>
                    <Droplets className="absolute -bottom-10 -right-10 w-40 h-40 text-amber-200/20 group-hover:scale-110 transition-transform duration-1000" />
                  </div>
                ) : (
                   <div className="h-44 bg-slate-50 rounded-[2.5rem] animate-pulse"></div>
                )}
              </div>
            </div>

            {aiInsights?.possibleDupe && (
              <div className="mt-10 pt-10 border-t border-slate-100 relative z-10">
                <div className="bg-slate-900 text-white p-8 rounded-[3rem] flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-2xl">
                  <div className="flex items-center space-x-6">
                    <div className="bg-amber-400 p-4 rounded-2xl shadow-xl shadow-amber-400/20">
                      <Sparkles className="text-amber-950 w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest mb-1">Dupe-Bereitschaft: Exzellent</p>
                      <p className="text-2xl font-serif">{aiInsights.possibleDupe}</p>
                    </div>
                  </div>
                  <button className="bg-white text-slate-900 px-10 py-5 rounded-[2rem] text-sm font-bold hover:bg-amber-400 hover:text-amber-950 transition-all active:scale-95 shadow-xl flex items-center space-x-2">
                    <span>Rezeptur generieren</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </section>

          <section className="space-y-8">
            <div className="flex items-center justify-between px-4">
              <h3 className="text-2xl font-serif">Aktuelle Kreationen</h3>
              <button className="text-xs font-bold text-amber-700 hover:tracking-widest transition-all flex items-center uppercase tracking-widest">
                Bibliothek öffnen <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recipes.length > 0 ? recipes.slice(0, 2).map((recipe) => (
                <div key={recipe.id} className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex items-center space-x-6 hover:border-amber-200 hover:shadow-xl transition-all cursor-pointer group">
                  <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-amber-50 group-hover:text-amber-600 transition-all shrink-0">
                    <Droplet className="w-10 h-10" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-slate-900 truncate text-2xl mb-1">{recipe.name}</h4>
                    <div className="flex items-center space-x-2">
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{recipe.concentration}</span>
                       <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                       <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">{recipe.season}</span>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="col-span-2 py-16 text-center bg-slate-50 rounded-[4rem] border-2 border-dashed border-slate-200">
                  <p className="text-slate-400 font-medium text-lg">Keine Rezepte in der Bibliothek.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Stock Alert Sidebar */}
        <div className="space-y-10">
           <section className="bg-slate-900 rounded-[4rem] p-10 text-white shadow-2xl relative overflow-hidden group min-h-[500px]">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-1000">
                <AlertTriangle className="w-32 h-32" />
              </div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center space-x-4 mb-12">
                  <div className="bg-rose-500/20 p-3 rounded-2xl">
                    <AlertTriangle className="text-rose-400 w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-serif">Kritisches Lager</h3>
                </div>
                
                <div className="space-y-8 flex-1">
                  {oils.filter(o => o.quantity < 20).length > 0 ? oils.filter(o => o.quantity < 20).slice(0, 5).map(oil => (
                    <div key={oil.id} className="animate-in slide-in-from-right duration-500">
                      <div className="flex justify-between text-[11px] mb-3">
                        <span className="font-bold text-slate-300 uppercase tracking-widest">{oil.name}</span>
                        <span className="text-rose-400 font-bold">{oil.quantity}ml</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden p-0.5">
                        <div 
                          className="h-full bg-rose-400 rounded-full transition-all duration-1000 shadow-[0_0_12px_rgba(251,113,133,0.5)]" 
                          style={{ width: `${(oil.quantity / 100) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-12 text-slate-500 italic font-serif text-lg">
                      Alle Bestände sind auf Master-Niveau.
                    </div>
                  )}
                </div>
                
                <button className="w-full mt-12 bg-amber-400 text-slate-900 py-6 rounded-[2rem] font-bold text-lg transition hover:bg-amber-300 active:scale-95 shadow-2xl shadow-amber-400/20 flex items-center justify-center space-x-3">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Einkaufsliste</span>
                </button>
              </div>
           </section>

           <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Parfümeur Tipp</h4>
              <p className="text-sm text-slate-600 leading-relaxed font-serif italic">
                "Warten Sie bei der Reifung (Maceration) mindestens 21 Tage, damit sich Kopf- und Herznoten perfekt verbinden."
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
