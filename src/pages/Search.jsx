import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

export default function Search() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('All');
  const [selectedOccasion, setSelectedOccasion] = useState('All');
  const [designBanner, setDesignBanner] = useState('');

  const budgetFilters = ['All', '₹0-2000', '₹2000-₹5000', '₹5000+'];
  const occasionOptions = ['Casual', 'Office', 'Wedding', 'Festival', 'Party'];

  useEffect(() => {
    const garment = searchParams.get('garment') || '';
    const occasion = searchParams.get('occasion') || '';

    setSearchQuery(garment);
    setSelectedOccasion(occasion || 'All');
    setDesignBanner(garment ? `Showing tailors for: ${garment}` : '');
  }, [searchParams]);

  const tailors = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      specialty: 'Sarees & Lehengas',
      rating: 4.8,
      reviews: 156,
      image: '👨‍🎨'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      specialty: 'Designer Blouses',
      rating: 4.9,
      reviews: 203,
      image: '👩‍🎨'
    },
    {
      id: 3,
      name: 'Arjun Singh',
      specialty: 'Custom Stitching',
      rating: 4.7,
      reviews: 128,
      image: '👨‍🎨'
    },
    {
      id: 4,
      name: 'Neha Patel',
      specialty: 'Wedding Wear',
      rating: 5.0,
      reviews: 89,
      image: '👩‍🎨'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-24">
      <div className="p-4 pt-6">
        {/* Header */}
        <h1 className="text-3xl font-bold text-[#3E1F00] mb-6">Find Tailors</h1>

        {designBanner && (
          <div className="mb-6 rounded-3xl bg-[#F4E0A8] px-4 py-3 text-[#5C3A00] font-semibold shadow-sm">
            {designBanner}
          </div>
        )}

        {/* Search Input */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search tailors, styles, locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37] bg-white text-[#3E1F00] placeholder-gray-400 focus:outline-none focus:border-[#C9A227] text-base"
          />
        </div>

        <div className="mb-6 flex gap-2 flex-wrap">
          {occasionOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSelectedOccasion(option)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedOccasion === option
                  ? 'bg-[#D4AF37] text-[#3E1F00]'
                  : 'bg-white text-[#3E1F00] border-2 border-[#D4AF37]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Budget Filter Buttons */}
        <div className="mb-6 flex gap-2 flex-wrap">
          {budgetFilters.map((budget) => (
            <button
              key={budget}
              onClick={() => setSelectedBudget(budget)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedBudget === budget
                  ? 'bg-[#D4AF37] text-[#3E1F00]'
                  : 'bg-white text-[#3E1F00] border-2 border-[#D4AF37]'
              }`}
            >
              {budget}
            </button>
          ))}
        </div>

        {/* AI Recommendations Button */}
        <button className="w-full bg-[#D4AF37] text-[#3E1F00] font-bold py-3 rounded-lg mb-6 hover:bg-[#C9A227] transition-colors text-base">
          ✨ Get AI Recommendations
        </button>

        {/* Tailor Cards */}
        <div className="space-y-4">
          {tailors.map((tailor) => (
            <div
              key={tailor.id}
              className="bg-white rounded-lg p-5 shadow-md border-l-4 border-[#D4AF37]"
            >
              {/* Tailor Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl">{tailor.image}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#3E1F00]">
                    {tailor.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {tailor.specialty}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-500 font-bold">
                      ★ {tailor.rating}
                    </span>
                    <span className="text-sm text-gray-500">
                      ({tailor.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* Book Now Button */}
              <button className="w-full bg-[#D4AF37] text-[#3E1F00] font-bold py-2 rounded-lg hover:bg-[#C9A227] transition-colors text-sm">
                📅 Book Now
              </button>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
