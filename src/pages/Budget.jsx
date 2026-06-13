import React, { useMemo, useState } from 'react';
import BottomNav from '../components/BottomNav';

const complexityOptions = [
  {
    type: 'Simple',
    subtitle: 'Plain kurta, basic shirt',
    range: [250, 400]
  },
  {
    type: 'Moderate',
    subtitle: 'Lined blazer, A-line dress',
    range: [500, 800]
  },
  {
    type: 'Complex',
    subtitle: 'Anarkali, lehenga, bridal',
    range: [1000, 2000]
  }
];

export default function Budget() {
  const [length, setLength] = useState(2.5);
  const [rate, setRate] = useState(350);
  const [selectedComplexity, setSelectedComplexity] = useState('Simple');

  const selectedRange = useMemo(() => {
    return (
      complexityOptions.find((option) => option.type === selectedComplexity)?.range ||
      [250, 400]
    );
  }, [selectedComplexity]);

  const fabricCost = useMemo(() => {
    return Math.round(length * rate);
  }, [length, rate]);

  const estimatedTotal = useMemo(() => {
    return `${fabricCost.toLocaleString('en-IN')} – ₹${(
      fabricCost + selectedRange[1]
    ).toLocaleString('en-IN')}`;
  }, [fabricCost, selectedRange]);

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-28">
      <div className="p-5 pt-6">
        <div className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-sm">
          <span className="text-2xl">🧮</span>
          <div>
            <h1 className="text-xl font-bold text-[#3E1F00]">Budget calculator</h1>
            <p className="text-sm text-[#7B6242]">Estimate the total cost before you order.</p>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <div className="rounded-[28px] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-sm font-semibold text-[#3E1F00]">
              <span>Fabric length</span>
              <span>{length.toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="10"
              step="0.1"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="mt-4 w-full accent-[#3E1F00]"
            />
            <p className="mt-3 text-sm text-[#7B6242]">Current length: {length.toFixed(1)} metres</p>
          </div>

          <div className="rounded-[28px] bg-white p-5 shadow-sm">
            <label className="text-sm font-semibold text-[#3E1F00]">
              Fabric rate (₹ per metre)
            </label>
            <div className="mt-3 flex items-center gap-3 rounded-3xl border border-[#D6B18B] bg-[#FFF9EF] px-4 py-3">
              <span className="text-lg font-semibold text-[#3E1F00]">₹</span>
              <input
                type="number"
                value={rate}
                min="50"
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full bg-transparent text-right text-lg font-semibold text-[#3E1F00] outline-none"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#3E1F00]">Design complexity</h2>
              <span className="text-sm text-[#7B6242]">Selected: {selectedComplexity}</span>
            </div>
            <div className="space-y-3">
              {complexityOptions.map((option) => {
                const selected = option.type === selectedComplexity;
                return (
                  <button
                    key={option.type}
                    type="button"
                    onClick={() => setSelectedComplexity(option.type)}
                    className={`w-full rounded-[28px] border p-4 text-left shadow-sm transition ${
                      selected
                        ? 'border-[#3E1F00] bg-[#F7EFE1]'
                        : 'border-[#E6D3A6] bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold text-[#3E1F00]">{option.type}</span>
                    </div>
                    <p className="mt-2 text-sm text-[#7B6242]">{option.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[32px] bg-[#3E1F00] p-5 text-white shadow-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#E5CF86]">Estimated total</p>
            <p className="mt-3 text-4xl font-bold">{estimatedTotal}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[#E7D7A0]">Fabric</p>
                <p className="mt-2 text-lg font-semibold">₹{fabricCost.toLocaleString('en-IN')}</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[#E7D7A0]">Stitching</p>
                <p className="mt-2 text-lg font-semibold">
                  ₹{selectedRange[0].toLocaleString('en-IN')}–₹{selectedRange[1].toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="w-full rounded-3xl bg-[#F5E7D0] py-4 text-sm font-semibold text-[#3E1F00] shadow-lg"
          >
            Find tailors in this budget →
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
