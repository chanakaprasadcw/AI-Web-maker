import React from 'react';
import { PortfolioData } from '@/types/portfolio';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function BusinessHoursForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const businessHours = data.businessHours || DAYS.map(day => ({ day, open: '09:00', close: '17:00', closed: false }));

  const updateHours = (index: number, field: string, value: string | boolean) => {
    const newHours = [...businessHours];
    newHours[index] = { ...newHours[index], [field]: value };
    onUpdate({ businessHours: newHours });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <h2 className="text-xl font-semibold text-white mb-4">Business Hours</h2>
      <div className="space-y-3">
        {businessHours.map((hours, index) => (
          <div key={hours.day} className="flex items-center gap-4 p-4 bg-[#0f1419] rounded-lg">
            <div className="w-32 text-white font-medium">{hours.day}</div>
            <input
              type="time"
              value={hours.open}
              onChange={(e) => updateHours(index, 'open', e.target.value)}
              disabled={hours.closed}
              className="px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500 disabled:opacity-50"
            />
            <span className="text-gray-400">to</span>
            <input
              type="time"
              value={hours.close}
              onChange={(e) => updateHours(index, 'close', e.target.value)}
              disabled={hours.closed}
              className="px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500 disabled:opacity-50"
            />
            <label className="flex items-center gap-2 ml-auto">
              <input
                type="checkbox"
                checked={hours.closed}
                onChange={(e) => updateHours(index, 'closed', e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-gray-400">Closed</span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
