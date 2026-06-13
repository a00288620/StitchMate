import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-28">
      <div className="px-5 pt-6 pb-6">
        <p className="text-sm text-[#4B3F2F]">Hi himani 👋</p>
        <h1 className="mt-2 text-4xl font-semibold text-[#3E1F00]">Find your tailor</h1>

        <div className="mt-6 relative">
          <input
            type="text"
            placeholder="Search tailors, shops..."
            className="w-full rounded-full border border-[#E2C9A7] bg-white py-3 pl-5 pr-12 text-sm text-[#3E1F00] shadow-sm placeholder:text-[#A58C66] focus:outline-none"
          />
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xl text-[#8B7555]">⚙️</div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[28px] bg-[#3E1F00] p-5 shadow-xl">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/20 text-2xl text-[#F1D08D]">
              ✨
            </div>
            <h2 className="text-lg font-bold text-white">AI design ideas</h2>
            <p className="mt-2 text-sm text-[#E7D6B5]">From your fabric</p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/budget')}
            className="rounded-[28px] bg-white p-5 text-left shadow-xl border border-[#E7D2AD]"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7E8D6] text-2xl text-[#7B5C35]">
              🧮
            </div>
            <h2 className="text-lg font-bold text-[#3E1F00]">Budget calculator</h2>
            <p className="mt-2 text-sm text-[#7F6A52]">Estimate total cost</p>
          </button>
        </div>

        <div className="mt-9 flex items-end justify-between">
          <h2 className="text-xl font-semibold text-[#3E1F00]">All tailors</h2>
          <p className="text-sm text-[#7F6A52]">0 results</p>
        </div>

        <div className="mt-5 rounded-[28px] border border-dashed border-[#D6B58B] bg-white/90 p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0E2] text-2xl text-[#8B5F33]">❌</div>
          <h3 className="mt-5 text-lg font-semibold text-[#3E1F00]">No tailors match</h3>
          <p className="mt-3 text-sm leading-6 text-[#7F6A52]">
            There are no tailors signed up yet — check back soon.
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
