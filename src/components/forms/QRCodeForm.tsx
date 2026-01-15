import React from 'react';
import { PortfolioData } from '@/types/portfolio';

export default function QRCodeForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const enabled = data.qrCodeEnabled || false;
  const style = data.qrCodeStyle || 'square';

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <h2 className="text-xl font-semibold text-white mb-4">QR Code Settings</h2>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => onUpdate({ qrCodeEnabled: e.target.checked })}
          className="w-5 h-5"
        />
        <span className="text-white">Enable QR Code on portfolio</span>
      </label>

      {enabled && (
        <div>
          <label className="text-sm font-medium text-white mb-2 block">QR Code Style:</label>
          <select
            value={style}
            onChange={(e) => onUpdate({ qrCodeStyle: e.target.value as any })}
            className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
          >
            <option value="square">Square</option>
            <option value="rounded">Rounded</option>
            <option value="dots">Dots</option>
          </select>
        </div>
      )}
    </div>
  );
}
