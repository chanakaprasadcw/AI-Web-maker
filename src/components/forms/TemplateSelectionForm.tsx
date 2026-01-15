import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Check } from 'lucide-react';

const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary design with bold typography and smooth animations',
    features: ['Gradient backgrounds', 'Smooth scrolling', 'Animated sections', 'Card layouts'],
    preview: '/templates/modern.jpg',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Timeless professional design with traditional layouts and typography',
    features: ['Traditional layout', 'Professional typography', 'Clean sections', 'Elegant design'],
    preview: '/templates/classic.jpg',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Minimalist design focusing on content with lots of white space',
    features: ['Lots of whitespace', 'Simple typography', 'Clean lines', 'Content-focused'],
    preview: '/templates/minimal.jpg',
    color: 'from-gray-500 to-gray-700'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold and artistic design with unique layouts and vibrant colors',
    features: ['Unique layouts', 'Vibrant colors', 'Creative sections', 'Bold typography'],
    preview: '/templates/creative.jpg',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Professional business design with structured layouts and formal tone',
    features: ['Structured layout', 'Professional tone', 'Business-focused', 'Formal design'],
    preview: '/templates/corporate.jpg',
    color: 'from-teal-500 to-green-500'
  },
];

export default function TemplateSelectionForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const selectedTemplate = data.template || 'modern';

  const selectTemplate = (templateId: string) => {
    onUpdate({ template: templateId as any });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-2">Choose a Template</h2>
        <p className="text-sm text-gray-400">
          Select a design template for your portfolio. The AI will generate your website based on this template style.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TEMPLATES.map((template) => {
          const isSelected = selectedTemplate === template.id;

          return (
            <div
              key={template.id}
              onClick={() => selectTemplate(template.id)}
              className={`relative rounded-lg border-2 overflow-hidden cursor-pointer transition-all ${
                isSelected
                  ? 'border-teal-500 shadow-lg shadow-teal-500/20'
                  : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              {/* Preview/Gradient */}
              <div className={`h-32 bg-gradient-to-br ${template.color} relative`}>
                {isSelected && (
                  <div className="absolute top-2 right-2 w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                    <Check size={20} className="text-white" />
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                  <h3 className="text-white font-bold text-lg">{template.name}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 bg-[#0f1419] space-y-3">
                <p className="text-sm text-gray-300">{template.description}</p>

                <div className="space-y-1">
                  <p className="text-xs font-medium text-gray-400 uppercase">Features:</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    {template.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-teal-400 rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
        <p className="text-sm text-blue-300">
          <strong>💡 Tip:</strong> You can switch templates anytime. The AI will adapt your content to match the selected template style.
        </p>
      </div>
    </div>
  );
}
