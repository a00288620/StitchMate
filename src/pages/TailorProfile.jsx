import React from 'react';
import BottomNav from '../components/BottomNav';

export default function TailorProfile() {
  const tailor = {
    name: 'Rajesh Kumar',
    rating: 4.8,
    specialty: 'Kurta & Saree',
    location: 'Mumbai',
    image: '👨‍🎨'
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="p-4">
        <button className="mb-4 text-[#D4AF37] font-semibold">← Back</button>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="text-6xl mb-4">{tailor.image}</div>
          <h1 className="text-2xl font-bold text-[#3E1F00]">{tailor.name}</h1>
          <p className="text-[#D4AF37] font-semibold">⭐ {tailor.rating}</p>
          <p className="text-[#3E1F00]">{tailor.specialty}</p>
          <p className="text-gray-600">{tailor.location}</p>
          <button className="mt-4 w-full bg-[#D4AF37] text-[#3E1F00] font-bold py-3 rounded-lg">
            Book Now
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
