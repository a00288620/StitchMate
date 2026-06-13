import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';

export default function Profile() {
  const [expandedSection, setExpandedSection] = useState(null);

  const user = {
    name: 'Himani Dugal',
    email: 'himanidugal96@gmail.com',
    city: 'Ludhiana, Punjab'
  };

  const sections = [
    {
      id: 'measurements',
      title: 'My Measurements',
      icon: '📏',
      content: [
        { label: 'Bust', value: '34"' },
        { label: 'Waist', value: '28"' },
        { label: 'Hip', value: '36"' },
        { label: 'Length', value: '42"' }
      ]
    },
    {
      id: 'preferences',
      title: 'Style Preferences',
      icon: '🎨',
      content: [
        { label: 'Preferred Colors', value: 'Gold, Maroon, Cream' },
        { label: 'Favorite Styles', value: 'Traditional, Fusion' },
        { label: 'Fabrics', value: 'Silk, Georgette' },
        { label: 'Budget Range', value: '₹2000 - ₹5000' }
      ]
    },
    {
      id: 'orders',
      title: 'Order History',
      icon: '📋',
      content: [
        { label: 'Total Orders', value: '12' },
        { label: 'Completed', value: '11' },
        { label: 'Avg Rating Given', value: '4.8 ★' },
        { label: 'Since', value: 'Jan 2024' }
      ]
    }
  ];

  const toggleSection = (id) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-24">
      <div className="p-4 pt-6">
        {/* Profile Header Card */}
        <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-[#D4AF37] mb-6">
          {/* Profile Photo Circle */}
          <div className="flex justify-center mb-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#FFF4C2] flex items-center justify-center text-5xl shadow-lg">
              👤
            </div>
          </div>

          {/* User Info */}
          <h1 className="text-2xl font-bold text-[#3E1F00] text-center mb-1">
            {user.name}
          </h1>
          <p className="text-sm text-gray-600 text-center mb-4">
            📍 {user.city}
          </p>

          {/* Contact Info */}
          <div className="space-y-2 mb-6">
            <div className="bg-[#FFF8F0] rounded-lg p-3">
              <p className="text-xs text-gray-500 font-semibold">Email</p>
              <p className="text-[#3E1F00] font-semibold text-sm">
                {user.email}
              </p>
            </div>
          </div>

          {/* Edit Profile Button */}
          <button className="w-full bg-[#D4AF37] text-[#3E1F00] font-bold py-3 rounded-lg mb-2 hover:bg-[#C9A227] transition-colors text-base">
            ✏️ Edit Profile
          </button>
        </div>

        {/* Expandable Sections */}
        <div className="space-y-3">
          {sections.map((section) => (
            <div key={section.id}>
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full bg-white rounded-lg p-4 shadow-md border-l-4 border-[#D4AF37] flex justify-between items-center hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{section.icon}</span>
                  <span className="font-bold text-[#3E1F00]">
                    {section.title}
                  </span>
                </div>
                <span
                  className={`text-xl text-[#D4AF37] transition-transform ${
                    expandedSection === section.id ? 'rotate-180' : ''
                  }`}
                >
                  ▼
                </span>
              </button>

              {/* Expanded Content */}
              {expandedSection === section.id && (
                <div className="bg-white rounded-lg p-4 mt-1 shadow-md border-l-4 border-[#FFF4C2]">
                  <div className="space-y-3">
                    {section.content.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-start">
                        <p className="text-sm text-gray-600 font-semibold">
                          {item.label}
                        </p>
                        <p className="text-sm text-[#3E1F00] font-bold text-right">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Logout Button */}
        <button className="w-full border-2 border-[#D4AF37] text-[#D4AF37] font-bold py-3 rounded-lg mt-6 hover:bg-[#FFF4C2] transition-colors text-base">
          🚪 Logout
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
