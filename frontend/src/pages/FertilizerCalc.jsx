// frontend/src/pages/FertilizerCalc.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Home, ShoppingBag, TrendingUp, Sun, Landmark, ArrowLeft, Calculator, Upload, Minus, Plus } from 'lucide-react';

const cropList = [
  { id: 'tomato', name: 'Tomato', icon: '🍅', n: 60, p: 30, k: 30 },
  { id: 'green_chilli', name: 'Green Chilli', icon: '🌶️', n: 50, p: 25, k: 25 },
  { id: 'onion', name: 'Onion', icon: '🧅', n: 55, p: 35, k: 45 },
  { id: 'potato', name: 'Potato', icon: '🥔', n: 40, p: 20, k: 40 },
  { id: 'wheat', name: 'Wheat', icon: '🌾', n: 48, p: 24, k: 16 },
  { id: 'rice', name: 'Rice', icon: '🍚', n: 40, p: 20, k: 20 },
  { id: 'cotton', name: 'Cotton', icon: '☁️', n: 60, p: 30, k: 30 },
  { id: 'sugarcane', name: 'Sugarcane', icon: '🎋', n: 100, p: 40, k: 40 },
  { id: 'banana', name: 'Banana', icon: '🍌', n: 80, p: 40, k: 80 },
  { id: 'apple', name: 'Apple', icon: '🍎', n: 30, p: 15, k: 30 },
  { id: 'cabbage', name: 'Cabbage', icon: '🥬', n: 60, p: 25, k: 25 },
  { id: 'carrot', name: 'Carrot', icon: '🥕', n: 30, p: 20, k: 40 },
  { id: 'brinjal', name: 'Brinjal', icon: '🍆', n: 40, p: 20, k: 20 },
  { id: 'okra', name: 'Okra', icon: '🥒', n: 40, p: 20, k: 20 },
  { id: 'mango', name: 'Mango', icon: '🥭', n: 50, p: 30, k: 50 }
];

const factorToAcre = (val, unit) => {
  if (unit === 'Hectare') return val * 2.47105;
  if (unit === 'Gunta') return val * 0.025;
  return Number(val);
};

