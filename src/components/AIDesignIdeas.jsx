import React from 'react';

const AI_DESIGNS = [
  {
    id: 1,
    title: 'Modern Saree Fusion',
    description: 'Contemporary saree with minimal embroidery',
    icon: '✨'
  },
  {
    id: 2,
    title: 'Wedding Lehenga',
    description: 'Traditional bridal attire customizable',
    icon: '💃'
  },
  {
    id: 3,
    title: 'Casual Kurta',
    description: 'Comfortable everyday wear designs',
    icon: '👔'
  },
  {
    id: 4,
    title: 'AI Personalized',
    description: 'Design made just for your style',
    icon: '🤖'
  }
];

export default function AIDesignIdeas() {
  return (
    <div className="mb-8">
      <div className="bg-gradient-to-r from-[#D4AF37] to-orange-300 rounded-2xl p-6 text-[#3E1F00] shadow-lg">
        <h2 className="text-xl font-bold mb-2">🤖 AI Design Ideas</h2>
        <p className="text-sm mb-4">Get personalized design suggestions for your next outfit</p>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          {AI_DESIGNS.map(design => (
            <div key={design.id} className="bg-white bg-opacity-95 rounded-2xl p-4 border border-[#D4AF37]/10 shadow-sm">
              <div className="text-2xl mb-2">{design.icon}</div>
              <p className="font-semibold text-sm">{design.title}</p>
              <p className="text-xs text-gray-600">{design.description}</p>
            </div>
          ))}
        </div>

        <button className="w-full bg-[#D4AF37] text-[#3E1F00] font-bold py-3 rounded-2xl hover:shadow-md transition-colors">
          Generate My Design →
        </button>
      </div>
    </div>
  );
}
