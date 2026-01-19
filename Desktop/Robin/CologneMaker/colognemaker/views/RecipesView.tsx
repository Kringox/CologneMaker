
import React, { useState } from 'react';
import { Search, Filter, Calendar, Clock, Tag, ChevronRight, Droplets, Trash2, Edit3, X, Save, AlertCircle } from 'lucide-react';
import { Recipe, Oil, NoteType, Concentration } from '../types';

interface RecipesViewProps {
  recipes: Recipe[];
  oils: Oil[];
  removeRecipe: (id: string) => void;
  updateRecipe: (recipe: Recipe) => void;
}

const RecipesView: React.FC<RecipesViewProps> = ({ recipes, oils, removeRecipe, updateRecipe }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'All' | 'Summer' | 'Winter'>('All');
  
  const [viewingRecipe, setViewingRecipe] = useState<Recipe | null>(null);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = recipes.filter(r => 
    (filter === 'All' || r.season === filter) &&
    (r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Möchten Sie das Rezept "${name}" wirklich unwiderruflich löschen?`)) {
      removeRecipe(id);
    }
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRecipe) {
      updateRecipe(editingRecipe);
      setEditingRecipe(null);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif text-slate-900">Rezept-Bibliothek</h2>
          <p className="text-slate-500 mt-1">Stöbern Sie in Ihren Kreationen und Dupes.</p>
        </div>
      </header>

      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Rezepte nach Namen oder Tags suchen..." 
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-sm self-start">
          {(['All', 'Summer', 'Winter'] as const).map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition ${filter === f ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              {/* Fix: Use "Summer" instead of "Sommer" for comparison as "f" is 'All' | 'Summer' | 'Winter' */}
              {f === 'All' ? 'Alle' : f === 'Summer' ? 'Sommer' : 'Winter'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRecipes.map((recipe) => (
          <div key={recipe.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden group hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col relative">
            {/* Action Buttons on Card */}
            <div className="absolute top-4 right-4 z-10 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={(e) => { e.stopPropagation(); setEditingRecipe(recipe); }}
                className="p-2 bg-white/90 backdrop-blur rounded-xl shadow-sm text-slate-600 hover:text-amber-600 transition"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); handleDelete(recipe.id, recipe.name); }}
                className="p-2 bg-white/90 backdrop-blur rounded-xl shadow-sm text-slate-600 hover:text-rose-600 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="h-48 bg-slate-100 relative overflow-hidden flex items-center justify-center cursor-pointer" onClick={() => setViewingRecipe(recipe)}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              <Droplets className="w-16 h-16 text-slate-300 group-hover:scale-110 group-hover:text-amber-200 transition-all duration-700" />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
                  {recipe.type === 'Dupe' ? 'Inspiration' : 'Original'}
                </span>
              </div>
            </div>
            
            <div className="p-8 flex-1 space-y-6">
              <div className="cursor-pointer" onClick={() => setViewingRecipe(recipe)}>
                <h3 className="text-2xl font-serif text-slate-900 group-hover:text-amber-800 transition-colors">{recipe.name}</h3>
                <p className="text-slate-500 text-sm italic mt-1 line-clamp-2">"{recipe.description}"</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 text-slate-400">
                  <Clock className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase">{recipe.concentration}</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <Calendar className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase">{recipe.season}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {recipe.tags.map(tag => (
                  <span key={tag} className="text-[10px] bg-amber-50 text-amber-800 px-3 py-1 rounded-full font-bold">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {recipe.ingredients.slice(0, 3).map((ing, i) => {
                    const oil = oils.find(o => o.id === ing.oilId);
                    return (
                      <div key={i} className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold ${
                        oil?.type === NoteType.TOP ? 'bg-blue-100 text-blue-600' :
                        oil?.type === NoteType.HEART ? 'bg-rose-100 text-rose-600' :
                        'bg-amber-100 text-amber-600'
                      }`} title={oil?.name}>
                        {oil?.name.charAt(0)}
                      </div>
                    );
                  })}
                  {recipe.ingredients.length > 3 && (
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                      +{recipe.ingredients.length - 3}
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => setViewingRecipe(recipe)}
                  className="flex items-center space-x-1 text-slate-900 font-bold text-sm hover:text-amber-700 transition"
                >
                  <span>Anzeigen</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* VIEW MODAL */}
      {viewingRecipe && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            <div className="p-8 border-b border-slate-100 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">{viewingRecipe.type}</span>
                <h3 className="text-3xl font-serif mt-2">{viewingRecipe.name}</h3>
              </div>
              <button onClick={() => setViewingRecipe(null)} className="text-slate-400 hover:text-slate-900 p-2"><X /></button>
            </div>
            
            <div className="p-8 space-y-8 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <h4 className="font-bold text-slate-900 flex items-center space-x-2">
                    <Droplets className="w-4 h-4 text-amber-500" />
                    <span>Zusammensetzung</span>
                  </h4>
                  <div className="space-y-3">
                    {viewingRecipe.ingredients.map((ing, i) => {
                      const oil = oils.find(o => o.id === ing.oilId);
                      return (
                        <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                          <div className="flex items-center space-x-3">
                            <div className={`w-2 h-2 rounded-full ${
                                oil?.type === NoteType.TOP ? 'bg-blue-400' :
                                oil?.type === NoteType.HEART ? 'bg-rose-400' :
                                'bg-amber-400'
                            }`}></div>
                            <span className="text-sm font-medium">{oil?.name || 'Unbekanntes Öl'}</span>
                          </div>
                          <span className="font-serif italic text-slate-600">{ing.percentage}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                    <h4 className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-3">Charakter</h4>
                    <p className="text-sm text-amber-900 italic leading-relaxed leading-snug">"{viewingRecipe.description}"</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-xl text-center">
                       <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Balance</p>
                       <p className="text-xl font-serif text-slate-900">{viewingRecipe.scores.balance}/100</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl text-center">
                       <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Haltbarkeit</p>
                       <p className="text-xl font-serif text-slate-900">{viewingRecipe.scores.longevity}/100</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Reifezeit: {viewingRecipe.maturityDays} Tage</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-slate-500">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Erstellt am: {new Date(viewingRecipe.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-50">
                {viewingRecipe.tags.map(tag => (
                  <span key={tag} className="flex items-center space-x-1 text-[10px] font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Tag className="w-3 h-3" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editingRecipe && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-2xl font-serif">Rezept bearbeiten</h3>
              <button onClick={() => setEditingRecipe(null)} className="text-slate-400 hover:text-slate-900"><X /></button>
            </div>
            <form onSubmit={handleUpdate} className="p-8 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    value={editingRecipe.name}
                    onChange={(e) => setEditingRecipe({...editingRecipe, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Konzentration</label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                      value={editingRecipe.concentration}
                      onChange={(e) => setEditingRecipe({...editingRecipe, concentration: e.target.value as Concentration})}
                    >
                      {Object.values(Concentration).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Saison</label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                      value={editingRecipe.season}
                      onChange={(e) => setEditingRecipe({...editingRecipe, season: e.target.value as any})}
                    >
                      <option value="Summer">Sommer</option>
                      <option value="Winter">Winter</option>
                      <option value="All">Ganzjährig</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Beschreibung</label>
                  <textarea 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 h-24 resize-none"
                    value={editingRecipe.description}
                    onChange={(e) => setEditingRecipe({...editingRecipe, description: e.target.value})}
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Tags (kommagetrennt)</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    value={editingRecipe.tags.join(', ')}
                    onChange={(e) => setEditingRecipe({...editingRecipe, tags: e.target.value.split(',').map(t => t.trim()).filter(t => t !== '')})}
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-200 flex items-center justify-center space-x-2"
              >
                <Save className="w-5 h-5" />
                <span>Änderungen speichern</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipesView;
