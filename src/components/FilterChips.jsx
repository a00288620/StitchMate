import React from 'react';

const FILTER_OPTIONS = {
  budget: [
    { id: 'budget-low', label: '₹500-1000', icon: '💰' },
    { id: 'budget-mid', label: '₹1000-5000', icon: '💰' },
    { id: 'budget-high', label: '₹5000+', icon: '💰' }
  ],
  time: [
    { id: 'time-rush', label: '24 hours', icon: '⚡' },
    { id: 'time-week', label: '1 week', icon: '📅' },
    { id: 'time-custom', label: 'Custom', icon: '🎯' }
  ],
  quality: [
    { id: 'quality-standard', label: 'Standard', icon: '⭐' },
    { id: 'quality-premium', label: 'Premium', icon: '✨' },
    { id: 'quality-luxury', label: 'Luxury', icon: '👑' }
  ]
};

export default function FilterChips({ selectedFilters, setSelectedFilters }) {
  const toggleFilter = (filterType, filterId) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType] === filterId ? null : filterId
    }));
  };

  return (
    <div className="mb-8">
      <div className="mb-4">
        <p className="text-sm font-semibold text-[#3E1F00] mb-2">Budget</p>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {FILTER_OPTIONS.budget.map(option => (
            <button
              key={option.id}
              onClick={() => toggleFilter('budget', option.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap font-semibold transition-all shadow-sm hover:shadow-md ${
                selectedFilters.budget === option.id
                  ? 'bg-[#D4AF37] text-[#3E1F00]'
                  : 'bg-white border-2 border-[#D4AF37] text-[#D4AF37]'
              }`}
            >
              {option.icon} {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm font-semibold text-[#3E1F00] mb-2">Turnaround Time</p>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {FILTER_OPTIONS.time.map(option => (
            <button
              key={option.id}
              onClick={() => toggleFilter('time', option.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap font-semibold transition-all shadow-sm hover:shadow-md ${
                selectedFilters.time === option.id
                  ? 'bg-[#D4AF37] text-[#3E1F00]'
                  : 'bg-white border-2 border-[#D4AF37] text-[#D4AF37]'
              }`}
            >
              {option.icon} {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-[#3E1F00] mb-2">Quality</p>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {FILTER_OPTIONS.quality.map(option => (
            <button
              key={option.id}
              onClick={() => toggleFilter('quality', option.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap font-semibold transition-all shadow-sm hover:shadow-md ${
                selectedFilters.quality === option.id
                  ? 'bg-[#D4AF37] text-[#3E1F00]'
                  : 'bg-white border-2 border-[#D4AF37] text-[#D4AF37]'
              }`}
            >
              {option.icon} {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
