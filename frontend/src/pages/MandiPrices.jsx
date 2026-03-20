// frontend/src/pages/MandiPrices.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { User, Home, ShoppingBag, TrendingUp, Sun, Sparkles, MapPin, DollarSign, CloudRain, Thermometer, Droplets, Leaf, ShieldAlert, CheckCircle2, ArrowLeft, ArrowUp, ArrowDown, ArrowRightLeft, Landmark, Calculator } from 'lucide-react';

// Mock Catalog of Crops
const cropCatalog = [
  { id: 'tomato', name: 'Tomato', icon: '🍅' },
  { id: 'red_chilli', name: 'Red Chilli', icon: '🌶️' },
  { id: 'green_chilli', name: 'Green Chilli', icon: '🫑' },
  { id: 'onion', name: 'Onion', icon: '🧅' },
  { id: 'okra', name: 'Okra', icon: '🥒' },
  { id: 'brinjal', name: 'Brinjal', icon: '🍆' },
  { id: 'cabbage', name: 'Cabbage', icon: '🥬' },
  { id: 'apple', name: 'Apple', icon: '🍎' },
  { id: 'carrot', name: 'Carrot', icon: '🥕' },
  { id: 'banana', name: 'Banana', icon: '🍌' },
  { id: 'potato', name: 'Potato', icon: '🥔' },
];

// Fallback Mock data in case the API backend is not set up yet
const fallbackDatabase = {
  apple: [
    { mandi: 'Anaiyur(Uzhavar Sandhai) APMC', location: 'Madurai, Tamil Nadu', variant: 'American', modal: 20500, min: 18000, max: 23000 },
    { mandi: 'Singanallur(Uzhavar Sandhai) APMC', location: 'Coimbatore, Tamil Nadu', variant: 'American', modal: 22000, min: 20000, max: 24000 }
  ],
  cabbage: [
    { mandi: 'Coonoor(Uzhavar Sandhai) APMC', location: 'Nilgiris, Tamil Nadu', variant: 'Cabbage', modal: 1650, min: 1500, max: 1800 },
    { mandi: 'Harur(Uzhavar Sandhai) APMC', location: 'Dharmapuri, Tamil Nadu', variant: 'Cabbage', modal: 2500, min: 2400, max: 2600 }
  ],
  tomato: [
    { mandi: 'Alangudi(Uzhavar Sandhai) APMC', location: 'Pudukkottai, Tamil Nadu', variant: 'Other', modal: 1750, min: 1500, max: 2000 }
  ]
};

