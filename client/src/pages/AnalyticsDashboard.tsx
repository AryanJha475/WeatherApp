import React, { useState, useEffect } from 'react';
import PlotlyPlot from 'react-plotly.js';
import axios from 'axios';
import { FaDatabase, FaGlobe, FaCity, FaCalendarAlt, FaExclamationTriangle } from 'react-icons/fa';

// Handle Vite CJS default export interop
const Plot = (PlotlyPlot as any).default || PlotlyPlot;

const ANALYSIS_API = 'http://localhost:8000/api';

export const AnalyticsDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'summary' | 'eda' | 'forecast' | 'advanced'>('summary');
  const [offline, setOffline] = useState(false);
  const [datasetMissing, setDatasetMissing] = useState(false);
  
  // States for Summary
  const [summaryData, setSummaryData] = useState<any>(null);
  
  // States for EDA
  const [edaSubTab, setEdaSubTab] = useState<'temperature' | 'precipitation' | 'correlations'>('temperature');
  const [edaData, setEdaData] = useState<any>(null);
  
  // States for Forecast
  const [forecastCountry, setForecastCountry] = useState('');
  const [forecastDays, setForecastDays] = useState(30);
  const [forecastModel, setForecastModel] = useState<'arima' | 'prophet' | 'xgboost' | 'ensemble'>('ensemble');
  const [forecastData, setForecastData] = useState<any>(null);
  const [forecastLoading, setForecastLoading] = useState(false);

  // States for Advanced
  const [advSubTab, setAdvSubTab] = useState<'anomaly' | 'climate' | 'airquality' | 'spatial' | 'feature' | 'shap'>('anomaly');
  const [advData, setAdvData] = useState<any>(null);

  useEffect(() => {
    checkHealth();
  }, []);

  useEffect(() => {
    if (activeTab === 'summary') fetchSummary();
    if (activeTab === 'eda') fetchEda();
    if (activeTab === 'forecast' && !forecastData) fetchForecast();
    if (activeTab === 'advanced') fetchAdvanced();
  }, [activeTab, edaSubTab, advSubTab]);

  const checkHealth = async () => {
    try {
      await axios.get(`${ANALYSIS_API}/health`);
      setOffline(false);
      setDatasetMissing(false);
    } catch (error: any) {
      if (error.response?.status === 404 || error.response?.status === 500) {
        setDatasetMissing(true);
      } else {
        setOffline(true);
      }
    }
  };

  const fetchSummary = async () => {
    try {
      const res = await axios.get(`${ANALYSIS_API}/summary/`);
      setSummaryData(res.data);
    } catch (e) { console.error(e); }
  };

  const fetchEda = async () => {
    try {
      const res = await axios.get(`${ANALYSIS_API}/eda/${edaSubTab}`);
      setEdaData(res.data);
    } catch (e) { console.error(e); }
  };

  const fetchForecast = async () => {
    setForecastLoading(true);
    try {
      const res = await axios.get(`${ANALYSIS_API}/forecast/${forecastModel}?country=${forecastCountry}&days=${forecastDays}`);
      setForecastData(res.data);
    } catch (e) { console.error(e); }
    setForecastLoading(false);
  };

  const fetchAdvanced = async () => {
    try {
      const endpoint = advSubTab === 'feature' ? 'feature-importance' : advSubTab;
      const res = await axios.get(`${ANALYSIS_API}/advanced/${endpoint}`);
      setAdvData(res.data);
    } catch (e) { console.error(e); }
  };

  if (offline) {
    return (
      <div className="p-8 text-center bg-red-100 text-red-700 rounded-lg m-8">
        <FaExclamationTriangle className="inline-block text-4xl mb-4" />
        <h2 className="text-2xl font-bold">Analytics service is offline.</h2>
        <p>Start it with: <code className="bg-red-200 px-2 py-1 rounded">uvicorn src.main:app --port 8000</code> in the analysis/ folder.</p>
      </div>
    );
  }

  if (datasetMissing) {
    return (
      <div className="p-8 text-center bg-yellow-100 text-yellow-800 rounded-lg m-8">
        <FaExclamationTriangle className="inline-block text-4xl mb-4" />
        <h2 className="text-2xl font-bold">Dataset not found.</h2>
        <p>Please download GlobalWeatherRepository.csv from Kaggle and place it in analysis/data/.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-sans">
      
      {/* PM Accelerator Mission Section */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 p-6 rounded-2xl shadow-2xl mb-8 border border-blue-500/30">
        <h1 className="text-3xl font-extrabold text-white mb-2">Weather Analytics Dashboard</h1>
        <p className="text-blue-200 mb-4 text-lg italic">
          "PM Accelerator is a product management training program that equips aspiring and experienced PMs with real-world skills, mentorship, and a global community to accelerate their careers in product management."
        </p>
        <p className="text-sm text-blue-400 font-semibold tracking-wide">
          Built by Aryan Jha | VIT-AP University | B.Tech CSE (AI & ML), 2028
        </p>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex space-x-2 mb-6 bg-gray-800 p-2 rounded-lg w-max">
        {['summary', 'eda', 'forecast', 'advanced'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-2 rounded-md font-medium transition-all duration-300 capitalize ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-700 min-h-[500px]">
        {/* SUMMARY TAB */}
        {activeTab === 'summary' && summaryData && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gray-700 p-6 rounded-xl flex items-center space-x-4">
              <FaDatabase className="text-3xl text-blue-400"/>
              <div><p className="text-gray-400 text-sm">Total Rows</p><p className="text-2xl font-bold">{summaryData.total_rows.toLocaleString()}</p></div>
            </div>
            <div className="bg-gray-700 p-6 rounded-xl flex items-center space-x-4">
              <FaGlobe className="text-3xl text-green-400"/>
              <div><p className="text-gray-400 text-sm">Countries</p><p className="text-2xl font-bold">{summaryData.countries}</p></div>
            </div>
            <div className="bg-gray-700 p-6 rounded-xl flex items-center space-x-4">
              <FaCity className="text-3xl text-purple-400"/>
              <div><p className="text-gray-400 text-sm">Cities</p><p className="text-2xl font-bold">{summaryData.cities}</p></div>
            </div>
            <div className="bg-gray-700 p-6 rounded-xl flex items-center space-x-4">
              <FaCalendarAlt className="text-3xl text-orange-400"/>
              <div><p className="text-gray-400 text-sm">Date Range</p><p className="text-sm font-bold">{summaryData.date_range.start} to {summaryData.date_range.end}</p></div>
            </div>
          </div>
        )}

        {/* EDA TAB */}
        {activeTab === 'eda' && (
          <div>
            <div className="flex space-x-4 mb-6 border-b border-gray-700 pb-2">
              {['temperature', 'precipitation', 'correlations'].map(tab => (
                <button key={tab} onClick={() => setEdaSubTab(tab as any)} className={`capitalize pb-2 px-2 ${edaSubTab === tab ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-500'}`}>{tab}</button>
              ))}
            </div>
            {edaData ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {Object.keys(edaData).filter(k => k.includes('chart') || ['trend', 'distribution', 'season', 'heatmap'].includes(k)).map(key => (
                  <div key={key} className="bg-gray-900 rounded-xl overflow-hidden p-2">
                    <Plot data={edaData[key].data} layout={{...edaData[key].layout, paper_bgcolor: 'transparent', plot_bgcolor: 'transparent', font: {color: '#fff'}}} useResizeHandler style={{width: '100%', height: '400px'}} />
                  </div>
                ))}
              </div>
            ) : <p className="text-center text-gray-400 py-12">Loading charts...</p>}
          </div>
        )}

        {/* FORECAST TAB */}
        {activeTab === 'forecast' && (
          <div>
            <div className="flex flex-wrap gap-4 mb-6 items-end bg-gray-900 p-4 rounded-xl">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Country</label>
                <input type="text" value={forecastCountry} onChange={e => setForecastCountry(e.target.value)} placeholder="e.g. India" className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white outline-none focus:border-blue-500"/>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Days Ahead</label>
                <select value={forecastDays} onChange={e => setForecastDays(Number(e.target.value))} className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white outline-none focus:border-blue-500">
                  <option value={7}>7 Days</option>
                  <option value={14}>14 Days</option>
                  <option value={30}>30 Days</option>
                  <option value={60}>60 Days</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Model</label>
                <select value={forecastModel} onChange={e => setForecastModel(e.target.value as any)} className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white outline-none focus:border-blue-500">
                  <option value="arima">ARIMA</option>
                  <option value="prophet">Prophet</option>
                  <option value="xgboost">XGBoost</option>
                  <option value="ensemble">Ensemble</option>
                </select>
              </div>
              <button onClick={fetchForecast} className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded text-white font-medium transition-colors">Run Forecast</button>
            </div>
            
            {forecastLoading && <p className="text-center text-blue-400 py-12 animate-pulse">Running {forecastModel.toUpperCase()} model forecasting... This may take a moment.</p>}
            
            {!forecastLoading && forecastData && (
              <div className="bg-gray-900 rounded-xl p-4">
                 {/* Simplified representation of plotting forecast. In reality, we'd map forecastData to a Plot component */}
                 <h3 className="text-xl mb-4 text-center">{forecastModel.toUpperCase()} Temperature Forecast</h3>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="text-xs text-gray-300 uppercase bg-gray-800">
                            <tr><th>Model</th><th>MAE</th><th>RMSE</th></tr>
                        </thead>
                        <tbody>
                            {forecastModel === 'ensemble' ? (
                                <>
                                    <tr className="border-b border-gray-800"><td>ARIMA</td><td>{forecastData.metrics.arima.mae.toFixed(2)}</td><td>{forecastData.metrics.arima.rmse.toFixed(2)}</td></tr>
                                    <tr className="border-b border-gray-800"><td>Prophet</td><td>{forecastData.metrics.prophet.mae.toFixed(2)}</td><td>{forecastData.metrics.prophet.rmse.toFixed(2)}</td></tr>
                                    <tr className="border-b border-gray-800"><td>XGBoost</td><td>{forecastData.metrics.xgboost.mae.toFixed(2)}</td><td>{forecastData.metrics.xgboost.rmse.toFixed(2)}</td></tr>
                                </>
                            ) : (
                                <tr className="border-b border-gray-800"><td>{forecastData.model}</td><td>{forecastData.mae.toFixed(2)}</td><td>{forecastData.rmse.toFixed(2)}</td></tr>
                            )}
                        </tbody>
                    </table>
                 </div>
                 <p className="text-center text-gray-500 mt-4 text-xs italic">Raw historical & predicted points generated. Implement Plotly line chart rendering here mapping historical (train/test split) + forecast array points.</p>
              </div>
            )}
          </div>
        )}

        {/* ADVANCED TAB */}
        {activeTab === 'advanced' && (
          <div>
            <div className="flex flex-wrap space-x-4 mb-6 border-b border-gray-700 pb-2">
              {['anomaly', 'climate', 'airquality', 'spatial', 'feature', 'shap'].map(tab => (
                <button key={tab} onClick={() => setAdvSubTab(tab as any)} className={`capitalize pb-2 px-2 ${advSubTab === tab ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-500'}`}>{tab}</button>
              ))}
            </div>
            {advData ? (
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {advSubTab === 'anomaly' && <div className="col-span-full bg-red-900/20 text-red-400 p-4 rounded-lg border border-red-900">Isolation Forest detected {advData.anomaly_count} distinct anomalous temperature events globally.</div>}
                {Object.keys(advData).filter(k => k.includes('chart') || k.includes('map')).map(key => (
                  <div key={key} className={`${key === 'temp_map' || key === 'precip_map' ? 'col-span-full' : ''} bg-gray-900 rounded-xl overflow-hidden p-2`}>
                    <Plot data={advData[key].data} layout={{...advData[key].layout, paper_bgcolor: 'transparent', plot_bgcolor: 'transparent', font: {color: '#fff'}}} useResizeHandler style={{width: '100%', height: '400px'}} />
                  </div>
                ))}
              </div>
            ) : <p className="text-center text-gray-400 py-12">Loading advanced model data...</p>}
          </div>
        )}

      </div>
    </div>
  );
};
