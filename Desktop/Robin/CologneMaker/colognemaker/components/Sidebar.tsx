
import React from 'react';
import { 
  LayoutDashboard, 
  Beaker, 
  Database, 
  BookOpen, 
  BarChart3, 
  Settings,
  Droplets
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: 'Dashboard', icon: LayoutDashboard, label: 'Home' },
    { id: 'Inventory', icon: Database, label: 'Lager' },
    { id: 'Creator', icon: Beaker, label: 'Create' },
    { id: 'Recipes', icon: BookOpen, label: 'Library' },
    { id: 'Analysis', icon: BarChart3, label: 'Check' },
    { id: 'Settings', icon: Settings, label: 'Profil' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex w-64 bg-white border-r h-full flex-col shadow-sm">
        <div className="p-8 flex items-center space-x-3">
          <div className="bg-amber-100 p-2 rounded-lg">
            <Droplets className="text-amber-700 w-6 h-6" />
          </div>
          <h1 className="text-2xl font-serif text-slate-900 tracking-tight">CologneMaker</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id as ViewType)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                  ? 'bg-amber-50 text-amber-900 border border-amber-200 shadow-sm' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-amber-600' : 'text-slate-400'}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
        
        <div className="p-6 border-t mt-auto">
          <div className="bg-slate-900 rounded-2xl p-4 text-white">
            <p className="text-xs text-slate-400 uppercase font-bold mb-2">Pro Plan Status</p>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold">Gemini 3 Pro</span>
              <span className="bg-green-500 w-2 h-2 rounded-full animate-pulse"></span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 z-50 flex justify-around items-center px-2 pb-[env(safe-area-inset-bottom)] h-[calc(4.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_12px_rgba(0,0,0,0.03)]">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewType)}
              className="flex flex-col items-center justify-center flex-1 py-2"
            >
              <div className={`p-2 rounded-xl transition-all duration-300 ${
                isActive ? 'bg-amber-100 text-amber-700' : 'text-slate-400'
              }`}>
                <Icon className="w-6 h-6" />
              </div>
              <span className={`text-[10px] font-bold mt-1 transition-colors ${
                isActive ? 'text-amber-700' : 'text-slate-400'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
};

export default Sidebar;
