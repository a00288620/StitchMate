import React from 'react';

export default function Header() {
  return (
    <header className="px-4 pt-8 pb-4 sticky top-0 z-50 bg-[#FFF8F0]">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="text-5xl">✂️</span>
          <h1 className="text-4xl font-extrabold text-[#D4AF37] tracking-tight">StitchMate</h1>
        </div>
        <p className="text-sm font-medium text-[#3E1F00] mt-2">Find your perfect tailor — crafted with care</p>
      </div>
    </header>
  );
}
