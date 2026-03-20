// frontend/src/pages/Profile.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User as UserIcon } from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    description: '',
    phone: '',
    location: '',
    role: ''
  });
  
  const baseLocations = [
    "Karnataka", "Maharashtra", "Punjab", "Gujarat", "Uttar Pradesh", "Tamil Nadu", "Andhra Pradesh", "Other"
  ];
  const locationOptions = [...baseLocations];
  if (formData.location && !locationOptions.includes(formData.location)) {
    locationOptions.unshift(formData.location);
  }

  const roles = ["farmer", "admin"];

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if(!token) return navigate('/');
      
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/auth/profile`, { 
          headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data);
      
      const nameParts = (res.data.name || "").split(" ");
      setFormData({
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" ") || "",
        email: res.data.email || "",
        description: res.data.description || "",
        phone: res.data.phone || "",
        location: res.data.location || "",
        role: res.data.role || "farmer"
      });
      
    } catch (e) {
      console.error(e);
      if(e.response?.status === 401) navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const updatedName = `${formData.firstName} ${formData.lastName}`.trim();
      
      await axios.put(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/auth/profile`, {
        name: updatedName,
        email: formData.email,
        description: formData.description,
        phone: formData.phone,
        location: formData.location,
        role: formData.role
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setIsEditing(false);
      fetchProfile(); // reload
    } catch (e) {
      console.error("Error updating profile", e);
      alert("Failed to update profile.");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if(loading) {
      return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
             <div className="animate-pulse text-[#368b4e] font-extrabold text-2xl">Loading Profile...</div>
          </div>
      );
  }

  const joinDate = profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '';

  if (isEditing) {
    return (
      <div className="min-h-screen bg-gray-50 md:flex md:justify-center">
        <div className="w-full max-w-md bg-white min-h-screen shadow-sm relative pb-20">
          {/* Header */}
          <div className="flex items-center p-4">
            <button onClick={() => setIsEditing(false)} className="mr-4">
              <ArrowLeft className="w-6 h-6 text-gray-800" />
            </button>
            <h1 className="text-xl font-medium text-gray-800">Edit User Profile</h1>
          </div>

          {/* Avatar Section */}
          <div className="bg-[#eff5f1] py-6 flex flex-col items-center">
            <div className="w-20 h-20 bg-[#368b4e] rounded-full flex items-center justify-center mb-3">
              <UserIcon className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">{profile?.name}</h2>
            <button type="button" className="text-[#368b4e] text-sm mt-1 underline">Change Profile Photo</button>
          </div>

          {/* Form */}
          <form onSubmit={handleUpdate} className="p-4 space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm text-gray-700 mb-1">First Name <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  name="firstName"
                  required
                  value={formData.firstName} 
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-[#368b4e] focus:ring-1 focus:ring-[#368b4e]" 
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm text-gray-700 mb-1">Last Name</label>
                <input 
                  type="text" 
                  name="lastName"
                  value={formData.lastName} 
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-[#368b4e] focus:ring-1 focus:ring-[#368b4e]" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Email</label>
              <input 
                type="email" 
                name="email"
                value={formData.email} 
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-[#368b4e] focus:ring-1 focus:ring-[#368b4e]" 
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Description</label>
              <textarea 
                name="description"
                rows="3"
                placeholder="Description"
                value={formData.description} 
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-[#368b4e] focus:ring-1 focus:ring-[#368b4e]" 
              ></textarea>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Phone Number</label>
              <input 
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone} 
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-[#368b4e] focus:ring-1 focus:ring-[#368b4e]" 
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Location</label>
              <select
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-[#368b4e] focus:ring-1 focus:ring-[#368b4e] bg-white"
              >
                <option value="">Select Location</option>
                {locationOptions.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Type of Farmer</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-[#368b4e] focus:ring-1 focus:ring-[#368b4e] bg-white"
              >
                {roles.map(r => (
                  <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
                ))}
              </select>
            </div>

            <div className="pt-4">
              <button type="submit" className="w-full bg-[#368b4e] hover:bg-green-800 text-white font-medium py-3 rounded-lg transition-colors">
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // View Mode
  return (
    <div className="min-h-screen bg-gray-50 md:flex md:justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-sm relative pb-20">
        {/* Header */}
        <div className="flex items-center p-4">
          <button onClick={() => navigate('/dashboard')} className="mr-4">
            <ArrowLeft className="w-6 h-6 text-gray-800" />
          </button>
          <h1 className="text-xl font-medium text-gray-800">User Profile</h1>
        </div>

        {/* Avatar Section */}
        <div className="bg-[#eff5f1] py-8 flex flex-col items-center">
          <div className="w-20 h-20 bg-[#368b4e] rounded-full flex items-center justify-center mb-4">
            <UserIcon className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">{profile?.name}</h2>
          <p className="text-gray-600 text-sm mt-1">Joined On {joinDate}</p>
        </div>

        {/* Details Section */}
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-1">Email</h3>
            <p className="text-gray-500">{profile?.email || 'N/A'}</p>
          </div>

          <div>
            <h3 className="text-base font-bold text-gray-900 mb-1">Description</h3>
            <p className="text-gray-500">{profile?.description || 'No Description Available'}</p>
          </div>

          <div>
            <h3 className="text-base font-bold text-gray-900 mb-1">Phone Number</h3>
            <p className="text-gray-500">{profile?.phone || 'Not provided'}</p>
          </div>
          
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-1">Location</h3>
            <p className="text-gray-500">{profile?.location || 'Not provided'}</p>
          </div>

          <div>
            <h3 className="text-base font-bold text-gray-900 mb-1">Type of Farmer</h3>
            <p className="text-gray-500">{profile?.role ? profile.role.charAt(0).toUpperCase() + profile.role.slice(1) : 'Farmer'}</p>
          </div>
        </div>

        {/* Action Button */}
        <div className="p-4 w-full">
          <button 
            onClick={() => setIsEditing(true)}
            className="w-full bg-[#368b4e] hover:bg-green-800 text-white font-medium py-3 rounded-lg transition-colors shadow-sm"
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
