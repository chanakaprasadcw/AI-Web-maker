import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Eye, EyeOff } from 'lucide-react';

const AVAILABLE_SECTIONS = [
  { id: 'about', label: 'About Me', description: 'Personal introduction and bio' },
  { id: 'services', label: 'Services', description: 'Services you offer' },
  { id: 'products', label: 'Products', description: 'Products showcase' },
  { id: 'galleries', label: 'Galleries', description: 'Image galleries' },
  { id: 'blogs', label: 'Blog', description: 'Blog posts and articles' },
  { id: 'testimonials', label: 'Testimonials', description: 'Client testimonials' },
  { id: 'business-hours', label: 'Business Hours', description: 'Your working hours' },
  { id: 'contact', label: 'Contact Form', description: 'Contact form for inquiries' },
  { id: 'social-links', label: 'Social Links', description: 'Social media links' },
  { id: 'custom-links', label: 'Custom Links', description: 'Additional custom links' },
  { id: 'iframes', label: 'Embedded Content', description: 'iFrame embeds' },
  { id: 'appointments', label: 'Appointments', description: 'Appointment booking' },
];

export default function ManageSectionForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const enabledSections = data.enabledSections || AVAILABLE_SECTIONS.map(s => s.id);

  const toggleSection = (sectionId: string) => {
    const newEnabledSections = enabledSections.includes(sectionId)
      ? enabledSections.filter(id => id !== sectionId)
      : [...enabledSections, sectionId];

    onUpdate({ enabledSections: newEnabledSections });
  };

  const enableAll = () => {
    onUpdate({ enabledSections: AVAILABLE_SECTIONS.map(s => s.id) });
  };

  const disableAll = () => {
    onUpdate({ enabledSections: [] });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Manage Sections</h2>
          <p className="text-sm text-gray-400 mt-1">
            Enable or disable sections to appear in your portfolio
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={enableAll}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white text-sm transition-colors"
          >
            Enable All
          </button>
          <button
            onClick={disableAll}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-white text-sm transition-colors"
          >
            Disable All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {AVAILABLE_SECTIONS.map((section) => {
          const isEnabled = enabledSections.includes(section.id);

          return (
            <div
              key={section.id}
              className={`p-4 rounded-lg border transition-all cursor-pointer ${
                isEnabled
                  ? 'bg-teal-600/10 border-teal-500/50 hover:bg-teal-600/20'
                  : 'bg-[#0f1419] border-gray-700 hover:border-gray-600'
              }`}
              onClick={() => toggleSection(section.id)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h3 className="text-white font-medium mb-1">{section.label}</h3>
                  <p className="text-sm text-gray-400">{section.description}</p>
                </div>
                <div className="mt-1">
                  {isEnabled ? (
                    <Eye size={20} className="text-teal-400" />
                  ) : (
                    <EyeOff size={20} className="text-gray-500" />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between p-4 bg-[#0f1419] rounded-lg border border-gray-700">
        <div>
          <p className="text-white font-medium">
            {enabledSections.length} of {AVAILABLE_SECTIONS.length} sections enabled
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Disabled sections won't appear in your generated portfolio
          </p>
        </div>
        <div className="text-2xl font-bold text-teal-400">
          {Math.round((enabledSections.length / AVAILABLE_SECTIONS.length) * 100)}%
        </div>
      </div>

      <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
        <p className="text-sm text-blue-300">
          <strong>💡 Tip:</strong> Only enable sections that you have content for. Empty sections will be automatically hidden by the AI.
        </p>
      </div>
    </div>
  );
}
