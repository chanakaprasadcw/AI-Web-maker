import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Type } from 'lucide-react';

const POPULAR_FONTS = [
  'Inter',
  'Roboto',
  'Open Sans',
  'Lato',
  'Montserrat',
  'Poppins',
  'Raleway',
  'Nunito',
  'Playfair Display',
  'Merriweather',
  'Source Sans Pro',
  'PT Sans',
  'Ubuntu',
  'Oswald',
  'Crimson Text',
];

const FONT_SIZES = ['small', 'medium', 'large', 'extra-large'];

export default function FontsForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const fonts = data.fonts || { headingFont: 'Montserrat', bodyFont: 'Inter', fontSize: 'medium' };

  const updateFonts = (field: string, value: string) => {
    onUpdate({
      fonts: { ...fonts, [field]: value },
    });
  };

  const getFontSizePx = (size: string) => {
    switch (size) {
      case 'small': return '14px';
      case 'medium': return '16px';
      case 'large': return '18px';
      case 'extra-large': return '20px';
      default: return '16px';
    }
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex items-center gap-2">
        <Type size={24} className="text-teal-400" />
        <div>
          <h2 className="text-xl font-semibold text-white">Typography Settings</h2>
          <p className="text-sm text-gray-400 mt-1">Customize fonts for your portfolio</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Heading Font */}
        <div>
          <label className="text-sm font-medium text-white mb-2 block">
            Heading Font:
          </label>
          <select
            value={fonts.headingFont || 'Montserrat'}
            onChange={(e) => updateFonts('headingFont', e.target.value)}
            className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
          >
            {POPULAR_FONTS.map((font) => (
              <option key={font} value={font} style={{ fontFamily: font }}>
                {font}
              </option>
            ))}
          </select>
        </div>

        {/* Body Font */}
        <div>
          <label className="text-sm font-medium text-white mb-2 block">
            Body Font:
          </label>
          <select
            value={fonts.bodyFont || 'Inter'}
            onChange={(e) => updateFonts('bodyFont', e.target.value)}
            className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
          >
            {POPULAR_FONTS.map((font) => (
              <option key={font} value={font} style={{ fontFamily: font }}>
                {font}
              </option>
            ))}
          </select>
        </div>

        {/* Font Size */}
        <div>
          <label className="text-sm font-medium text-white mb-2 block">
            Base Font Size:
          </label>
          <div className="grid grid-cols-4 gap-2">
            {FONT_SIZES.map((size) => (
              <button
                key={size}
                onClick={() => updateFonts('fontSize', size)}
                className={`px-4 py-3 rounded-lg border transition-colors capitalize ${
                  fonts.fontSize === size
                    ? 'bg-teal-600 border-teal-500 text-white'
                    : 'bg-[#0f1419] border-gray-700 text-gray-300 hover:border-teal-500'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Selected: {getFontSizePx(fonts.fontSize || 'medium')}
          </p>
        </div>

        {/* Preview */}
        <div className="p-6 bg-[#0f1419] rounded-lg border border-gray-700 space-y-4">
          <p className="text-sm text-gray-400 mb-4">Preview:</p>

          <div style={{ fontFamily: fonts.headingFont || 'Montserrat' }}>
            <h1 className="text-3xl font-bold text-white mb-2">
              This is a Heading
            </h1>
            <h2 className="text-2xl font-semibold text-white mb-2">
              This is a Subheading
            </h2>
          </div>

          <div
            style={{
              fontFamily: fonts.bodyFont || 'Inter',
              fontSize: getFontSizePx(fonts.fontSize || 'medium')
            }}
          >
            <p className="text-gray-300">
              This is body text. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Your portfolio content will use this font and size.
            </p>
          </div>
        </div>

        <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <p className="text-sm text-blue-300">
            <strong>💡 Tip:</strong> All fonts are loaded from Google Fonts and will work on any device.
          </p>
        </div>
      </div>
    </div>
  );
}
