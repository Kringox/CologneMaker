
import React, { useState, useEffect } from 'react';
import { ViewType, Oil, Recipe, UserProfile } from './types';
import { INITIAL_OILS, INITIAL_RECIPES } from './constants';
import Sidebar from './components/Sidebar';
import DashboardView from './views/DashboardView';
import InventoryView from './views/InventoryView';
import CreatorView from './views/CreatorView';
import RecipesView from './views/RecipesView';
import AnalysisView from './views/AnalysisView';
import SettingsView from './views/SettingsView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('Dashboard');
  
  // Lade initialen State aus LocalStorage oder nutze Konstanten
  const [oils, setOils] = useState<Oil[]>(() => {
    const saved = localStorage.getItem('cm_oils');
    return saved ? JSON.parse(saved) : INITIAL_OILS;
  });

  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('cm_recipes');
    return saved ? JSON.parse(saved) : INITIAL_RECIPES;
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('cm_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Master Parfumeur',
      style: 'Modern Fresh',
      goal: 'Both',
      budgetLevel: 'Standard',
      complexityLevel: 'Medium'
    };
  });

  // Speichere Daten automatisch, wenn sie sich ändern
  useEffect(() => {
    localStorage.setItem('cm_oils', JSON.stringify(oils));
  }, [oils]);

  useEffect(() => {
    localStorage.setItem('cm_recipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem('cm_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  const addOil = (oil: Oil) => setOils(prev => [...prev, oil]);
  const updateOil = (updatedOil: Oil) => setOils(prev => prev.map(o => o.id === updatedOil.id ? updatedOil : o));
  const removeOil = (id: string) => setOils(prev => prev.filter(o => o.id !== id));
  
  const addRecipe = (recipe: Recipe) => setRecipes(prev => [recipe, ...prev]);
  const removeRecipe = (id: string) => setRecipes(prev => prev.filter(r => r.id !== id));
  const updateRecipe = (updatedRecipe: Recipe) => setRecipes(prev => prev.map(r => r.id === updatedRecipe.id ? updatedRecipe : r));

  const renderView = () => {
    switch (currentView) {
      case 'Dashboard':
        return <DashboardView oils={oils} recipes={recipes} />;
      case 'Inventory':
        return <InventoryView oils={oils} addOil={addOil} updateOil={updateOil} removeOil={removeOil} />;
      case 'Creator':
        return <CreatorView oils={oils} addRecipe={addRecipe} userProfile={userProfile} />;
      case 'Recipes':
        return <RecipesView recipes={recipes} oils={oils} removeRecipe={removeRecipe} updateRecipe={updateRecipe} />;
      case 'Analysis':
        return <AnalysisView recipes={recipes} oils={oils} />;
      case 'Settings':
        return <SettingsView profile={userProfile} setProfile={setUserProfile} onReset={() => {
          if(confirm("Alle Daten löschen und auf Werkseinstellungen zurücksetzen?")) {
            localStorage.clear();
            window.location.reload();
          }
        }} />;
      default:
        return <DashboardView oils={oils} recipes={recipes} />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen overflow-hidden bg-[#fcfaf7]">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      <main className="flex-1 overflow-y-auto pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pb-0 px-4 md:px-8 pt-[env(safe-area-inset-top)]">
        <div className="max-w-7xl mx-auto py-6 md:py-8">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
