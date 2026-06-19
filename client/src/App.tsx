import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { ForecastSection } from './components/ForecastSection';
import { MapView } from './components/MapView';
import { YoutubeSection } from './components/YoutubeSection';
import { HistoryTable } from './components/HistoryTable';
import { ExportButtons } from './components/ExportButtons';
import { ErrorBanner } from './components/ErrorBanner';
import { AboutSection } from './components/AboutSection';
import { AnalyticsDashboard } from './pages/AnalyticsDashboard';
import { fetchLiveWeather, fetchLiveWeatherByCoords, fetchHistory, createRecord, updateRecord, deleteRecord } from './services/api';
import type { LiveWeather, WeatherRecord } from './types/weather';
import { FaCloudSun, FaSave, FaSpinner, FaChartLine } from 'react-icons/fa';

const WeatherHome: React.FC = () => {
  const [currentWeather, setCurrentWeather] = useState<LiveWeather | null>(null);
  const [history, setHistory] = useState<WeatherRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoadingSearch, setIsLoadingSearch] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await fetchHistory();
      setHistory(data || []);
    } catch (err: any) {
      setError("Failed to load history: " + err.message);
    }
  };

  const handleSearch = async (location: string) => {
    setIsLoadingSearch(true);
    setError(null);
    try {
      const data = await fetchLiveWeather(location);
      setCurrentWeather(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoadingSearch(false);
    }
  };

  const handleLocationSearch = async (lat: number, lon: number) => {
    setIsLoadingSearch(true);
    setError(null);
    try {
      const data = await fetchLiveWeatherByCoords(lat, lon);
      setCurrentWeather(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoadingSearch(false);
    }
  };

  const handleSaveToDB = async () => {
    if (!currentWeather) return;
    setIsSaving(true);
    try {
      // Create a 5-day range covering the forecast
      const dateFrom = new Date().toISOString();
      const dateTo = new Date();
      dateTo.setDate(dateTo.getDate() + 5);
      
      await createRecord({
        location: currentWeather.current.name,
        dateFrom: dateFrom,
        dateTo: dateTo.toISOString(),
      });
      await loadHistory();
      // Temporarily set a success message via error banner (or ideally a success toast)
      setError("Record saved successfully to the database!");
      setTimeout(() => setError(null), 3000);
    } catch (err: any) {
      setError("Failed to save record: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteRecord = async (id: number) => {
    try {
      await deleteRecord(id);
      await loadHistory();
    } catch (err: any) {
      setError("Failed to delete record: " + err.message);
    }
  };

  const handleUpdateRecord = async (id: number, data: any) => {
    try {
      await updateRecord(id, data);
      await loadHistory();
    } catch (err: any) {
      setError("Failed to update record: " + err.message);
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans text-slate-100 bg-slate-900">
      {/* Background styling elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
      </div>

      <ErrorBanner message={error} onDismiss={() => setError(null)} />

      <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-8 relative z-10 flex flex-col">
        <header className="text-center mb-10 relative">
          <div className="absolute right-0 top-0">
            <Link to="/analytics" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-full font-semibold transition-colors shadow-lg">
              <FaChartLine />
              Weather Analytics
            </Link>
          </div>
          <div className="flex items-center justify-center gap-3 mb-2">
            <FaCloudSun className="text-5xl text-blue-400 drop-shadow-md" />
            <h1 className="text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Weather Explorer
            </h1>
          </div>
          <p className="text-slate-400 text-lg">Live API data, mapping, and insights</p>
        </header>

        <SearchBar 
          onSearch={handleSearch} 
          onLocationSearch={handleLocationSearch}
          isLoading={isLoadingSearch} 
        />

        {currentWeather && (
          <div className="flex flex-col gap-6 animate-fade-in-up mt-4">
            <div className="flex flex-col md:flex-row gap-6 w-full">
              <WeatherCard weather={currentWeather} />
              <ForecastSection forecast={currentWeather.forecast} />
            </div>

            <div className="flex justify-end mt-2">
              <button
                onClick={handleSaveToDB}
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold rounded-lg shadow-lg disabled:opacity-50 transition-all hover:scale-105 active:scale-95"
              >
                {isSaving ? <FaSpinner className="animate-spin" /> : <FaSave />}
                Save to DB
              </button>
            </div>

            <MapView 
              lat={currentWeather.current.coord.lat} 
              lon={currentWeather.current.coord.lon} 
              locationName={currentWeather.current.name} 
            />

            <YoutubeSection location={currentWeather.current.name} />
          </div>
        )}

        <div className="mt-12">
          <HistoryTable 
            records={history} 
            onDelete={handleDeleteRecord} 
            onUpdate={handleUpdateRecord} 
          />
        </div>

        <div className="mt-4">
          <ExportButtons disabled={history.length === 0} />
        </div>
      </main>

      <AboutSection />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WeatherHome />} />
        <Route path="/analytics" element={<AnalyticsDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