export default function MandiPrices() {
  const navigate = useNavigate();
  // State to track what the user is currently looking at
  const [selectedCrops, setSelectedCrops] = useState([]); // Crops the user added to their watchlist
  const [view, setView] = useState('add_crop'); // Directly show the Add Crop catalog page


  // Real-time API dataset
  const [liveMandiData, setLiveMandiData] = useState(fallbackDatabase);

  // Fetch prices in real time when crop list is updated
  useEffect(() => {
    const fetchLivePrices = async () => {
      if (selectedCrops.length === 0) return;

      try {
        // Change this URL whenever you set up a route scraping Real-Time Indian Mandi Data 
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/mandi-prices`, {
          params: { crops: selectedCrops.join(',') }
        });

        // If data succeeds, override the fallback
        if (response.data && Object.keys(response.data).length > 0) {
          setLiveMandiData(response.data);
        }
      } catch (err) {
        console.error("Backend API not found or failed. Returning fallback data.", err);
        // Will continue rendering what exists in the fallbackDatabase
      }
    };

    fetchLivePrices();
  }, [selectedCrops]);

  // Toggle crop selection in the catalog
  const toggleCrop = (cropId) => {
    if (selectedCrops.includes(cropId)) {
      setSelectedCrops(selectedCrops.filter(id => id !== cropId));
    } else {
      setSelectedCrops([...selectedCrops, cropId]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-green-800 text-white hidden md:flex flex-col shadow-2xl z-10">
        <div className="p-6 text-2xl font-extrabold border-b border-green-700/50 flex items-center gap-3">
          <Sun className="text-yellow-400 w-8 h-8" /> AgriMarket
        </div>
        <nav className="flex-1 p-4 space-y-2 mt-4">
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><Home size={20} /> Overview</button>
          <button onClick={() => navigate('/market')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><ShoppingBag size={20} /> Marketplace</button>
          {/* THE NEW MANDI PRICES TAB IS ACTIVE HERE */}
          <button className="flex items-center gap-3 w-full p-3 bg-green-700 rounded-xl font-semibold shadow-inner"><Landmark size={20} /> Mandi Prices</button>
          <button onClick={() => navigate('/predictions')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><TrendingUp size={20} /> AI Predictions</button>
          <button onClick={() => navigate('/fertilizer')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><Calculator size={20}/> Fert. Calculator</button>
        
          <div className="mt-8 pt-6 border-t border-green-700/50">
            <h3 className="text-sm font-bold text-green-400 mb-2 uppercase tracking-wider px-3">Account</h3>
            <button onClick={() => navigate('/profile')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all text-white"><User size={20}/> My Profile</button>
          </div>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto relative bg-gray-100">

        {/* VIEW 1: The Main Mandi Dashboard */}
        {view === 'dashboard' && (
          <div className="h-full flex flex-col">
            <header className="bg-white p-6 shadow-sm flex items-center gap-4 sticky top-0 z-10">
              <ArrowLeft className="text-gray-800 cursor-pointer hover:bg-gray-100 rounded-full p-1" size={32} onClick={() => navigate(-1)} />
              <h1 className="text-2xl font-bold text-gray-900">Mandi Price</h1>
            </header>

            <div className="p-4 flex-1 pb-24">
                {/* If crops are selected, show the Mandi Price List */}
                <div className="space-y-6 max-w-3xl mx-auto">
                  {selectedCrops.map(cropId => {
                    const cropInfo = cropCatalog.find(c => c.id === cropId);
                    const marketData = liveMandiData[cropId] || []; // Pulls from Live state instead of Mock hardcode

                    return (
                      <div key={cropId} className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
                        <div className="flex items-center justify-between p-4 bg-white border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">{cropInfo?.icon}</span>
                            <h3 className="text-xl font-bold text-gray-800">{cropInfo?.name}</h3>
                          </div>
                          <span className="text-orange-500 font-semibold cursor-pointer">More Details &gt;</span>
                        </div>

                        {/* List of Mandis for this crop */}
                        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                          {marketData.length > 0 ? marketData.map((data, idx) => (
                            <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                              <h4 className="text-lg font-bold text-gray-900">₹{data.modal}.0/Q</h4>
                              <p className="text-green-700 font-medium text-sm mt-1 truncate">{data.mandi}</p>
                              <p className="text-gray-400 text-sm">{data.variant}</p>

                              {/* Price Indicators */}
                              <div className="flex items-center gap-4 mt-3 text-sm font-semibold text-gray-600">
                                <span className="flex items-center"><ArrowDown size={14} className="text-red-500" /> ₹{data.min}.0/Q</span>
                                <span className="flex items-center"><ArrowUp size={14} className="text-green-500" /> ₹{data.max}.0/Q</span>
                                <span className="flex items-center"><ArrowRightLeft size={14} className="text-orange-400" /> ₹{data.modal}.0/Q</span>
                              </div>
                            </div>
                          )) : (
                            <p className="text-gray-500 italic p-4">No Live Mandi data for this crop currently.</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
            </div>

            {/* Bottom Orange Button */}
            <div className="bg-white p-4 border-t border-gray-200 fixed bottom-0 left-0 md:left-64 right-0">
              <button
                onClick={() => setView('add_crop')}
                className="w-full max-w-3xl mx-auto block bg-[#f39c12] hover:bg-[#e67e22] text-black font-extrabold text-lg py-4 rounded-xl shadow-md transition-colors"
              >
                Add Crop to See Price
              </button>
            </div>
          </div>
        )}

        {/* VIEW 2: The Crop Catalog Selector */}
        {view === 'add_crop' && (
          <div className="h-full flex flex-col bg-white">
            <header className="p-6 shadow-sm flex items-center gap-4">
              <ArrowLeft className="text-gray-800 cursor-pointer" size={28} onClick={() => {
                if (selectedCrops.length === 0) navigate('/dashboard');
                else setView('dashboard');
              }} />
              <h1 className="text-2xl font-bold text-gray-900">Change Selected...</h1>
            </header>

            <div className="p-6 flex-1 overflow-y-auto pb-24 max-w-3xl mx-auto w-full">
              <h2 className="text-xl font-extrabold text-gray-900 mb-6 flex justify-between items-center">
                Horticulture Crops
              </h2>

              {/* Grid of Crops */}
              <div className="grid grid-cols-3 md:grid-cols-4 gap-6">
                {cropCatalog.map(crop => {
                  const isSelected = selectedCrops.includes(crop.id);
                  return (
                    <div
                      key={crop.id}
                      onClick={() => toggleCrop(crop.id)}
                      className={`flex flex-col items-center justify-center cursor-pointer transition-all ${isSelected ? 'scale-105' : 'hover:scale-105'}`}
                    >
                      <div className={`w-24 h-24 rounded-2xl flex items-center justify-center text-5xl relative ${isSelected ? 'bg-green-200 border-2 border-green-500 shadow-md' : 'bg-gray-100'}`}>
                        {crop.icon}
                        {isSelected && <CheckCircle2 className="absolute -top-2 -right-2 text-green-600 bg-white rounded-full" size={24} />}
                      </div>
                      <p className="mt-2 text-center font-medium text-gray-800">{crop.name}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Done Button */}
            <div className="bg-white p-4 border-t border-gray-200 fixed bottom-0 left-0 md:left-64 right-0 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.1)]">
              <button
                onClick={() => {
                  if (selectedCrops.length === 0) {
                    alert('Please select at least one crop before continuing to Mandi Prices.');
                    return;
                  }
                  setView('dashboard');
                }}
                className="w-full max-w-3xl mx-auto block bg-[#f39c12] hover:bg-[#e67e22] text-black font-extrabold text-lg py-4 rounded-xl shadow-md transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
