import React from 'react';
import { PortfolioData } from '@/types/portfolio';

interface PersonalDetailsFormProps {
  data: Partial<PortfolioData>;
  onUpdate: (data: Partial<PortfolioData>) => void;
}

export default function PersonalDetailsForm({ data, onUpdate }: PersonalDetailsFormProps) {
  const handleFieldChange = (field: keyof PortfolioData, value: any) => {
    onUpdate({ [field]: value });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <h2 className="text-xl font-semibold text-white mb-4">Personal Details</h2>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="text-sm font-medium text-white mb-2 block">Email:</label>
          <input
            type="email"
            value={data.email || ''}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
            placeholder="your.email@example.com"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-white mb-2 block">Phone:</label>
          <input
            type="tel"
            value={data.phone || ''}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
            placeholder="+1 (234) 567-8900"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-white mb-2 block">Location:</label>
          <input
            type="text"
            value={data.location || ''}
            onChange={(e) => handleFieldChange('location', e.target.value)}
            className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
            placeholder="City, Country"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-white mb-2 block">Website:</label>
          <input
            type="url"
            value={data.website || ''}
            onChange={(e) => handleFieldChange('website', e.target.value)}
            className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
            placeholder="https://example.com"
          />
        </div>

        <div className="col-span-2">
          <label className="text-sm font-medium text-white mb-2 block">Date of Birth:</label>
          <input
            type="date"
            value={data.dateOfBirth || ''}
            onChange={(e) => handleFieldChange('dateOfBirth', e.target.value)}
            className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
          />
        </div>
      </div>
    </div>
  );
}
