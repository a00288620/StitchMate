import React from 'react';
import { useNavigate, useLocation } 
  from 'react-router-dom';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { label: 'Home', icon: '🏠', path: '/' },
    { label: 'Designs', icon: '🎨', path: '/designs' },
    { label: 'Orders', icon: '📦', path: '/orders' },
    { label: 'Profile', icon: '👤', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 
    right-0 bg-white border-t py-3 
    flex justify-around z-50"
      style={{ borderColor: '#D4AF37' }}>

      {tabs.map((tab) => {
        const isActive = 
          location.pathname === tab.path;
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className="flex flex-col 
            items-center"
            style={{ 
              color: isActive ? 
                '#D4AF37' : '#9CA3AF' 
            }}>
            <span className="text-xl">
              {tab.icon}
            </span>
            <span className={`text-xs 
              ${isActive ? 
                'font-bold' : 
                'font-normal'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}

    </div>
  );
}