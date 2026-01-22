
import React, { useState, useEffect } from 'react';
import { TravelEntry, FuelEntry, ViewType } from './types';
import TravelSection from './components/TravelSection';
import FuelSection from './components/FuelSection';
import ReportsSection from './components/ReportsSection';
import { MapPin, Fuel, FileText, Trash2, ClipboardList, ReceiptText } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('travel-entry');
  const [travelLogs, setTravelLogs] = useState<TravelEntry[]>([]);
  const [fuelLogs, setFuelLogs] = useState<FuelEntry[]>([]);

  // Load data on mount
  useEffect(() => {
    const savedTravel = localStorage.getItem('kaberia_travel_logs');
    const savedFuel = localStorage.getItem('kaberia_fuel_logs');
    if (savedTravel) setTravelLogs(JSON.parse(savedTravel));
    if (savedFuel) setFuelLogs(JSON.parse(savedFuel));
  }, []);

  // Save data on change
  useEffect(() => {
    localStorage.setItem('kaberia_travel_logs', JSON.stringify(travelLogs));
  }, [travelLogs]);

  useEffect(() => {
    localStorage.setItem('kaberia_fuel_logs', JSON.stringify(fuelLogs));
  }, [fuelLogs]);

  const clearAllEntries = () => {
    if (confirm("Are you sure you want to clear ALL travel and fuel entries? This cannot be undone.")) {
      setTravelLogs([]);
      setFuelLogs([]);
      localStorage.removeItem('kaberia_travel_logs');
      localStorage.removeItem('kaberia_fuel_logs');
    }
  };

  return (
    <div className="min-h-screen pb-24 transition-colors duration-300 dark:bg-emerald-950 dark:text-emerald-50">
      {/* Header */}
      <header className="bg-emerald-700 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold tracking-tight">KABERIA TRAVEL LOG</h1>
            <p className="text-xs opacity-80">Vehicle: KCT 224Q</p>
          </div>
          <button 
            onClick={clearAllEntries}
            className="p-2 bg-emerald-800 hover:bg-emerald-900 rounded-full transition-all group"
            title="Clear All Data"
          >
            <Trash2 size={20} className="group-hover:scale-110" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
        {view === 'travel-entry' && (
          <TravelSection 
            logs={travelLogs} 
            setLogs={setTravelLogs} 
          />
        )}
        {view === 'fuel-entry' && (
          <FuelSection 
            logs={fuelLogs} 
            setLogs={setFuelLogs} 
          />
        )}
        {(view === 'travel-report' || view === 'fuel-report') && (
          <ReportsSection 
            view={view}
            travelLogs={travelLogs} 
            fuelLogs={fuelLogs} 
          />
        )}
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-emerald-900 border-t border-emerald-100 dark:border-emerald-800 shadow-[0_-4px_10px_rgba(0,0,0,0.15)] py-2 px-2 flex justify-around items-center z-50">
        <button 
          onClick={() => setView('travel-entry')}
          className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === 'travel-entry' ? 'bg-emerald-100 dark:bg-emerald-800 text-emerald-700 dark:text-emerald-200' : 'text-emerald-400'}`}
        >
          <MapPin size={22} />
          <span className="text-[10px] mt-1 font-bold">Log Travel</span>
        </button>
        <button 
          onClick={() => setView('fuel-entry')}
          className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === 'fuel-entry' ? 'bg-emerald-100 dark:bg-emerald-800 text-emerald-700 dark:text-emerald-200' : 'text-emerald-400'}`}
        >
          <Fuel size={22} />
          <span className="text-[10px] mt-1 font-bold">Log Fuel</span>
        </button>
        <button 
          onClick={() => setView('travel-report')}
          className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === 'travel-report' ? 'bg-emerald-100 dark:bg-emerald-800 text-emerald-700 dark:text-emerald-200' : 'text-emerald-400'}`}
        >
          <ClipboardList size={22} />
          <span className="text-[10px] mt-1 font-bold">Travel Report</span>
        </button>
        <button 
          onClick={() => setView('fuel-report')}
          className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === 'fuel-report' ? 'bg-emerald-100 dark:bg-emerald-800 text-emerald-700 dark:text-emerald-200' : 'text-emerald-400'}`}
        >
          <ReceiptText size={22} />
          <span className="text-[10px] mt-1 font-bold">Fuel Report</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
