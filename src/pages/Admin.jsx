import React from 'react';
import BottomNav from '../components/BottomNav';

export default function Admin() {
  const stats = {
    totalTailors: 342,
    totalOrders: 1248,
    totalUsers: 5231,
    revenue: '₹45,78,000'
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="p-4">
        <h1 className="text-3xl font-bold text-[#3E1F00] mb-6">Admin Dashboard</h1>
        
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-md">
            <p className="text-gray-600 text-sm">Total Tailors</p>
            <p className="text-2xl font-bold text-[#D4AF37]">{stats.totalTailors}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <p className="text-gray-600 text-sm">Total Orders</p>
            <p className="text-2xl font-bold text-[#D4AF37]">{stats.totalOrders}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <p className="text-gray-600 text-sm">Total Users</p>
            <p className="text-2xl font-bold text-[#D4AF37]">{stats.totalUsers}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <p className="text-gray-600 text-sm">Revenue</p>
            <p className="text-2xl font-bold text-[#D4AF37]">{stats.revenue}</p>
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full bg-[#D4AF37] text-[#3E1F00] font-bold py-3 rounded-lg">
            Manage Tailors
          </button>
          <button className="w-full bg-[#3E1F00] text-[#FFF8F0] font-bold py-3 rounded-lg">
            View Reports
          </button>
          <button className="w-full bg-orange-500 text-white font-bold py-3 rounded-lg">
            System Settings
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
