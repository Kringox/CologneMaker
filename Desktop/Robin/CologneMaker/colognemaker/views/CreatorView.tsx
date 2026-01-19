
import React, { useState } from 'react';
import { Sparkles, Beaker, Search, List, Wand2, Save, Info, ShoppingCart } from 'lucide-react';
import { Oil, NoteType, Recipe, Concentration, UserProfile } from '../types';
import { generateDupeRecipe, generateScentFromText } from '../services/geminiService';

interface CreatorViewProps {
  oils: Oil[];
  addRecipe: (recipe: Recipe) => void;
  userProfile: UserProfile;
}

const CreatorView: React.FC<CreatorViewProps> = ({ oils, addRecipe, userProfile }) => {
  const [mode, setMode] = useState<'Manual' | 'Dupe' | 'Text'>('Manual');
  const [loading, setLoading] = useState(false);
  const [perfumeQuery, setPerfumeQuery] = useState('');
  const [generatedRecipe, setGeneratedRecipe] = useState<any>(null);

  const handleCreateDupe = async () => {
    if (!perfumeQuery) return;
    setLoading(true);
    try {
      const data = await generateDupeRecipe(perfumeQuery, oils);
      setGeneratedRecipe(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFromText = async (text: string) => {
    if (!text) return;
    setLoading(true);
    try {
      const data = await generateScentFromText(text, oils, userProfile);
      setGeneratedRecipe(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const saveToLibrary = (data: any) => {
    const newRecipe: Recipe = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.recipeName || data.name || 'Neuer Duft',
      type: mode === 'Dupe' ? 'Dupe' : 'Original',
      ingredients: data.ingredients.map((ing: any) => ({
        oilId: oils.find(o => o.name === ing.oilName)?.id || '',
        percentage: ing.percentage
      })).filter((i: any) => i.oilId !== ''),
      concentration: Concentration.EDP,
      alcoholPercentage: 80,
      season: data.season || 'Summer',
      timeOfDay: 'Day',
      tags: data.tags || [],
      description: data.description || '',
      scores: data.scores || { balance: 80, longevity: 70, projection: 70 },
      maturityDays: 28,
      createdAt: new Date().toISOString()
    };
    addRecipe(newRecipe);
    alert('Rezept gespeichert!');
    setGeneratedRecipe(null);
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <header className="mb-2">
        <h2 className="text-2xl md:text-3xl font-serif text-slate-900">Creator Hub</h2>
        <p className="text-sm text-slate-500 mt-0.5">Wählen Sie Ihren Erstellungs-Modus.</p>
      </header>

      {/* Mode Switcher - Stacked on Mobile, horizontal on Tablet+ */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { id: 'Manual', icon: List, title: 'Manuell', desc: 'Präziser Baukasten' },
          { id: 'Dupe', icon: Beaker, title: 'Dupe', desc: 'Originale kopieren' },
          { id: 'Text', icon: Wand2, title: 'KI Text', desc: 'Vibe zu Formel' },
        ].map(m => (
          <button 
            key={m.id}
            onClick={() => { setMode(m.id as any); setGeneratedRecipe(null); }}
            className={`p-5 rounded-[2rem] border text-left transition-all duration-300 flex items-center sm:block ${
              mode === m.id 
              ? 'bg-slate-900 text-white border-slate-900 shadow-xl' 
              : 'bg-white text-slate-900 border-slate-100'
            }`}
          >
            <div className={`p-3 rounded-2xl mr-4 sm:mr-0 sm:mb-4 inline-block ${mode === m.id ? 'bg-amber-400/20 text-amber-400' : 'bg-slate-50 text-slate-400'}`}>
              <m.icon className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-base">{m.title}</h4>
              <p className={`text-[10px] mt-0.5 ${mode === m.id ? 'text-slate-400' : 'text-slate-500'}`}>{m.desc}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-6 md:p-10 min-h-[300px]">
        {!generatedRecipe ? (
          <div className="max-w-xl mx-auto py-4 md:py-10">
            {mode === 'Dupe' && (
              <div className="space-y-6 text-center">
                <h3 className="text-xl md:text-2xl font-serif">Original Duft analysieren</h3>
                <input 
                  type="text" 
                  placeholder="z.B. Sauvage von Dior" 
                  className="w-full px-6 py-4 rounded-3xl bg-slate-50 text-lg text-center focus:ring-2 focus:ring-amber-500/20"
                  value={perfumeQuery}
                  onChange={(e) => setPerfumeQuery(e.target.value)}
                />
                <button 
                  onClick={handleCreateDupe}
                  disabled={loading}
                  className="w-full bg-slate-900 text-white py-5 rounded-3xl font-bold flex items-center justify-center space-x-3 disabled:opacity-50"
                >
                  {loading ? <LoadingCircle /> : <Sparkles className="w-5 h-5 text-amber-400" />}
                  <span>KI-Analyse starten</span>
                </button>
              </div>
            )}

            {mode === 'Text' && (
              <div className="space-y-6 text-center">
                <h3 className="text-xl md:text-2xl font-serif">KI Text-zu-Duft</h3>
                <textarea 
                  className="w-full h-36 px-6 py-6 rounded-[2rem] bg-slate-50 text-lg resize-none focus:ring-2 focus:ring-amber-500/20"
                  placeholder="Beschreiben Sie einen Moment, einen Ort oder einen Vibe..."
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleCreateFromText(e.currentTarget.value); } }}
                ></textarea>
                <button 
                  onClick={(e) => handleCreateFromText(perfumeQuery)}
                  disabled={loading}
                  className="w-full bg-amber-400 text-amber-950 py-5 rounded-3xl font-bold flex items-center justify-center space-x-3 disabled:opacity-50"
                >
                  {loading ? <LoadingCircle /> : <Wand2 className="w-5 h-5" />}
                  <span>Rezept generieren</span>
                </button>
              </div>
            )}

            {mode === 'Manual' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold">Komponenten</h3>
                  <div className="flex items-center space-x-1 text-[10px] text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full">
                    <Info className="w-3 h-3" />
                    <span>Total: 0%</span>
                  </div>
                </div>
                <div className="space-y-3">
                  {oils.slice(0, 5).map(oil => (
                    <div key={oil.id} className="bg-slate-50/50 p-4 rounded-3xl flex items-center space-x-4">
                      <div className={`w-2 h-2 rounded-full shrink-0 ${oil.type === NoteType.TOP ? 'bg-blue-400' : oil.type === NoteType.HEART ? 'bg-rose-400' : 'bg-amber-400'}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate">{oil.name}</p>
                      </div>
                      <input type="range" className="w-24 md:w-32 accent-slate-900" />
                    </div>
                  ))}
                  <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-3xl text-xs font-bold text-slate-400 hover:bg-slate-50 transition">
                    + Weiteres Öl hinzufügen
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-50 pb-6">
              <div>
                <h3 className="text-2xl font-serif text-slate-900">{generatedRecipe.recipeName || generatedRecipe.name}</h3>
                <p className="text-xs text-slate-500 mt-1">KI-Vorschlag basierend auf Ihrem Lager</p>
              </div>
              <div className="flex space-x-2">
                <button onClick={() => setGeneratedRecipe(null)} className="flex-1 md:flex-none px-6 py-3 rounded-2xl bg-slate-50 font-bold text-slate-500 text-sm">Reset</button>
                <button onClick={() => saveToLibrary(generatedRecipe)} className="flex-1 md:flex-none px-8 py-3 rounded-2xl bg-slate-900 text-white font-bold text-sm shadow-xl shadow-slate-900/10">Speichern</button>
              </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Rezeptur</h4>
                <div className="space-y-2">
                  {generatedRecipe.ingredients.map((ing: any, i: number) => (
                    <div key={i} className={`p-4 rounded-2xl flex items-center justify-between ${ing.isMissing ? 'bg-rose-50 border border-rose-100' : 'bg-slate-50'}`}>
                      <span className="text-sm font-bold truncate pr-4">{ing.oilName}</span>
                      <span className="font-serif italic text-lg shrink-0">{ing.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100">
                  <p className="text-sm text-amber-900 italic leading-relaxed">"{generatedRecipe.description}"</p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Balance', score: generatedRecipe.scores?.balance || 85 },
                    { label: 'Haltbarkeit', score: generatedRecipe.scores?.longevity || 75 },
                    { label: 'Sillage', score: generatedRecipe.scores?.projection || 65 },
                  ].map(s => (
                    <div key={s.label} className="bg-white border border-slate-100 p-3 rounded-2xl text-center shadow-sm">
                      <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">{s.label}</p>
                      <p className="text-lg font-serif font-bold text-slate-900">{s.score}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const LoadingCircle = () => (
  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
);

export default CreatorView;
