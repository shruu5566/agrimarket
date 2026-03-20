// frontend/src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { User, LogOut, Home, ShoppingBag, TrendingUp, Sun, Sparkles, MapPin, DollarSign, CloudRain, Thermometer, Droplets, Leaf, ShieldAlert, CheckCircle2, Factory, Globe2, Wallet, Users, BarChart3, TrendingDown, ArrowRight, Landmark, Calculator, Sprout } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Farmer";

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate('/');
    }
  }, []);

  const [selectedCrop, setSelectedCrop] = useState("Wheat");
  const [predictedPrice, setPredictedPrice] = useState("₹3,450");
  const [trend, setTrend] = useState("AI Trend: Expected to rise by next season");

  // Dummy history data for the graph (can be mapped to your backend later)
  const historicalDataMap = {
    "Wheat": [2500, 2600, 2550, 2700, 2800, 3100],
    "Rice": [3200, 3150, 3300, 3400, 3350, 3500],
    "Sugarcane": [300, 310, 305, 315, 320, 330],
    "Cotton": [6000, 6100, 5900, 6300, 6400, 6500]
  };

  const runAIPrediction = async () => {
    setPredictedPrice("Thinking... 🤔");
    try {
      const response = await axios.post(`${import.meta.env.VITE_ML_URL || 'http://127.0.0.1:8000'}/predict`, {
        crop: selectedCrop,
        state: "Punjab",
        season: "Rabi"
      });
      setPredictedPrice("₹" + response.data.predicted_price_per_quintal);
      setTrend("AI Trend: " + response.data.trend);
    } catch (err) {
      console.error("AI Error", err);
      setPredictedPrice("Error connecting to AI");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    navigate('/');
  };

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: `${selectedCrop} Price (₹/Quintal)`,
      data: historicalDataMap[selectedCrop] || historicalDataMap["Wheat"],
      borderColor: '#16a34a',
      backgroundColor: '#dcfce7',
      tension: 0.4,
    }],
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-green-800 text-white hidden md:flex flex-col shadow-2xl z-10">
        <div className="p-6 text-2xl font-extrabold border-b border-green-700/50 flex items-center gap-3">
          <Sun className="text-yellow-400 w-8 h-8" /> AgriMarket
        </div>
        <nav className="flex-1 p-4 space-y-2 mt-4">
          <button className="flex items-center gap-3 w-full p-3 bg-green-700 rounded-xl font-semibold shadow-inner"><Home size={20} /> Overview</button>
          <button onClick={() => navigate('/market')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><ShoppingBag size={20} /> Marketplace</button>
          <button onClick={() => navigate('/mandi')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><Landmark size={20} /> Mandi Prices</button>
          <button onClick={() => navigate('/predictions')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><TrendingUp size={20} /> AI Predictions</button>
          <button onClick={() => navigate('/fertilizer')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><Calculator size={20}/> Fert. Calculator</button>
          
          <div className="mt-8 pt-6 border-t border-green-700/50">
            <h3 className="text-sm font-bold text-green-400 mb-2 uppercase tracking-wider px-3">Account</h3>
            <button onClick={() => navigate('/profile')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all text-white"><User size={20}/> My Profile</button>
          </div>
        </nav>
        <div className="p-4 border-t border-green-700/50">
          <button onClick={handleLogout} className="flex items-center gap-3 w-full p-3 hover:bg-red-500 rounded-xl transition-all font-semibold hover:text-white">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="flex-1 p-8 overflow-y-auto w-full">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-800">Welcome back, {userName}! 👋</h1>
            <p className="text-gray-500 mt-2 text-lg">Here is your farm's intelligence report today.</p>
          </div>

          {/* NEW CROP SELECTOR */}
          <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-200 flex items-center">
            <label htmlFor="crop-select" className="text-sm font-bold text-gray-500 mr-2 ml-2">Analyze Crop:</label>
            <select
              id="crop-select"
              value={selectedCrop}
              onChange={(e) => {
                setSelectedCrop(e.target.value);
                setPredictedPrice("₹ --,---");
                setTrend("Select predict below to analyze.");
              }}
              className="bg-gray-50 border-none outline-none font-bold text-green-700 p-2 rounded-lg cursor-pointer"
            >
              <option value="Wheat">🌾 Wheat</option>
              <option value="Rice">🍚 Rice</option>
              <option value="Sugarcane">🎋 Sugarcane</option>
              <option value="Cotton">🧶 Cotton</option>
            </select>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex gap-3 items-center mb-2">
              <div className="bg-green-100 p-2 rounded-lg"><Sprout className="text-green-600 w-5 h-5" /></div>
              <h3 className="text-gray-500 font-bold">AI Crop Recommendation</h3>
            </div>
            <p className="text-4xl font-extrabold text-green-600 mt-2">{selectedCrop}</p>
            <p className="inline-block px-3 py-1 bg-green-50 text-green-600 font-bold text-sm rounded-full mt-3">94% Match for your soil</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex gap-3 items-center mb-2">
              <div className="bg-blue-100 p-2 rounded-lg"><TrendingUp className="text-blue-600 w-5 h-5" /></div>
              <h3 className="text-gray-500 font-bold">Current Market Price</h3>
            </div>
            <p className="text-4xl font-extrabold text-gray-800 mt-2">₹{historicalDataMap[selectedCrop]?.[5] || 3100} <span className="text-lg font-medium text-gray-400">/ Qtl</span></p>
            <p className="inline-block px-3 py-1 bg-green-50 text-green-600 font-bold text-sm rounded-full mt-3">Live Mandi Data</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all flex flex-col justify-between group">
            <div>
              <h3 className="text-gray-500 font-bold mb-1 group-hover:text-blue-600 transition-colors">AI Price Prediction</h3>
              <p className="text-4xl font-extrabold text-blue-600 mt-2">{predictedPrice}</p>
              <p className="text-gray-400 mt-3 text-sm font-medium">{trend}</p>
            </div>
            <button onClick={runAIPrediction} className="mt-4 w-full bg-blue-50 text-blue-600 font-bold p-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm">
              Ask AI to Predict Price
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-extrabold text-gray-800 mb-6">Price History & Target Trend for {selectedCrop}</h2>
          <div className="h-80 w-full">
            <Line data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
}