export default function FertilizerCalc() {
  const navigate = useNavigate();
  const [view, setView] = useState('choose_crop');
  const [selectedCrop, setSelectedCrop] = useState(null);
  
  const [n, setN] = useState(0);
  const [p, setP] = useState(0);
  const [k, setK] = useState(0);
  const [plotSize, setPlotSize] = useState(5.0);
  const [plotUnit, setPlotUnit] = useState('Acre');
  const [results, setResults] = useState(null);

  const handleSelectCrop = (crop) => {
    setSelectedCrop(crop);
    setN(crop.n);
    setP(crop.p);
    setK(crop.k);
    setResults(null);
    setView('calculator');
  };

  const adjustPlot = (amt) => {
    setPlotSize(prev => Math.max(0.1, +(prev + amt).toFixed(1)));
  };

  const calculateCombinations = () => {
    const acres = factorToAcre(plotSize, plotUnit);
    const totalN = n * acres;
    const totalP = p * acres;
    const totalK = k * acres;

    const comb1_DAP = totalP / 0.46;
    const comb1_Urea = Math.max(0, (totalN - (comb1_DAP * 0.18)) / 0.46);
    const comb1_MOP = totalK / 0.60;

    const comb2_102626 = totalP / 0.26; 
    const comb2_K_from_102626 = comb2_102626 * 0.26;
    const comb2_MOP = Math.max(0, (totalK - comb2_K_from_102626) / 0.60);
    const comb2_N_from_102626 = comb2_102626 * 0.10;
    const comb2_Urea = Math.max(0, (totalN - comb2_N_from_102626) / 0.46);

    const comb3_20200013 = totalP / 0.20;
    const comb3_N_from_2020 = comb3_20200013 * 0.20;
    const comb3_Urea = Math.max(0, (totalN - comb3_N_from_2020) / 0.46);
    const comb3_MOP = totalK / 0.60;

    const comb4_123216 = totalP / 0.32;
    const comb4_N_from_123216 = comb4_123216 * 0.12;
    const comb4_K_from_123216 = comb4_123216 * 0.16;
    const comb4_Urea = Math.max(0, (totalN - comb4_N_from_123216) / 0.46);
    const comb4_MOP = Math.max(0, (totalK - comb4_K_from_123216) / 0.60);

    setResults([
      { name: "Fertilizer Combination 1", items: [{label: "Urea", val: comb1_Urea}, {label: "DAP", val: comb1_DAP}, {label: "MOP", val: comb1_MOP}] },
      { name: "Fertilizer Combination 2", items: [{label: "Urea", val: comb2_Urea}, {label: "10:26:26", val: comb2_102626}, {label: "MOP", val: comb2_MOP}] },
      { name: "Fertilizer Combination 3", items: [{label: "Urea", val: comb3_Urea}, {label: "20:20:0:13", val: comb3_20200013}, {label: "MOP", val: comb3_MOP}] },
      { name: "Fertilizer Combination 4", items: [{label: "Urea", val: comb4_Urea}, {label: "12:32:16", val: comb4_123216}, {label: "MOP", val: comb4_MOP}] }
    ]);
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
          <button onClick={() => navigate('/predictions')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><TrendingUp size={20}/> AI Predictions</button>
          <button className="flex items-center gap-3 w-full p-3 bg-green-700 rounded-xl font-semibold shadow-inner"><Calculator size={20}/> Fert. Calculator</button>
        
          <div className="mt-8 pt-6 border-t border-green-700/50">
            <h3 className="text-sm font-bold text-green-400 mb-2 uppercase tracking-wider px-3">Account</h3>
            <button onClick={() => navigate('/profile')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all text-white"><User size={20}/> My Profile</button>
          </div>
        </nav>
      </div>

      <div className="flex-1 relative">
        {view === 'choose_crop' && (
          <div className="h-full flex flex-col bg-white">
            <header className="p-6 shadow-sm flex items-center gap-4 bg-white border-b border-gray-100 z-10">
              <h1 className="text-2xl font-bold text-gray-900 border-l-4 pl-3 border-[#f39c12]">Choose a crop</h1>
            </header>
            <div className="p-6 flex-1 overflow-y-auto pb-24 max-w-3xl mx-auto w-full">
              <h2 className="text-xl font-extrabold text-green-700 mb-6 text-center">Your Crops</h2>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-6">
                {cropList.map(crop => (
                  <div key={crop.id} onClick={() => handleSelectCrop(crop)} className="flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-all">
                    <div className="w-24 h-24 rounded-full flex items-center justify-center text-5xl bg-gray-100 shadow-sm border border-gray-200">
                      {crop.icon}
                    </div>
                    <p className="mt-2 text-center font-medium text-gray-800">{crop.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'calculator' && selectedCrop && (
          <div className="h-full flex flex-col bg-gray-50 overflow-y-auto">
            {/* Header bar styled like screenshot */}
            <header className="bg-white shadow-sm flex items-center gap-4 px-4 py-4 md:px-6 md:py-6 relative z-10">
              <ArrowLeft className="text-gray-800 cursor-pointer" size={28} onClick={() => setView('choose_crop')} />
              <h1 className="text-2xl font-bold text-gray-900 flex-1">Fertilizer Calc</h1>
              <button onClick={() => setView('choose_crop')} className="bg-[#f39c12] text-black font-extrabold py-2 px-4 rounded-2xl shadow-sm hover:bg-[#e67e22] transition-colors">Choose a crop</button>
            </header>

            {/* Crop Info Tab */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
              <span className="text-4xl">{selectedCrop.icon}</span>
              <h2 className="text-2xl font-black text-gray-900">{selectedCrop.name}</h2>
            </div>
            
            {/* Sub Nav styling */}
            <div className="bg-white border-b border-gray-200 px-6 pt-3 flex items-end gap-6 text-gray-500 font-semibold cursor-pointer">
              <div className="pb-3 px-2 border-b-2 border-green-600 text-green-700">Fertilizer Calc</div>
            </div>

            <div className="p-4 md:p-6 max-w-3xl mx-auto w-full space-y-6 pb-24">
              


              <h3 className="text-xl font-extrabold text-gray-900">Fertilizer Calculator</h3>
              
              {/* NPK Inputs */}
              <div className="bg-gray-100 rounded-2xl p-4 shadow-inner">
                <p className="text-gray-700 font-medium mb-3">Add/Edit NPK Values</p>
                <div className="flex items-center gap-3 w-full">
                  <div className="flex flex-1 rounded-xl overflow-hidden shadow-sm">
                    <div className="bg-[#2e7d32] text-white font-bold px-4 py-3">N</div>
                    <input type="number" value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full bg-white px-3 font-semibold text-gray-700 outline-none min-w-[30px]" />
                  </div>
                  <div className="flex flex-1 rounded-xl overflow-hidden shadow-sm">
                    <div className="bg-[#2e7d32] text-white font-bold px-4 py-3">P</div>
                    <input type="number" value={p} onChange={(e) => setP(Number(e.target.value))} className="w-full bg-white px-3 font-semibold text-gray-700 outline-none min-w-[30px]" />
                  </div>
                  <div className="flex flex-1 rounded-xl overflow-hidden shadow-sm">
                    <div className="bg-[#2e7d32] text-white font-bold px-4 py-3">K</div>
                    <input type="number" value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full bg-white px-3 font-semibold text-gray-700 outline-none min-w-[30px]" />
                  </div>
                </div>
              </div>

              {/* Plot Size Control */}
              <div className="bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 shadow-sm mt-2 flex flex-col">
                <div className="p-6 flex items-center justify-between">
                  <div onClick={() => adjustPlot(-0.5)} className="bg-[#f39c12] text-black p-2 rounded-full cursor-pointer hover:bg-[#e67e22] shadow"><Minus size={24} className="stroke-[4]"/></div>
                  <div className="text-center">
                    <h2 className="text-4xl font-extrabold text-gray-900">{plotSize.toFixed(1)}</h2>
                    <p className="text-gray-600 font-medium mt-1">{plotUnit}</p>
                  </div>
                  <div onClick={() => adjustPlot(0.5)} className="bg-[#f39c12] text-black p-2 rounded-full cursor-pointer hover:bg-[#e67e22] shadow"><Plus size={24} className="stroke-[4]"/></div>
                </div>
                
                {/* Unit Toggle */}
                <div className="bg-[#2e7d32] p-4 flex items-center gap-4">
                  <p className="text-white font-extrabold w-1/4">Plot Size</p>
                  <div className="flex rounded-md overflow-hidden bg-white w-3/4 shadow-inner">
                    <button onClick={() => setPlotUnit('Acre')} className={`flex-1 py-2 font-bold ${plotUnit === 'Acre' ? 'bg-[#f39c12] text-black' : 'text-gray-500 hover:bg-gray-50'}`}>Acre</button>
                    <button onClick={() => setPlotUnit('Hectare')} className={`flex-1 py-2 font-bold border-l border-r border-gray-200 ${plotUnit === 'Hectare' ? 'bg-[#f39c12] text-black' : 'text-gray-500 hover:bg-gray-50'}`}>Hectare</button>
                    <button onClick={() => setPlotUnit('Gunta')} className={`flex-1 py-2 font-bold ${plotUnit === 'Gunta' ? 'bg-[#f39c12] text-black' : 'text-gray-500 hover:bg-gray-50'}`}>Gunta</button>
                  </div>
                </div>
              </div>

              <button onClick={calculateCombinations} className="w-full bg-[#f39c12] hover:bg-[#e67e22] text-black font-extrabold text-lg py-4 rounded-xl shadow-md transition-colors">
                Calculate
              </button>

              {/* Results Grid */}
              {results && (
                <div className="space-y-4 mt-6 animate-fade-in pb-12">
                  {results.map((r, i) => (
                    <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-2">
                       <h4 className="text-gray-700 font-medium">{r.name}</h4>
                       <div className="bg-[#e8f5e9] p-4 rounded-xl flex items-center justify-between text-center">
                          {r.items.map((it, j) => (
                            <div key={j} className="flex-1">
                              <p className="text-[#388e3c] font-semibold">{it.label}</p>
                              <p className="text-gray-500 text-sm font-medium mt-1">{it.val.toFixed(2)} kg</p>
                            </div>
                          ))}
                       </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
