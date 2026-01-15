import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Code, BarChart } from 'lucide-react';

export default function AdvancedForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const advanced = data.advanced || {};

  const updateAdvanced = (field: string, value: string) => {
    onUpdate({
      advanced: { ...advanced, [field]: value },
    });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-2">Advanced Settings</h2>
        <p className="text-sm text-gray-400">Add custom code and analytics tracking</p>
      </div>

      <div className="space-y-6">
        {/* Custom CSS */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Code size={18} className="text-teal-400" />
            <label className="text-sm font-medium text-white">Custom CSS:</label>
          </div>
          <p className="text-xs text-gray-400 mb-2">
            Add custom CSS to override default styles (advanced users only)
          </p>
          <textarea
            value={advanced.customCSS || ''}
            onChange={(e) => updateAdvanced('customCSS', e.target.value)}
            className="w-full px-4 py-3 bg-[#0f1419] border border-gray-700 rounded-lg text-white font-mono text-sm focus:outline-none focus:border-teal-500"
            placeholder=".custom-class {&#10;  color: #your-color;&#10;  font-size: 16px;&#10;}"
            rows={8}
          />
        </div>

        {/* Custom JavaScript */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Code size={18} className="text-teal-400" />
            <label className="text-sm font-medium text-white">Custom JavaScript:</label>
          </div>
          <p className="text-xs text-gray-400 mb-2">
            Add custom JavaScript for advanced functionality (use with caution)
          </p>
          <textarea
            value={advanced.customJS || ''}
            onChange={(e) => updateAdvanced('customJS', e.target.value)}
            className="w-full px-4 py-3 bg-[#0f1419] border border-gray-700 rounded-lg text-white font-mono text-sm focus:outline-none focus:border-teal-500"
            placeholder="// Your custom JavaScript&#10;console.log('Portfolio loaded');"
            rows={8}
          />
        </div>

        {/* Analytics */}
        <div className="p-4 bg-[#0f1419] rounded-lg border border-gray-700 space-y-4">
          <div className="flex items-center gap-2">
            <BarChart size={18} className="text-purple-400" />
            <h3 className="text-white font-medium">Analytics & Tracking</h3>
          </div>

          <div>
            <label className="text-sm font-medium text-white mb-2 block">
              Google Analytics ID:
            </label>
            <input
              type="text"
              value={advanced.googleAnalytics || ''}
              onChange={(e) => updateAdvanced('googleAnalytics', e.target.value)}
              className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
              placeholder="G-XXXXXXXXXX or UA-XXXXXXXXX"
            />
            <p className="text-xs text-gray-500 mt-1">
              Track visitor analytics with Google Analytics
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-white mb-2 block">
              Facebook Pixel ID:
            </label>
            <input
              type="text"
              value={advanced.facebookPixel || ''}
              onChange={(e) => updateAdvanced('facebookPixel', e.target.value)}
              className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
              placeholder="Your Facebook Pixel ID"
            />
            <p className="text-xs text-gray-500 mt-1">
              Track conversions and retargeting with Facebook Pixel
            </p>
          </div>
        </div>

        <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
          <p className="text-sm text-yellow-300">
            <strong>⚠️ Warning:</strong> Custom code can affect your portfolio's functionality. Only use if you know what you're doing.
          </p>
        </div>
      </div>
    </div>
  );
}
