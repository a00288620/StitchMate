import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';

export default function Orders() {
  const [orders] = useState([
    {
      id: 'ORD-001',
      garmentName: 'Silk Saree',
      tailorName: 'Rajesh Kumar',
      status: 'In Progress',
      date: '2024-11-15',
      steps: [
        { name: 'Confirmed', completed: true },
        { name: 'Stitching', completed: true },
        { name: 'Ready', completed: false },
        { name: 'Delivered', completed: false }
      ]
    },
    {
      id: 'ORD-002',
      garmentName: 'Designer Lehenga',
      tailorName: 'Priya Sharma',
      status: 'Ready',
      date: '2024-11-10',
      steps: [
        { name: 'Confirmed', completed: true },
        { name: 'Stitching', completed: true },
        { name: 'Ready', completed: true },
        { name: 'Delivered', completed: false }
      ]
    }
  ]);

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-24">
      <div className="p-4 pt-6">
        {/* Header */}
        <h1 className="text-3xl font-bold text-[#3E1F00] mb-6">My Orders</h1>

        {/* Orders List */}
        {orders.length > 0 ? (
          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-lg p-5 shadow-md border-l-4 border-[#D4AF37]"
              >
                {/* Order Header */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-xs text-gray-500 font-semibold">
                      Order ID: {order.id}
                    </p>
                    <h3 className="text-lg font-bold text-[#3E1F00] mt-1">
                      {order.garmentName}
                    </h3>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      order.status === 'Ready'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-[#D4AF37]'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Tailor and Date */}
                <p className="text-sm text-gray-600 mb-4">
                  Tailor: <span className="font-semibold text-[#3E1F00]">{order.tailorName}</span>
                </p>

                {/* Progress Steps */}
                <div className="relative">
                  <div className="flex justify-between">
                    {order.steps.map((step, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            step.completed
                              ? 'bg-[#D4AF37] text-[#3E1F00]'
                              : 'bg-gray-200 text-gray-500'
                          }`}
                        >
                          {step.completed ? '✓' : '○'}
                        </div>
                        <p
                          className={`text-xs mt-2 text-center font-semibold ${
                            step.completed ? 'text-[#D4AF37]' : 'text-gray-400'
                          }`}
                        >
                          {step.name}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Progress Line */}
                  <div className="absolute top-3.5 left-0 right-0 h-0.5 bg-gray-200 -z-10">
                    <div
                      className="h-full bg-[#D4AF37] transition-all"
                      style={{
                        width: `${
                          (order.steps.filter((s) => s.completed).length /
                            order.steps.length) *
                          100
                        }%`
                      }}
                    ></div>
                  </div>
                </div>

                {/* Order Date */}
                <p className="text-xs text-gray-500 mt-4">
                  Ordered on {new Date(order.date).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-3xl mb-3">📦</p>
            <p className="text-lg font-semibold text-[#3E1F00] mb-2">No Orders Yet</p>
            <p className="text-gray-600">
              Start exploring tailors and book your first order!
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
