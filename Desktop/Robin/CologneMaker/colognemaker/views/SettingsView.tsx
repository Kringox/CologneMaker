
import React from 'react';
import { User, Shield, Save, RefreshCcw } from 'lucide-react';
import { UserProfile } from '../types';

interface SettingsViewProps {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  onReset: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ profile, setProfile, onReset }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <header>
        <h2 className="text-3xl font-serif text-slate-900">KI-Profil & Einstellungen</h2>
        <p className="text-slate-500 mt-1">Personalisieren Sie Ihre KI-Erfahrung.</p>
      </header>

      <div className="space-y-6">
        <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-8">
             <div className="bg-slate-900 p-2.5 rounded-2xl shadow-lg">
                <User className="text-amber-400 w-5 h-5" />
             </div>
             <h3 className="text-xl font-bold text-slate-900">Persönlicher Stil</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">Bevorzugter Stil</label>
              <input 
                type="text" 
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-amber-500/20 text-slate-900"
                value={profile.style}
                onChange={(e) => setProfile({...profile, style: e.target.value})}
                placeholder="z.B. Frisch, Orientalisch, Leder-Düfte"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">Hauptziel</label>
                <select 
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-amber-500/20 text-slate-900"
                  value={profile.goal}
                  onChange={(e) => setProfile({...profile, goal: e.target.value as any})}
                >
                  <option value="Both">Beides (Dupes & Eigenes)</option>
                  <option value="Dupes">Nur Dupes nachbauen</option>
                  <option value="Creativity">Fokus auf Eigenkreationen</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">Komplexität</label>
                <select 
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-amber-500/20 text-slate-900"
                  value={profile.complexityLevel}
                  onChange={(e) => setProfile({...profile, complexityLevel: e.target.value as any})}
                >
                  <option value="Simple">Einfach (3-5 Öle)</option>
                  <option value="Medium">Standard (5-10 Öle)</option>
                  <option value="Complex">Experte (10+ Öle)</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
           <div className="flex items-center space-x-3 mb-8">
             <div className="bg-amber-50 p-2.5 rounded-2xl">
                <Shield className="text-amber-600 w-5 h-5" />
             </div>
             <h3 className="text-xl font-bold text-slate-900">Datenbank & Sicherheit</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-5 bg-slate-50 rounded-3xl border border-slate-100">
              <div>
                <p className="font-bold text-slate-900">Lokale Speicherung</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold mt-1">Status: Aktiv (100% Free)</p>
              </div>
              <div className="w-12 h-6 bg-slate-900 rounded-full relative p-1">
                 <div className="w-4 h-4 bg-amber-400 rounded-full ml-auto"></div>
              </div>
            </div>

            <button 
              onClick={onReset}
              className="w-full flex items-center justify-between p-5 bg-rose-50 rounded-3xl border border-rose-100 group transition-all"
            >
              <div>
                <p className="font-bold text-rose-900">Daten zurücksetzen</p>
                <p className="text-[10px] text-rose-500 uppercase font-bold mt-1">Löscht alle Öle und Rezepte</p>
              </div>
              <RefreshCcw className="text-rose-400 group-hover:rotate-180 transition-transform duration-500" />
            </button>
          </div>
        </section>

        <button 
          onClick={() => alert('Einstellungen gespeichert!')}
          className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-bold hover:bg-slate-800 transition shadow-xl shadow-slate-900/10 flex items-center justify-center space-x-3 active:scale-95"
        >
          <Save className="w-5 h-5" />
          <span>Profil speichern</span>
        </button>
      </div>
    </div>
  );
};

export default SettingsView;
