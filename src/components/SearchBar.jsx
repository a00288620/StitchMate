import React from 'react';

export default function SearchBar() {
  const [search, setSearch] = React.useState('');

  return (
    <div className="mb-6">
      <div className="relative">
        <input
          type="text"
          placeholder="Search tailors, designs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-white border-2 border-[#D4AF37] text-[#3E1F00] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
        />
        <button className="absolute right-3 top-3 text-[#D4AF37] text-xl">🔍</button>
      </div>
    </div>
  );
}
