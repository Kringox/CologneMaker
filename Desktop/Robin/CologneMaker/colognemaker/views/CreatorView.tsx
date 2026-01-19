
import React, { useState, useMemo } from 'react';
/* Added ShoppingCart to the imports from lucide-react */
import { Sparkles, Beaker, List, Wand2, Info, Plus, Trash2, Save, ChevronRight, ShoppingCart } from 'lucide-react';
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
  const [textDescription, setTextDescription] = useState('');
  const [generatedRecipe, setGeneratedRecipe] = useState<any>(null);

  // States for Manual Mode
  const [manualIngredients, setManualIngredients] = useState<{oilId: string, percentage: number}[]>([]);
  const [manualName, setManualName] = useState('');

  const totalPercentage = useMemo(() => manualIngredients.reduce((sum, i) => sum + i.percentage, 0), [manualIngredients]);

  const handleCreateDupe = async () => {
    if (!perfumeQuery) return;
    setLoading(true);
    try {
      const data = await generateDupeRecipe(perfumeQuery, oils);
      setGeneratedRecipe(data);
    } catch (err) {
      alert("KI-Fehler. Bitte API-Key in Vercel prüfen.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFromText = async () => {
    if (!textDescription) return;
    setLoading(true);
    try {
      const data = await generateScentFromText(textDescription, oils, userProfile);
      setGeneratedRecipe(data);
    } catch (err) {
      alert("KI-Fehler. Bitte API-Key in Vercel prüfen.");
    } finally {
      setLoading(false);
    }
  };

  const saveToLibrary = (data: any) => {
    const isManual = !data.ingredients; // Simplified check
    const recipeToSave: Recipe = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.recipeName || data.name || manualName || 'Neuer Duft',
      type: mode === 'Dupe' ? 'Dupe' : 'Original',
      ingredients: data.ingredients ? data.ingredients.map((ing: any) => ({
        oilId: oils.find(o => o.name === ing.oilName)?.id || oils[0]?.id || '',
        percentage: ing.percentage
      })) : manualIngredients,
      concentration: Concentration.EDP,
      alcoholPercentage: 80,
      season: data.season || 'Summer',
      timeOfDay: 'Day',
      tags: data.tags || ['Custom'],
      description: data.description || 'Manuell erstellte Rezeptur.',
      scores: data.scores || { balance: 80, longevity: 70, projection: 70 },
      maturityDays: 28,
      createdAt: new Date().toISOString()
    };
    addRecipe(recipeToSave);
    alert('Rezept erfolgreich gespeichert!');
    setGeneratedRecipe(null);
    setManualIngredients([]);
    setManualName('');
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <header className="mb-2">
        <h2 className="text-3xl font-serif text-slate-900 tracking-tight">Creator Hub</h2>
        <p className="text-slate-500 mt-1 font-medium italic">Vom Gedanken zur Formel.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { id: 'Manual', icon: List, title: 'Labor', desc: 'Präziser Baukasten' },
          { id: 'Dupe', icon: Beaker, title: 'Dupe AI', desc: 'Düfte analysieren' },
          { id: 'Text', icon: Wand2, title: 'Vibe AI', desc: 'Text zu Rezept' },
        ].map(m => (
          <button 
            key={m.id}
            onClick={() => { setMode(m.id as any); setGeneratedRecipe(null); }}
            className={`p-6 rounded-[2.5rem] border text-left transition-all duration-300 flex items-center sm:block ${
              mode === m.id 
              ? 'bg-slate-900 text-white border-slate-900 shadow-2xl scale-[1.02]' 
              : 'bg-white text-slate-900 border-slate-100 hover:border-amber-200'
            }`}
          >
            <div className={`p-3 rounded-2xl mr-4 sm:mr-0 sm:mb-4 inline-block ${mode === m.id ? 'bg-amber-400 text-amber-950' : 'bg-slate-50 text-slate-400'}`}>
              <m.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-lg">{m.title}</h4>
              <p className={`text-[10px] uppercase font-bold tracking-widest mt-0.5 ${mode === m.id ? 'text-slate-400' : 'text-slate-500'}`}>{m.desc}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-6 md:p-12 min-h-[400px]">
        {!generatedRecipe ? (
          <div className="max-w-2xl mx-auto">
            {mode === 'Dupe' && (
              <div className="space-y-8 text-center py-10">
                <div className="bg-amber-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Beaker className="text-amber-600 w-10 h-10" />
                </div>
                <h3 className="text-3xl font-serif">Inspirations-Quelle</h3>
                <p className="text-slate-500 -mt-4">Nennen Sie ein Parfüm, das Sie interpretieren möchten.</p>
                <input 
                  type="text" 
                  placeholder="z.B. Aventus by Creed" 
                  className="w-full px-8 py-5 rounded-3xl bg-slate-50 text-xl text-center focus:ring-4 focus:ring-amber-500/10 border-none transition-all"
                  value={perfumeQuery}
                  onChange={(e) => setPerfumeQuery(e.target.value)}
                />
                <button 
                  onClick={handleCreateDupe}
                  disabled={loading || !perfumeQuery}
                  className="w-full bg-slate-900 text-white py-6 rounded-3xl font-bold flex items-center justify-center space-x-3 disabled:opacity-50 shadow-xl"
                >
                  {loading ? <LoadingCircle /> : <Sparkles className="w-6 h-6 text-amber-400" />}
                  <span className="text-lg">KI-Analyse & Rezeptur erstellen</span>
                </button>
              </div>
            )}

            {mode === 'Text' && (
              <div className="space-y-8 text-center py-10">
                <div className="bg-amber-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Wand2 className="text-amber-600 w-10 h-10" />
                </div>
                <h3 className="text-3xl font-serif">Vibe-to-Scent</h3>
                <textarea 
                  className="w-full h-44 px-8 py-8 rounded-[2.5rem] bg-slate-50 text-xl resize-none focus:ring-4 focus:ring-amber-500/10 border-none"
                  placeholder="Beschreiben Sie ein Gefühl, einen Ort oder Farben... 'Ein nebliger Morgen im Nadelwald, kühler Regen auf Moos...'"
                  value={textDescription}
                  onChange={(e) => setTextDescription(e.target.value)}
                ></textarea>
                <button 
                  onClick={handleCreateFromText}
                  disabled={loading || !textDescription}
                  className="w-full bg-amber-400 text-amber-950 py-6 rounded-3xl font-bold flex items-center justify-center space-x-3 disabled:opacity-50 shadow-xl"
                >
                  {loading ? <LoadingCircle /> : <Sparkles className="w-6 h-6" />}
                  <span className="text-lg">In Duft-Formel übersetzen</span>
                </button>
              </div>
            )}

            {mode === 'Manual' && (
              <div className="space-y-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <input 
                    type="text" 
                    placeholder="Name der Kreation..." 
                    className="text-3xl font-serif bg-transparent border-none focus:ring-0 p-0 text-slate-900 placeholder:text-slate-200"
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                  />
                  <div className={`px-6 py-2 rounded-2xl font-bold text-sm ${totalPercentage === 100 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    Total: {totalPercentage}%
                  </div>
                </div>

                <div className="space-y-4">
                  {manualIngredients.map((ing, idx) => {
                    const oil = oils.find(o => o.id === ing.oilId);
                    return (
                      <div key={idx} className="flex items-center space-x-4 bg-slate-50 p-5 rounded-3xl group animate-in slide-in-from-left duration-300" style={{ animationDelay: `${idx * 50}ms` }}>
                        <div className={`w-3 h-3 rounded-full ${oil?.type === NoteType.TOP ? 'bg-blue-400' : oil?.type === NoteType.HEART ? 'bg-rose-400' : 'bg-amber-400'}`} />
                        <div className="flex-1 font-bold text-slate-700">{oil?.name}</div>
                        <input 
                          type="range" 
                          className="w-24 sm:w-48 accent-slate-900" 
                          min="1" max="100" 
                          value={ing.percentage}
                          onChange={(e) => {
                            const newIngs = [...manualIngredients];
                            newIngs[idx].percentage = parseInt(e.target.value);
                            setManualIngredients(newIngs);
                          }}
                        />
                        <div className="w-12 text-right font-serif italic text-lg">{ing.percentage}%</div>
                        <button 
                          onClick={() => setManualIngredients(manualIngredients.filter((_, i) => i !== idx))}
                          className="text-slate-300 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    );
                  })}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    <select 
                      className="bg-slate-100 border-none rounded-2xl p-4 font-bold text-sm"
                      onChange={(e) => {
                        if (e.target.value && !manualIngredients.find(i => i.oilId === e.target.value)) {
                          setManualIngredients([...manualIngredients, { oilId: e.target.value, percentage: 10 }]);
                          e.target.value = "";
                        }
                      }}
                      defaultValue=""
                    >
                      <option value="" disabled>+ Öl hinzufügen...</option>
                      {oils.filter(o => !manualIngredients.find(mi => mi.oilId === o.id)).map(o => (
                        <option key={o.id} value={o.id}>{o.name} ({o.type})</option>
                      ))}
                    </select>
                    <button 
                      onClick={() => saveToLibrary({})}
                      disabled={manualIngredients.length === 0 || !manualName}
                      className="bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center space-x-2 disabled:opacity-30"
                    >
                      <Save className="w-5 h-5" />
                      <span>Rezept speichern</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-10 animate-in zoom-in-95 duration-500">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-50 pb-8">
              <div>
                <h3 className="text-4xl font-serif text-slate-900 leading-tight">{generatedRecipe.recipeName || generatedRecipe.name}</h3>
                <div className="flex items-center space-x-3 mt-2">
                   <span className="bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">KI-Vorschlag</span>
                   <span className="text-slate-400 text-xs font-medium">Matching Score: {generatedRecipe.matchingScore || 92}%</span>
                </div>
              </div>
              <div className="flex space-x-3">
                <button onClick={() => setGeneratedRecipe(null)} className="px-8 py-4 rounded-2xl bg-slate-50 font-bold text-slate-500 hover:bg-slate-100 transition">Reset</button>
                <button onClick={() => saveToLibrary(generatedRecipe)} className="px-10 py-4 rounded-2xl bg-slate-900 text-white font-bold shadow-2xl shadow-slate-900/20 active:scale-95 transition-transform">In Library speichern</button>
              </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                  <div className="w-4 h-[1px] bg-slate-200 mr-2"></div>
                  Komponenten
                </h4>
                <div className="space-y-3">
                  {generatedRecipe.ingredients.map((ing: any, i: number) => (
                    <div key={i} className={`group p-5 rounded-3xl flex items-center justify-between transition-all ${ing.isMissing ? 'bg-rose-50 border border-rose-100' : 'bg-slate-50 hover:bg-slate-100/80'}`}>
                      <div className="flex items-center space-x-4">
                        <div className={`w-2.5 h-2.5 rounded-full ${ing.isMissing ? 'bg-rose-400 animate-pulse' : 'bg-slate-900'}`}></div>
                        <span className="font-bold text-slate-800">{ing.oilName}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="font-serif italic text-2xl text-slate-900">{ing.percentage}%</span>
                        {/* ShoppingCart icon is now correctly imported */}
                        {ing.isMissing && <ShoppingCart className="w-4 h-4 text-rose-400" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <div className="bg-amber-50/50 p-8 rounded-[3rem] border border-amber-100 relative overflow-hidden group">
                  <Sparkles className="absolute -top-4 -right-4 w-24 h-24 text-amber-200/20 group-hover:rotate-12 transition-transform duration-1000" />
                  <h4 className="text-[10px] font-bold text-amber-800 uppercase tracking-widest mb-4">Parfümeur-Notizen</h4>
                  <p className="text-lg text-amber-950 italic leading-relaxed relative z-10 font-serif">
                    "{generatedRecipe.description}"
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Balance', score: generatedRecipe.scores?.balance || 85 },
                    { label: 'Sillage', score: generatedRecipe.scores?.projection || 75 },
                    { label: 'Halt', score: generatedRecipe.scores?.longevity || 65 },
                  ].map(s => (
                    <div key={s.label} className="bg-white border border-slate-100 p-5 rounded-3xl text-center shadow-sm">
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mb-1">{s.label}</p>
                      <p className="text-2xl font-serif font-bold text-slate-900">{s.score}</p>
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
  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
);

export default CreatorView;
