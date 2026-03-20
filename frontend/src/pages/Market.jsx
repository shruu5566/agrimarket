// frontend/src/pages/Market.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { User, Home, ShoppingBag, TrendingUp, Sun, Plus, MapPin, DollarSign, Landmark, Calculator } from 'lucide-react';

const cropList = ["Wheat", "Rice", "Sugarcane", "Cotton", "Tomato", "Potato", "Onion", "Apple", "Cabbage", "Carrot", "Banana", "Brinjal", "Okra", "Red Chilli", "Green Chilli"];

const locationData = {
  "Maharashtra": {
    "Pune": ["Khadki", "Hinjewadi", "Wakad"],
    "Mumbai": ["Andheri", "Bandra", "Dharavi"],
    "Nashik": ["Panchavati", "Satpur", "Ambad"]
  },
  "Punjab": {
    "Amritsar": ["Majitha", "Ajnala", "Attari"],
    "Ludhiana": ["Jagraon", "Khanna", "Raikot"]
  },
  "Gujarat": {
    "Ahmedabad": ["Bopal", "Sanand", "Viramgam"],
    "Surat": ["Olpad", "Palsana", "Kamrej"]
  },
  "Karnataka": {
    "Bengaluru": ["Yelahanka", "Kengeri", "Hoskote"],
    "Mysuru": ["Hunsur", "Nanjangud", "T. Narasipura"],
    "Hubballi": ["Dharwad", "Kalghatgi", "Kundgol"]
  },
  "Kerala": {
    "Thiruvananthapuram": ["Varkala", "Neyyattinkara", "Attingal"],
    "Kochi": ["Aluva", "Paravur", "Perumbavoor"],
    "Kozhikode": ["Vadakara", "Koyilandy", "Thamarassery"]
  },
  "Tamil Nadu": {
    "Chennai": ["Tambaram", "Avadi", "Minjur"],
    "Coimbatore": ["Pollachi", "Mettupalayam", "Sulur"]
  },
  "Uttar Pradesh": {
    "Lucknow": ["Bakshi Ka Talab", "Malihabad", "Mohanlalganj"],
    "Kanpur": ["Bilhaur", "Ghatampur", "Bithoor"]
  },
  "West Bengal": {
    "Kolkata": ["Barasat", "Barrackpore", "Howrah"],
    "Darjeeling": ["Kurseong", "Siliguri", "Mirik"]
  },
  "Rajasthan": {
    "Jaipur": ["Sanganer", "Amer", "Chomu"],
    "Jodhpur": ["Phalodi", "Osian", "Shergarh"]
  },
  "Madhya Pradesh": {
    "Bhopal": ["Berasia", "Kolar", "Huzur"],
    "Indore": ["Mhow", "Sanwer", "Depalpur"]
  }
};

