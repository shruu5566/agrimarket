// frontend/src/pages/Predictions.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { User, Home, ShoppingBag, TrendingUp, Sun, Sparkles, Landmark, Calculator } from 'lucide-react';

export default function Predictions() {
  const navigate = useNavigate();
  // Mock Data for the AI dropdowns and simulated Weather API
  const soilTypes = ["Loamy", "Sandy", "Clay", "Black", "Red", "Alluvial"];
  const seasons = ["Kharif", "Rabi", "Zaid", "Summer", "Winter", "Monsoon"];
  
  const locationWeatherMap = {
    "Maharashtra": { temp: 25, rainfall: 1000 },
    "Punjab": { temp: 28, rainfall: 600 },
    "Gujarat": { temp: 30, rainfall: 800 },
    "Karnataka": { temp: 24, rainfall: 1200 },
    "Kerala": { temp: 29, rainfall: 2500 },
    "Tamil Nadu": { temp: 32, rainfall: 950 },
    "Uttar Pradesh": { temp: 27, rainfall: 750 },
    "West Bengal": { temp: 26, rainfall: 1500 },
    "Rajasthan": { temp: 35, rainfall: 300 },
    "Madhya Pradesh": { temp: 28, rainfall: 1100 }
  };

  // State to hold the farmer's raw data
  const [formData, setFormData] = useState({ soil_type: 'Loamy', season: 'Kharif', location: '', temperature: '', rainfall: '' });
  const [fetchingWeather, setFetchingWeather] = useState(false);
  
  // State to hold the Python response
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Simulating an AI / Weather API Fetch based on Region
  const handleLocationChange = (e) => {
    const loc = e.target.value;
    setFormData({ ...formData, location: loc });
    
    if (loc && locationWeatherMap[loc]) {
      setFetchingWeather(true);
      // Simulate API network delay
      setTimeout(() => {
        setFormData(prev => ({ 
          ...prev, 
          temperature: locationWeatherMap[loc].temp,
          rainfall: locationWeatherMap[loc].rainfall
        }));
        setFetchingWeather(false);
      }, 800);
    }
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Sending data straight to our Python AI (Port 8000)!
      const response = await axios.post(`${import.meta.env.VITE_ML_URL || 'http://127.0.0.1:8000'}/recommend`, {
        soil_type: formData.soil_type,
        season: formData.season,
        temperature: Number(formData.temperature),
        rainfall: Number(formData.rainfall)
      });
      setResult(response.data);
    } catch (err) {
      console.error("AI Error", err);
      alert("Error connecting to AI Server");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-green-800 text-white hidden md:flex flex-col shadow-2xl z-10">
        <div className="p-6 text-2xl font-extrabold border-b border-green-700/50 flex items-center gap-3">
          <Sun className="text-yellow-400 w-8 h-8" /> AgriMarket
        </div>
        <nav className="flex-1 p-4 space-y-2 mt-4">
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><Home size={20}/> Overview</button>
          <button onClick={() => navigate('/market')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><ShoppingBag size={20}/> Marketplace</button>
          <button onClick={() => navigate('/mandi')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><Landmark size={20}/> Mandi Prices</button>
          <button className="flex items-center gap-3 w-full p-3 bg-green-700 rounded-xl font-semibold shadow-inner"><TrendingUp size={20}/> AI Predictions</button>
          <button onClick={() => navigate('/fertilizer')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><Calculator size={20}/> Fert. Calculator</button>
        
          <div className="mt-8 pt-6 border-t border-green-700/50">
            <h3 className="text-sm font-bold text-green-400 mb-2 uppercase tracking-wider px-3">Account</h3>
            <button onClick={() => navigate('/profile')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all text-white"><User size={20}/> My Profile</button>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold text-gray-800">AI Crop Recommender 🧠</h1>
          <p className="text-gray-500 mt-2 text-lg">Enter your land data and let Artificial Intelligence calculate your best return-on-investment crop.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <form onSubmit={handlePredict} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col gap-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-gray-600 font-bold mb-1 block">Soil Type</label>
                <select value={formData.soil_type} onChange={e => setFormData({...formData, soil_type: e.target.value})} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-semibold" required>
                  {soilTypes.map(s => <option key={s} value={s}>{s} Soil</option>)}
                </select>
              </div>
              <div>
                <label className="text-gray-600 font-bold mb-1 block">Season</label>
                <select value={formData.season} onChange={e => setFormData({...formData, season: e.target.value})} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-semibold" required>
                  {seasons.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100 relative overflow-hidden">
              <label className="font-bold mb-3 flex items-center justify-between">
                  <span className="text-blue-900">Farm Location & Weather</span>
                  <span className="text-xs text-blue-600 font-bold bg-white px-2 py-1 rounded-md shadow-sm border border-blue-200 flex items-center gap-1"><Sparkles size={12}/> AI Auto-Fills Weather</span>
              </label>

              <select value={formData.location} onChange={handleLocationChange} className="w-full p-3 bg-white border border-blue-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-semibold mb-4 text-blue-900" required>
                <option value="">Select Region...</option>
                {Object.keys(locationWeatherMap).map(l => <option key={l} value={l}>{l}</option>)}
              </select>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative">
                {fetchingWeather && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex items-center justify-center rounded-xl">
                      <span className="text-blue-600 font-bold flex items-center gap-2"><Sparkles size={18} className="animate-spin" /> Fetching Meteorological Data...</span>
                  </div>
                )}
                <div>
                  <label className="text-gray-500 font-semibold mb-1 block text-sm">Avg Temperature (°C)</label>
                  <input type="number" placeholder="e.g. 25" value={formData.temperature} onChange={e => setFormData({...formData, temperature: e.target.value})} className="w-full p-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="text-gray-500 font-semibold mb-1 block text-sm">Annual Rainfall (mm)</label>
                  <input type="number" placeholder="e.g. 100" value={formData.rainfall} onChange={e => setFormData({...formData, rainfall: e.target.value})} className="w-full p-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
              </div>
            </div>

            <button type="submit" disabled={fetchingWeather} className="bg-blue-600 disabled:bg-blue-400 text-white font-bold p-4 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 mt-2 shadow-md">
              <Sparkles size={20} /> {loading ? "Analyzing Data..." : "Ask AI to Recommend"}
            </button>
          </form>

          {/* AI Result Card */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-3xl shadow-sm border border-blue-100 flex flex-col items-center justify-center min-h-[300px] text-center transform transition-all">
            {!result ? (
              <p className="text-blue-400 font-bold text-lg">Awaiting data...</p>
            ) : (
              <div>
                <p className="text-blue-500 font-bold uppercase tracking-wider mb-2">The AI Recommends</p>
                <h2 className="text-6xl font-extrabold text-blue-700 mb-4">{result.recommended_crop}</h2>
                <div className="inline-block bg-white text-blue-600 px-4 py-2 rounded-full font-bold shadow-sm">
                  {result.confidence}% Match Confidence
                </div>
                <p className="text-gray-500 mt-6 max-w-sm mx-auto font-medium">Based on your {formData.temperature}°C weather & {formData.soil_type} soil.</p>
              </div>
            )}
          </div>
        </div>
        
      </div>
    </div>
  );
}
