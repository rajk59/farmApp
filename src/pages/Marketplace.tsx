import React, { useState } from 'react';
import { Search, Users, Phone, MapPin } from 'lucide-react';

const Marketplace: React.FC = () => {
  const [activeTab, setActiveTab] = useState('connect');
  
  const farmers = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      location: 'Pune, Maharashtra',
      crops: ['Wheat', 'Rice'],
      experience: '15 years',
      contact: '+91 98765 43210',
      specialty: 'Organic Farming'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      location: 'Nashik, Maharashtra',
      crops: ['Grapes', 'Onions'],
      experience: '8 years',
      contact: '+91 87654 32109',
      specialty: 'Sustainable Agriculture'
    },
    {
      id: 3,
      name: 'Amit Patel',
      location: 'Nagpur, Maharashtra',
      crops: ['Cotton', 'Soybean'],
      experience: '12 years',
      contact: '+91 76543 21098',
      specialty: 'Precision Farming'
    },
    {
      id: 4,
      name: 'Sunita Desai',
      location: 'Kolhapur, Maharashtra',
      crops: ['Sugarcane', 'Turmeric'],
      experience: '20 years',
      contact: '+91 65432 10987',
      specialty: 'Traditional Methods'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Farm Connect</h1>
        <div className="flex items-center space-x-2 mt-2 md:mt-0">
          <button className="btn-primary">
            <Users size={18} className="mr-2 inline" />
            My Network
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('connect')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'connect'
                ? 'border-emerald-500 text-emerald-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Find Farmers
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'community'
                ? 'border-emerald-500 text-emerald-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Community
          </button>
        </nav>
      </div>

      {/* Search */}
      <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
            placeholder="Search farmers by location, crops, or specialty..."
          />
        </div>
        <select className="block w-48 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-md">
          <option>All Locations</option>
          <option>Pune</option>
          <option>Nashik</option>
          <option>Nagpur</option>
          <option>Kolhapur</option>
        </select>
      </div>

      {/* Community Stats */}
      <div className="bg-emerald-50 rounded-lg p-4">
        <div className="flex items-center mb-2">
          <Users className="h-5 w-5 text-emerald-700 mr-2" />
          <h2 className="text-lg font-semibold text-emerald-800">Community Network</h2>
        </div>
        <p className="text-sm text-gray-700 mb-3">
          Connect with experienced farmers in your region. Share knowledge, collaborate on projects, and build lasting partnerships.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white p-3 rounded-md shadow-sm">
            <div className="text-center">
              <span className="text-2xl font-bold text-emerald-600">150+</span>
              <p className="text-gray-500 text-xs">Active Farmers</p>
            </div>
          </div>
          <div className="bg-white p-3 rounded-md shadow-sm">
            <div className="text-center">
              <span className="text-2xl font-bold text-emerald-600">25+</span>
              <p className="text-gray-500 text-xs">Crop Varieties</p>
            </div>
          </div>
          <div className="bg-white p-3 rounded-md shadow-sm">
            <div className="text-center">
              <span className="text-2xl font-bold text-emerald-600">500+</span>
              <p className="text-gray-500 text-xs">Connections Made</p>
            </div>
          </div>
        </div>
      </div>

      {/* Farmer Network */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {farmers.map((farmer) => (
          <div key={farmer.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">{farmer.name}</h3>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <MapPin size={14} className="mr-1" />
                  <span>{farmer.location}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                  {farmer.experience}
                </span>
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700">Specializes in:</p>
              <p className="text-sm text-gray-600">{farmer.specialty}</p>
            </div>
            
            <div className="mt-3">
              <p className="text-sm font-medium text-gray-700">Crops:</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {farmer.crops.map((crop, index) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
                    {crop}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mt-4 flex space-x-2">
              <button className="flex-1 btn-primary text-sm py-2 flex items-center justify-center">
                <Phone size={14} className="mr-1" />
                Connect
              </button>
              <button className="flex-1 btn-outline text-sm py-2">View Profile</button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="btn-outline px-6 py-2">
          Load More Farmers
        </button>
      </div>
    </div>
  );
};

export default Marketplace;