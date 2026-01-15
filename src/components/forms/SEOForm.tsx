import React from 'react';
import { PortfolioData } from '@/types/portfolio';

export default function SEOForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const seo = data.seo || {};

  const handleFieldChange = (field: string, value: string) => {
    onUpdate({ seo: { ...seo, [field]: value } });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <h2 className="text-xl font-semibold text-white mb-4">SEO Settings</h2>

      <div>
        <label className="text-sm font-medium text-white mb-2 block">Meta Title:</label>
        <input
          type="text"
          value={seo.title || ''}
          onChange={(e) => handleFieldChange('title', e.target.value)}
          className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
          placeholder="Your Portfolio Title - Professional Portfolio"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-white mb-2 block">Meta Description:</label>
        <textarea
          value={seo.description || ''}
          onChange={(e) => handleFieldChange('description', e.target.value)}
          className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
          placeholder="A brief description of your portfolio for search engines"
          rows={3}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-white mb-2 block">Keywords:</label>
        <input
          type="text"
          value={seo.keywords || ''}
          onChange={(e) => handleFieldChange('keywords', e.target.value)}
          className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
          placeholder="portfolio, developer, designer, freelancer"
        />
        <p className="text-xs text-gray-500 mt-1">Separate keywords with commas</p>
      </div>
    </div>
  );
}
