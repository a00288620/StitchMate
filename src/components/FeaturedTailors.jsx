import React from 'react';

const FEATURED_TAILORS = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    specialty: 'Kurtas & Sherwanis',
    rating: 4.9,
    image: '👨‍🎨',
    location: 'Mumbai'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    specialty: 'Sarees & Lehengas',
    rating: 4.8,
    image: '👩‍🎨',
    location: 'Delhi'
  },
  {
    id: 3,
    name: 'Anil Patel',
    specialty: 'Wedding Wear',
    rating: 5.0,
    image: '👨‍🎨',
    location: 'Bangalore'
  },
  {
    id: 4,
    name: 'Neha Gupta',
    specialty: 'Ethnic Wear',
    rating: 4.7,
    image: '👩‍🎨',
    location: 'Jaipur'
  }
];

export default function FeaturedTailors() {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-[#3E1F00]">⭐ Featured Tailors</h2>
        <button className="text-[#D4AF37] font-semibold text-sm">View All →</button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {FEATURED_TAILORS.map(tailor => (
          <div
            key={tailor.id}
            className="flex-shrink-0 w-56 bg-white rounded-2xl border border-[#D4AF37]/10 shadow-lg p-5 cursor-pointer hover:shadow-2xl transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-3xl">{tailor.image}</div>
              <div>
                <h3 className="font-bold text-[#3E1F00] text-lg">{tailor.name}</h3>
                <p className="text-sm text-gray-600">{tailor.specialty}</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 mb-3">{tailor.location}</p>

            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#3E1F00] font-bold px-3 py-1 rounded-full text-sm">
                ⭐ {tailor.rating}
              </span>
              <button className="bg-[#D4AF37] text-[#3E1F00] px-4 py-2 rounded-2xl text-sm font-semibold shadow-sm hover:shadow-md">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
