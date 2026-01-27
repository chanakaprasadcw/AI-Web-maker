import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Palette } from 'lucide-react';

const LAYOUTS = [
  { id: 'modern', name: 'Modern', description: 'Contemporary with animations' },
  { id: 'classic', name: 'Classic', description: 'Traditional and professional' },
  { id: 'minimal', name: 'Minimal', description: 'Clean and simple' },
];

const COLOR_PRESETS = [
  { name: 'Ocean Blue', primary: '#0ea5e9', secondary: '#06b6d4' },
  { name: 'Purple Dream', primary: '#a855f7', secondary: '#ec4899' },
  { name: 'Forest Green', primary: '#10b981', secondary: '#14b8a6' },
  { name: 'Sunset Orange', primary: '#f97316', secondary: '#ef4444' },
  { name: 'Royal Purple', primary: '#8b5cf6', secondary: '#6366f1' },
  { name: 'Teal Fresh', primary: '#14b8a6', secondary: '#06b6d4' },
];

export default function ThemeCustomizationForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const theme = data.theme || {
    primaryColor: '#0ea5e9',
    secondaryColor: '#06b6d4',
    fontFamily: 'Inter',
    layout: 'modern',
  };

  const updateTheme = (field: string, value: string) => {
    onUpdate({
      theme: { ...theme, [field]: value },
    });
  };

  const applyPreset = (preset: typeof COLOR_PRESETS[0]) => {
    onUpdate({
      theme: {
        ...theme,
        primaryColor: preset.primary,
        secondaryColor: preset.secondary,
      },
    });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex items-center gap-2">
        <Palette size={24} className="text-purple-400" />
        <div>
          <h2 className="text-xl font-semibold text-white">Theme Customization</h2>
          <p className="text-sm text-gray-400 mt-1">Customize colors and layout for your portfolio</p>
        </div>
      </div>

      {/* Color Presets */}
      <div>
        <label className="text-sm font-medium text-white mb-3 block">Color Presets:</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() => applyPreset(preset)}
              className="p-3 rounded-lg border border-gray-700 hover:border-gray-600 transition-all text-left group"
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-6 h-6 rounded"
                  style={{ background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})` }}
                />
                <span className="text-sm font-medium text-white group-hover:text-purple-400 transition-colors">
                  {preset.name}
                </span>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 h-2 rounded" style={{ backgroundColor: preset.primary }} />
                <div className="flex-1 h-2 rounded" style={{ backgroundColor: preset.secondary }} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Colors */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-white mb-2 block">Primary Color:</label>
          <div className="flex gap-2">
            <input
              type="color"
              value={theme.primaryColor || '#0ea5e9'}
              onChange={(e) => updateTheme('primaryColor', e.target.value)}
              className="w-14 h-12 rounded cursor-pointer border border-gray-700"
            />
            <input
              type="text"
              value={theme.primaryColor || '#0ea5e9'}
              onChange={(e) => updateTheme('primaryColor', e.target.value)}
              className="flex-1 px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500 font-mono"
              placeholder="#0ea5e9"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-white mb-2 block">Secondary Color:</label>
          <div className="flex gap-2">
            <input
              type="color"
              value={theme.secondaryColor || '#06b6d4'}
              onChange={(e) => updateTheme('secondaryColor', e.target.value)}
              className="w-14 h-12 rounded cursor-pointer border border-gray-700"
            />
            <input
              type="text"
              value={theme.secondaryColor || '#06b6d4'}
              onChange={(e) => updateTheme('secondaryColor', e.target.value)}
              className="flex-1 px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500 font-mono"
              placeholder="#06b6d4"
            />
          </div>
        </div>
      </div>

      {/* Layout Style */}
      <div>
        <label className="text-sm font-medium text-white mb-3 block">Layout Style:</label>
        <div className="grid grid-cols-3 gap-3">
          {LAYOUTS.map((layout) => (
            <button
              key={layout.id}
              onClick={() => updateTheme('layout', layout.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                theme.layout === layout.id
                  ? 'border-purple-500 bg-purple-500/10'
                  : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              <h3 className="text-white font-semibold mb-1">{layout.name}</h3>
              <p className="text-xs text-gray-400">{layout.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div className="p-6 bg-[#0f1419] rounded-lg border border-gray-700">
        <p className="text-sm text-gray-400 mb-4">Color Preview:</p>
        <div className="space-y-4">
          <div
            className="h-24 rounded-lg flex items-center justify-center text-white font-bold text-lg"
            style={{
              background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
            }}
          >
            {data.vcardName || 'Your Portfolio'}
          </div>
          <div className="flex gap-3">
            <button
              className="flex-1 py-3 rounded-lg text-white font-semibold"
              style={{ backgroundColor: theme.primaryColor }}
            >
              Primary Button
            </button>
            <button
              className="flex-1 py-3 rounded-lg text-white font-semibold"
              style={{ backgroundColor: theme.secondaryColor }}
            >
              Secondary Button
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
        <p className="text-sm text-blue-300">
          <strong>💡 Tip:</strong> Choose colors that represent your brand and create good contrast for readability.
        </p>
      </div>
    </div>
  );
}
