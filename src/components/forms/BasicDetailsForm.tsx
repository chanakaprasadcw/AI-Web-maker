import React, { useState } from 'react';
import { PortfolioData } from '@/types/portfolio';
import RichTextEditor from '../ui/RichTextEditor';
import ImageUpload from '../ui/ImageUpload';
import { RefreshCw, Info } from 'lucide-react';

interface BasicDetailsFormProps {
  data: Partial<PortfolioData>;
  onUpdate: (data: Partial<PortfolioData>) => void;
}

export default function BasicDetailsForm({ data, onUpdate }: BasicDetailsFormProps) {
  const [activeTab, setActiveTab] = useState<'basic' | 'personal' | 'other'>('basic');

  const handleFieldChange = (field: keyof PortfolioData, value: any) => {
    onUpdate({ [field]: value });
  };

  const generateRandomAlias = () => {
    const randomString = Math.random().toString(36).substring(2, 15);
    handleFieldChange('urlAlias', randomString);
  };

  const generateDescriptionWithAI = async () => {
    if (!data.vcardName || !data.occupation) {
      alert('Please fill in vCard Name and Occupation first');
      return;
    }

    const generatedDescription = `${data.vcardName}, ${data.occupation}. Passionate professional dedicated to excellence and innovation.`;
    handleFieldChange('description', generatedDescription);
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-700">
        <button
          onClick={() => setActiveTab('basic')}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === 'basic'
              ? 'text-teal-400 border-b-2 border-teal-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Basic Details
        </button>
        <button
          onClick={() => setActiveTab('personal')}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === 'personal'
              ? 'text-teal-400 border-b-2 border-teal-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Personal Details
        </button>
        <button
          onClick={() => setActiveTab('other')}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === 'other'
              ? 'text-teal-400 border-b-2 border-teal-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Other Configurations
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* URL Alias */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-white mb-2">
            URL Alias:
            <Info size={16} className="text-gray-400" />
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={data.urlAlias || ''}
              onChange={(e) => handleFieldChange('urlAlias', e.target.value)}
              className="flex-1 px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
              placeholder="lahirugayashan"
            />
            <button
              onClick={generateRandomAlias}
              className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              title="Generate random alias"
            >
              <RefreshCw size={20} className="text-white" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* vCard Name */}
          <div>
            <label className="text-sm font-medium text-white mb-2 flex items-center gap-1">
              vCard Name:
              <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={data.vcardName || ''}
              onChange={(e) => handleFieldChange('vcardName', e.target.value)}
              className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
              placeholder="Lahiru Gayashan"
              required
            />
          </div>

          {/* Occupation */}
          <div>
            <label className="text-sm font-medium text-white mb-2 block">
              Occupation:
            </label>
            <input
              type="text"
              value={data.occupation || ''}
              onChange={(e) => handleFieldChange('occupation', e.target.value)}
              className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
              placeholder="CEO and Founder"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-sm font-medium text-white mb-2 block">
            Description:
          </label>
          <div className="bg-[#0f1419] border border-gray-700 rounded-lg overflow-hidden">
            <RichTextEditor
              content={data.description || ''}
              onChange={(content) => handleFieldChange('description', content)}
            />
          </div>
          <button
            onClick={generateDescriptionWithAI}
            className="mt-2 text-sm text-teal-400 hover:text-teal-300 flex items-center gap-1"
          >
            <Zap size={16} />
            Generate Description with AI
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Cover Type */}
          <div>
            <label className="text-sm font-medium text-white mb-2 block">
              Cover Type:
            </label>
            <select
              value={data.coverType || 'image'}
              onChange={(e) => handleFieldChange('coverType', e.target.value as 'image' | 'video' | 'color')}
              className="w-full px-4 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
              <option value="color">Color</option>
            </select>
          </div>

          {/* Profile Image */}
          <div>
            <label className="text-sm font-medium text-white mb-2 flex items-center gap-1">
              Profile Image:
              <Info size={16} className="text-gray-400" />
            </label>
            <ImageUpload
              label="Profile Image"
              value={data.profileImage}
              onChange={(file) => handleFieldChange('profileImage', file)}
              accept="image/png, image/jpg, image/jpeg"
            />
          </div>
        </div>

        {/* Cover Image */}
        <div>
          <label className="text-sm font-medium text-white mb-2 flex items-center gap-1">
            Cover Image:
            <Info size={16} className="text-gray-400" />
          </label>
          <ImageUpload
            label="Cover Image"
            value={data.coverImage}
            onChange={(file) => handleFieldChange('coverImage', file)}
            accept="image/png, image/jpg, image/jpeg"
          />
          <p className="text-xs text-gray-500 mt-1">
            Allowed file types: png, jpg, jpeg.
          </p>
        </div>

        {/* Favicon Image */}
        <div>
          <label className="text-sm font-medium text-white mb-2 flex items-center gap-1">
            Favicon Image:
            <Info size={16} className="text-gray-400" />
          </label>
          <ImageUpload
            label="Favicon Image"
            value={data.faviconImage}
            onChange={(file) => handleFieldChange('faviconImage', file)}
            accept="image/png, image/jpg, image/jpeg"
          />
          <p className="text-xs text-gray-500 mt-1">
            Allowed file types: png, jpg, jpeg.
          </p>
        </div>
      </div>
    </div>
  );
}

// Add Zap icon import
import { Zap } from 'lucide-react';
