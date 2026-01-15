import React from 'react';
import { PortfolioData } from '@/types/portfolio';

export default function AppointmentsForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const enabled = data.appointmentsEnabled || false;

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <h2 className="text-xl font-semibold text-white mb-4">Appointment Settings</h2>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => onUpdate({ appointmentsEnabled: e.target.checked })}
          className="w-5 h-5"
        />
        <span className="text-white">Enable appointment booking on portfolio</span>
      </label>

      {enabled && (
        <p className="text-gray-400 mt-4">
          Appointment booking will be integrated into your portfolio website. Visitors can schedule meetings with you directly.
        </p>
      )}
    </div>
  );
}
