'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import FormSection from '@/components/FormSection';
import LivePreview from '@/components/LivePreview';
import { PortfolioData, SectionType } from '@/types/portfolio';

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionType>('basic-details');
  const [portfolioData, setPortfolioData] = useState<Partial<PortfolioData>>({
    urlAlias: '',
    vcardName: '',
    occupation: '',
    description: '',
    coverType: 'image',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleUpdateData = (data: Partial<PortfolioData>) => {
    setPortfolioData(prev => ({ ...prev, ...data }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const formData = new FormData();
      formData.append('portfolioData', JSON.stringify(portfolioData));

      // Handle file uploads
      if (portfolioData.profileImage instanceof File) {
        formData.append('profileImage', portfolioData.profileImage);
      }
      if (portfolioData.coverImage instanceof File) {
        formData.append('coverImage', portfolioData.coverImage);
      }
      if (portfolioData.faviconImage instanceof File) {
        formData.append('faviconImage', portfolioData.faviconImage);
      }

      const response = await fetch('/api/generate', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to generate portfolio');
      }

      // Download the generated portfolio
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${portfolioData.urlAlias || 'portfolio'}.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error generating portfolio:', error);
      alert('Failed to generate portfolio. Please check your API key and try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0a0a0a]">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      <main className={`flex-1 ml-64 p-8 transition-all ${showPreview ? 'mr-[33.333vw]' : ''}`}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              AI Portfolio Website Generator
            </h1>
            <p className="text-gray-400">
              Create your professional portfolio website with AI in minutes
            </p>
          </div>

          <FormSection
            section={activeSection}
            data={portfolioData}
            onUpdate={handleUpdateData}
          />

          <div className="mt-8 flex gap-4">
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !portfolioData.vcardName || !portfolioData.urlAlias}
              className="px-6 py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              {isGenerating ? 'Generating...' : 'Generate & Download Portfolio'}
            </button>
            <button
              onClick={() => setPortfolioData({
                urlAlias: '',
                vcardName: '',
                occupation: '',
                description: '',
                coverType: 'image',
              })}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </main>

      <LivePreview
        data={portfolioData}
        isVisible={showPreview}
        onToggle={() => setShowPreview(!showPreview)}
      />
    </div>
  );
}
