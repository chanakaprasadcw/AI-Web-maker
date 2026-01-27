import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Plus, Trash2 } from 'lucide-react';

export default function IframesForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const iframes = data.iframes || [];

  const addIframe = () => {
    onUpdate({
      iframes: [...iframes, { title: '', url: '', height: '400px' }],
    });
  };

  const removeIframe = (index: number) => {
    onUpdate({ iframes: iframes.filter((_, i) => i !== index) });
  };

  const updateIframe = (index: number, field: string, value: string) => {
    const newIframes = [...iframes];
    newIframes[index] = { ...newIframes[index], [field]: value };
    onUpdate({ iframes: newIframes });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-white">iFrames</h2>
          <p className="text-sm text-gray-400 mt-1">Embed external content (videos, maps, widgets)</p>
        </div>
        <button
          onClick={addIframe}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg text-white transition-colors"
        >
          <Plus size={18} />
          Add iFrame
        </button>
      </div>

      {iframes.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-400 mb-4">No iFrames added yet.</p>
          <div className="text-sm text-gray-500 space-y-2">
            <p>Examples of what you can embed:</p>
            <ul className="list-disc list-inside">
              <li>YouTube/Vimeo videos</li>
              <li>Google Maps</li>
              <li>CodePen demos</li>
              <li>Calendar widgets</li>
              <li>Custom web apps</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {iframes.map((iframe, index) => (
            <div key={index} className="p-4 bg-[#0f1419] rounded-lg border border-gray-700 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="text-white font-medium">iFrame {index + 1}</h3>
                <button
                  onClick={() => removeIframe(index)}
                  className="p-1 text-red-400 hover:text-red-300"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <input
                type="text"
                value={iframe.title}
                onChange={(e) => updateIframe(index, 'title', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="Title (e.g., 'Demo Video', 'Office Location')"
              />

              <input
                type="url"
                value={iframe.url}
                onChange={(e) => updateIframe(index, 'url', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="Embed URL (e.g., https://www.youtube.com/embed/...)"
              />

              <input
                type="text"
                value={iframe.height || '400px'}
                onChange={(e) => updateIframe(index, 'height', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="Height (e.g., 400px, 500px)"
              />

              {iframe.url && (
                <div className="border border-gray-700 rounded-lg overflow-hidden">
                  <div className="bg-[#0a0f14] p-2 text-xs text-gray-400">Preview:</div>
                  <iframe
                    src={iframe.url}
                    title={iframe.title || `iFrame ${index + 1}`}
                    className="w-full"
                    style={{ height: iframe.height || '400px' }}
                    allowFullScreen
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
