// frontend/src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // For talking to Node.js!
import { User, Lock, Sprout, MapPin } from 'lucide-react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  // State to hold the data the user types into the boxes
  const [formData, setFormData] = useState({ name: '', email: '', password: '', location: '' });
  const [error, setError] = useState(''); // Holds error messages like "Wrong password"

  // Saves the text to State as the user types
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // 🚀 The Magic Function that talks to Node.js!
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); 
    
    try {
      if (isLogin) {
        // --- LOGIN: Send data to Node.js ---
        const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/auth/login`, {
          email: formData.email,
          password: formData.password
        });
        
        // Save the encrypted token & user's real name securely in the browser
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("userName", response.data.user.name);
        
        navigate('/dashboard'); // Security passed, let them in!
        
      } else {
        // --- REGISTER: Send data to Node.js ---
        await axios.post(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/auth/register`, {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          location: formData.location,
          land_size: 5 // Default for now
        });
        
        alert("Registration successful! You can now sign in.");
        setIsLogin(true); // Flip them back to the sign in screen
      }
    } catch (err) {
      // If the Server sends a 400 error (Invalid email or pass)
      setError(err.response?.data?.error || "Error connecting to Server");
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md transform transition-all">
        
        <div className="flex flex-col items-center mb-8">
          <div className="bg-green-100 p-4 rounded-full mb-4 shadow-inner">
            <Sprout className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-800">
             {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-500 mt-2 text-sm font-medium">AgriMarket Intelligence</p>
        </div>

        {/* Error message box (only appears if they type a wrong password!) */}
        {error && <div className="bg-red-50 text-red-500 p-3 rounded-xl mb-6 text-sm font-bold text-center border border-red-200 shadow-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><User className="h-5 w-5 text-gray-400" /></div>
                <input type="text" name="name" onChange={handleChange} required className="pl-10 w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="Full Name" />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><MapPin className="h-5 w-5 text-gray-400" /></div>
                <input type="text" name="location" onChange={handleChange} required className="pl-10 w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="State / Location" />
              </div>
            </>
          )}

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><User className="h-5 w-5 text-gray-400" /></div>
            <input type="email" name="email" onChange={handleChange} required className="pl-10 w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="Email Address" />
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Lock className="h-5 w-5 text-gray-400" /></div>
            <input type="password" name="password" onChange={handleChange} required className="pl-10 w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="Password" />
          </div>

          <button type="submit" className="w-full bg-green-600 text-white p-4 rounded-xl font-bold text-lg hover:bg-green-700 hover:shadow-lg transition-all mt-6">
            {isLogin ? 'Sign In safely' : 'Register Account'}
          </button>
        </form>

        <p className="mt-8 text-center text-gray-600 text-sm">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button type="button" onClick={() => setIsLogin(!isLogin)} className="text-green-600 font-bold hover:underline">
            {isLogin ? 'Register now' : 'Sign in'}
          </button>
        </p>

      </div>
    </div>
  );
}
