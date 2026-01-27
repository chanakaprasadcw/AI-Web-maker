import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Plus, Trash2 } from 'lucide-react';

export default function CustomLinksForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const customLinks = data.customLinks || [];

  const addLink = () => {
    onUpdate({
      customLinks: [...customLinks, { title: '', url: '' }],
    });
  };

  const removeLink = (index: number) => {
    onUpdate({ customLinks: customLinks.filter((_, i) => i !== index) });
  };

  const updateLink = (index: number, field: string, value: string) => {
    const newLinks = [...customLinks];
    newLinks[index] = { ...newLinks[index], [field]: value };
    onUpdate({ customLinks: newLinks });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Custom Links</h2>
        <button onClick={addLink} className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg text-white transition-colors">
          <Plus size={18} />Add Link
        </button>
      </div>

      {customLinks.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No custom links added yet.</p>
      ) : (
        <div className="space-y-3">
          {customLinks.map((link, index) => (
            <div key={index} className="flex gap-3 p-4 bg-[#0f1419] rounded-lg">
              <input
                type="text"
                value={link.title}
                onChange={(e) => updateLink(index, 'title', e.target.value)}
                className="w-1/3 px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="Link Title"
              />
              <input
                type="url"
                value={link.url}
                onChange={(e) => updateLink(index, 'url', e.target.value)}
                className="flex-1 px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="https://..."
              />
              <button onClick={() => removeLink(index)} className="p-2 text-red-400 hover:text-red-300">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
