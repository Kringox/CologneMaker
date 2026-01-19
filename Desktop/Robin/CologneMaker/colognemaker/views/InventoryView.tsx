
import React, { useState } from 'react';
import { Plus, Search, Filter, Trash2, Edit3, X } from 'lucide-react';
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
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-serif text-slate-900">Öl-Lager</h2>
          <p className="text-sm text-slate-500 mt-0.5">Ihr Rohstoff-Bestand.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="w-full sm:w-auto bg-slate-900 text-white px-8 py-4 rounded-3xl font-bold flex items-center justify-center space-x-2 shadow-xl shadow-slate-900/10 active:scale-95 transition-transform"
        >
          <Plus className="w-5 h-5" />
          <span>Hinzufügen</span>
        </button>
      </header>

      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Öl suchen..." 
            className="w-full pl-12 pr-4 py-4 rounded-[1.5rem] bg-white border border-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm text-slate-400">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {filteredOils.map((oil) => (
          <div key={oil.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group hover:shadow-lg transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${
                oil.type === NoteType.TOP ? 'bg-blue-50 text-blue-600' :
                oil.type === NoteType.HEART ? 'bg-rose-50 text-rose-600' :
                'bg-amber-50 text-amber-600'
              }`}>
                {oil.type}
              </div>
              <div className="flex space-x-1">
                <button className="p-2 text-slate-300 hover:text-slate-900 transition"><Edit3 className="w-4 h-4" /></button>
                <button onClick={() => removeOil(oil.id)} className="p-2 text-slate-300 hover:text-rose-500 transition"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-1">{oil.name}</h3>
            
            <div className="flex flex-wrap gap-1 mb-6">
              {oil.profile.map(p => (
                <span key={p} className="text-[10px] text-slate-400 font-medium">#{p}</span>
              ))}
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                  <span>Bestand</span>
                  <span className={oil.quantity < 20 ? 'text-rose-500' : 'text-slate-900'}>{oil.quantity}ml</span>
                </div>
                <div className="h-1.5 bg-slate-50 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${oil.quantity < 20 ? 'bg-rose-400' : 'bg-slate-900'}`} 
                    style={{ width: `${Math.min((oil.quantity / 100) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center">
              <h3 className="text-2xl font-serif">Neues Öl</h3>
              <button onClick={() => setIsAdding(false)} className="bg-slate-50 p-2 rounded-full text-slate-400 hover:text-slate-900"><X /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-5 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:pb-8">
              <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 focus:ring-2 focus:ring-amber-500/20 text-base" placeholder="Name" value={newOil.name || ''} onChange={(e) => setNewOil({...newOil, name: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 focus:ring-2 focus:ring-amber-500/20" value={newOil.type} onChange={(e) => setNewOil({...newOil, type: e.target.value as NoteType})}>
                  <option value={NoteType.TOP}>Kopfnote</option>
                  <option value={NoteType.HEART}>Herznote</option>
                  <option value={NoteType.BASE}>Basisnote</option>
                </select>
                <input type="number" className="w-full px-6 py-4 rounded-2xl bg-slate-50 focus:ring-2 focus:ring-amber-500/20" value={newOil.quantity} onChange={(e) => setNewOil({...newOil, quantity: parseInt(e.target.value)})} />
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-3xl font-bold shadow-xl shadow-slate-900/10 active:scale-95 transition">In Datenbank speichern</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryView;
