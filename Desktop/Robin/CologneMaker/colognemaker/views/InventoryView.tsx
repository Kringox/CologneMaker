
import React, { useState } from 'react';
import { Plus, Search, Filter, Trash2, Edit3, X, AlertCircle, Info, Beaker } from 'lucide-react';
import { Oil, NoteType } from '../types';

interface InventoryViewProps {
  oils: Oil[];
  addOil: (oil: Oil) => void;
  updateOil: (oil: Oil) => void;
  removeOil: (id: string) => void;
}

const InventoryView: React.FC<InventoryViewProps> = ({ oils, addOil, updateOil, removeOil }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newOil, setNewOil] = useState<Partial<Oil>>({
    type: NoteType.HEART,
    quantity: 30,
    strength: 5,
    profile: []
  });

  const filteredOils = oils.filter(o => 
    o.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.profile.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newOil.name) {
      addOil({
        ...newOil,
        id: Math.random().toString(36).substr(2, 9),
        profile: (newOil as any).profileString ? (newOil as any).profileString.split(',').map((s: string) => s.trim()) : []
      } as Oil);
      setIsAdding(false);
      setNewOil({ type: NoteType.HEART, quantity: 30, strength: 5, profile: [] });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 tracking-tight">Rohstoff-Lager</h2>
          <p className="text-slate-500 mt-1 font-medium">Verwalten Sie Ihre exklusiven Parfümöle und Essenzen.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-bold flex items-center justify-center space-x-3 shadow-2xl shadow-slate-900/20 active:scale-95 transition-all"
        >
          <Plus className="w-6 h-6" />
          <span className="text-lg">Öl hinzufügen</span>
        </button>
      </header>

      <div className="flex gap-3">
        <div className="flex-1 relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-amber-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Essenzen, Duftprofile oder Noten suchen..." 
            className="w-full pl-16 pr-8 py-5 rounded-[2rem] bg-white border border-slate-100 shadow-sm focus:outline-none focus:ring-4 focus:ring-amber-500/10 text-base transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm text-slate-400 hover:text-slate-900 transition-colors">
          <Filter className="w-6 h-6" />
        </button>
      </div>

      {filteredOils.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
          {filteredOils.map((oil, idx) => (
            <div 
              key={oil.id} 
              className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm group hover:shadow-2xl hover:border-amber-100 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] shadow-sm ${
                  oil.type === NoteType.TOP ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                  oil.type === NoteType.HEART ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                  'bg-amber-50 text-amber-600 border border-amber-100'
                }`}>
                  {oil.type === NoteType.TOP ? 'Kopfnote' : oil.type === NoteType.HEART ? 'Herznote' : 'Basisnote'}
                </div>
                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 text-slate-300 hover:text-slate-900 transition"><Edit3 className="w-4 h-4" /></button>
                  <button onClick={() => removeOil(oil.id)} className="p-2 text-slate-300 hover:text-rose-500 transition"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              
              <h3 className="text-2xl font-serif text-slate-900 mb-2">{oil.name}</h3>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {oil.profile.map(p => (
                  <span key={p} className="text-[10px] bg-slate-50 text-slate-500 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                    {p}
                  </span>
                ))}
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                    <span>Füllstand</span>
                    <span className={oil.quantity < 20 ? 'text-rose-500' : 'text-slate-900'}>{oil.quantity}ml / 100ml</span>
                  </div>
                  <div className="h-2 bg-slate-50 rounded-full overflow-hidden p-0.5 border border-slate-100">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${oil.quantity < 20 ? 'bg-gradient-to-r from-rose-400 to-rose-500' : 'bg-gradient-to-r from-slate-700 to-slate-900'}`} 
                      style={{ width: `${Math.min((oil.quantity / 100) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">IFRA Konform</span>
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Stärke: {oil.strength}/10</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-32 text-center bg-white rounded-[4rem] border border-slate-100 shadow-sm border-dashed">
          <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <Beaker className="w-10 h-10 text-slate-200" />
          </div>
          <h3 className="text-2xl font-serif text-slate-900">Keine Rohstoffe gefunden</h3>
          <p className="text-slate-400 mt-2">Passen Sie Ihre Suche an oder fügen Sie neue Öle hinzu.</p>
        </div>
      )}

      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-[3rem] sm:rounded-[4rem] w-full max-w-xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-500">
            <div className="p-10 border-b border-slate-50 flex justify-between items-center">
              <div>
                <h3 className="text-3xl font-serif">Neuzugang im Labor</h3>
                <p className="text-slate-400 text-sm mt-1 font-medium">Dokumentieren Sie eine neue Essenz.</p>
              </div>
              <button onClick={() => setIsAdding(false)} className="bg-slate-50 p-3 rounded-full text-slate-400 hover:text-slate-900 transition-colors"><X /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-10 space-y-6 pb-[calc(3rem+env(safe-area-inset-bottom))] sm:pb-10">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Name der Essenz</label>
                <input required type="text" className="w-full px-8 py-5 rounded-[2rem] bg-slate-50 focus:ring-4 focus:ring-amber-500/10 border-none text-lg font-medium" placeholder="z.B. Mysore Sandelholz" value={newOil.name || ''} onChange={(e) => setNewOil({...newOil, name: e.target.value})} />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Kategorie</label>
                  <select className="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border-none focus:ring-4 focus:ring-amber-500/10 font-bold" value={newOil.type} onChange={(e) => setNewOil({...newOil, type: e.target.value as NoteType})}>
                    <option value={NoteType.TOP}>Kopfnote</option>
                    <option value={NoteType.HEART}>Herznote</option>
                    <option value={NoteType.BASE}>Basisnote</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Menge (ml)</label>
                  <input type="number" className="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border-none focus:ring-4 focus:ring-amber-500/10 font-bold" value={newOil.quantity} onChange={(e) => setNewOil({...newOil, quantity: parseInt(e.target.value)})} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Duftprofile (kommagetrennt)</label>
                <input type="text" className="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border-none focus:ring-4 focus:ring-amber-500/10" placeholder="z.B. Holzig, Rauchig, Warm" onChange={(e) => setNewOil({...newOil, profileString: e.target.value} as any)} />
              </div>

              <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-[2.5rem] text-lg font-bold shadow-2xl shadow-slate-900/20 active:scale-95 transition-all mt-4">
                In Datenbank aufnehmen
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryView;