export default function Market() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newPost, setNewPost] = useState({ 
    crop: 'Wheat', 
    quantity: '', 
    unit: 'Kg',
    price: '', 
    state: '', 
    city: '', 
    village: '' 
  });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/market/posts`);
      setPosts(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSell = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) return navigate('/'); 
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const userPayload = JSON.parse(window.atob(base64)); 
      
      // Validate location
      const finalLocation = `${newPost.village}, ${newPost.city}, ${newPost.state}`;
      if(!newPost.state || !newPost.city || !newPost.village) {
        alert("Please select a complete cascaded location");
        return;
      }

      await axios.post(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/market/sell`, {
        user_id: userPayload.id,
        crop: newPost.crop,
        quantity: Number(newPost.quantity),
        unit: newPost.unit,
        price: Number(newPost.price),
        location: finalLocation
      });

      setShowForm(false);
      setNewPost({ crop: 'Wheat', quantity: '', unit: 'Kg', price: '', state: '', city: '', village: '' });
      fetchPosts(); 
    } catch (err) {
      console.error(err);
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
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><Home size={20}/> Overview</button>
          <button className="flex items-center gap-3 w-full p-3 bg-green-700 rounded-xl font-semibold shadow-inner"><ShoppingBag size={20}/> Marketplace</button>
          
          {/* THIS BUTTON NOW HAS NAVIGATION */}
          <button onClick={() => navigate('/mandi')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><Landmark size={20}/> Mandi Prices</button>
          <button onClick={() => navigate('/predictions')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><TrendingUp size={20}/> AI Predictions</button>
          <button onClick={() => navigate('/fertilizer')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all"><Calculator size={20}/> Fert. Calculator</button>
        
          <div className="mt-8 pt-6 border-t border-green-700/50">
            <h3 className="text-sm font-bold text-green-400 mb-2 uppercase tracking-wider px-3">Account</h3>
            <button onClick={() => navigate('/profile')} className="flex items-center gap-3 w-full p-3 hover:bg-green-700/50 rounded-xl transition-all text-white"><User size={20}/> My Profile</button>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-800">Global Marketplace 🌍</h1>
            <p className="text-gray-500 mt-2 text-lg">Buy and sell fresh crops directly with no middlemen.</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-green-700 shadow-md transition-all">
            <Plus size={20} /> {showForm ? 'Cancel POST' : 'Sell Crop'}
          </button>
        </header>

        {showForm && (
          <form onSubmit={handleSell} className="bg-white p-6 rounded-3xl shadow-lg border border-green-100 mb-10 transition-all">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Crop Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <select value={newPost.crop} onChange={e => setNewPost({...newPost, crop: e.target.value})} className="p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500 font-semibold" required>
                {cropList.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              
              <div className="flex gap-2">
                <input type="number" placeholder="Quantity" value={newPost.quantity} onChange={e => setNewPost({...newPost, quantity: e.target.value})} className="w-2/3 p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" required />
                <select value={newPost.unit} onChange={e => setNewPost({...newPost, unit: e.target.value})} className="w-1/3 p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500 font-semibold">
                  <option value="Kg">Kg</option>
                  <option value="Quintal">Quintal</option>
                  <option value="Tons">Tons</option>
                </select>
              </div>

              <input type="number" placeholder={`Price (₹ per ${newPost.unit})`} value={newPost.price} onChange={e => setNewPost({...newPost, price: e.target.value})} className="p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" required />
            </div>

            <h3 className="text-xl font-bold mb-4 text-gray-800">Location Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <select value={newPost.state} onChange={e => setNewPost({...newPost, state: e.target.value, city: '', village: ''})} className="p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" required>
                <option value="">Select State</option>
                {Object.keys(locationData).map(s => <option key={s} value={s}>{s}</option>)}
              </select>

              <select value={newPost.city} onChange={e => setNewPost({...newPost, city: e.target.value, village: ''})} disabled={!newPost.state} className="p-3 disabled:opacity-50 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" required>
                <option value="">Select City/District</option>
                {newPost.state && Object.keys(locationData[newPost.state]).map(c => <option key={c} value={c}>{c}</option>)}
              </select>

              <select value={newPost.village} onChange={e => setNewPost({...newPost, village: e.target.value})} disabled={!newPost.city} className="p-3 disabled:opacity-50 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" required>
                <option value="">Select Village</option>
                {newPost.city && locationData[newPost.state][newPost.city].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>

            <button type="submit" className="w-full bg-green-600 text-white font-bold p-3 rounded-xl hover:bg-green-700 mt-2 text-lg">List for Sale safely</button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div key={post._id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all relative">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-extrabold text-gray-800">{post.crop}</h3>
                    <p className="text-gray-400 text-sm font-medium">Sold by {post.user_id?.name || "Farmer"}</p>
                  </div>
                  <div className="bg-green-100 text-green-700 py-1 px-3 rounded-full font-bold text-sm">
                    {post.quantity} {post.unit || 'Qtl'}
                  </div>
                </div>
                
                <div className="space-y-3 mt-6">
                  <div className="flex items-center gap-3 text-gray-600"><DollarSign size={20} className="text-green-600"/> <span className="font-extrabold text-xl text-gray-800">₹{post.price}</span> / {post.unit || 'Quintal'}</div>
                  <div className="flex items-center gap-3 text-gray-600 font-medium"><MapPin size={20} className="text-blue-500"/> {post.location} </div>
                </div>
            </div>
          ))}
          {posts.length === 0 && <p className="text-gray-500 text-lg">No crops listed today. Click 'Sell Crop' to be the first!</p>}
        </div>
      </div>
    </div>
  );
}
