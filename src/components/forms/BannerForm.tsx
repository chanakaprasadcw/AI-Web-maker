import React from 'react';
import { PortfolioData } from '@/types/portfolio';

export default function BannerForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const banner = data.banner || { enabled: false, backgroundColor: '#1e40af', textColor: '#ffffff', message: '' };

  const updateBanner = (field: string, value: string | boolean) => {
    onUpdate({
      banner: { ...banner, [field]: value },
    });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-2">Banner / Notification Bar</h2>
        <p className="text-sm text-gray-400">Add a top banner to your portfolio for announcements or promotions</p>
      </div>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={banner.enabled}
          onChange={(e) => updateBanner('enabled', e.target.checked)}
          className="w-5 h-5 rounded border-gray-700"
        />
        <span className="text-white">Enable Banner</span>
      </label>

      {banner.enabled && (
        <div className="space-y-4 p-4 bg-[#0f1419] rounded-lg border border-gray-700">
          <div>
            <label className="text-sm font-medium text-white mb-2 block">Banner Message:</label>
            <textarea
              value={banner.message || ''}
              onChange={(e) => updateBanner('message', e.target.value)}
              className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
              placeholder="e.g., 'New portfolio projects available! 🎉'"
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-white mb-2 block">Background Color:</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={banner.backgroundColor || '#1e40af'}
                  onChange={(e) => updateBanner('backgroundColor', e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={banner.backgroundColor || '#1e40af'}
                  onChange={(e) => updateBanner('backgroundColor', e.target.value)}
                  className="flex-1 px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                  placeholder="#1e40af"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-white mb-2 block">Text Color:</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={banner.textColor || '#ffffff'}
                  onChange={(e) => updateBanner('textColor', e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={banner.textColor || '#ffffff'}
                  onChange={(e) => updateBanner('textColor', e.target.value)}
                  className="flex-1 px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                  placeholder="#ffffff"
                />
              </div>
            </div>
          </div>

          {banner.message && (
            <div className="mt-4">
              <p className="text-sm text-gray-400 mb-2">Preview:</p>
              <div
                className="p-3 rounded-lg text-center font-medium"
                style={{
                  backgroundColor: banner.backgroundColor || '#1e40af',
                  color: banner.textColor || '#ffffff',
                }}
              >
                {banner.message}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
