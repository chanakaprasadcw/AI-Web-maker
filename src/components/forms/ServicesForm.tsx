import React, { useState } from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Plus, Trash2 } from 'lucide-react';

interface ServicesFormProps {
  data: Partial<PortfolioData>;
  onUpdate: (data: Partial<PortfolioData>) => void;
}

export default function ServicesForm({ data, onUpdate }: ServicesFormProps) {
  const services = data.services || [];

  const addService = () => {
    onUpdate({
      services: [...services, { title: '', description: '', icon: '' }],
    });
  };

  const removeService = (index: number) => {
    const newServices = services.filter((_, i) => i !== index);
    onUpdate({ services: newServices });
  };

  const updateService = (index: number, field: string, value: string) => {
    const newServices = [...services];
    newServices[index] = { ...newServices[index], [field]: value };
    onUpdate({ services: newServices });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Services</h2>
        <button
          onClick={addService}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg text-white transition-colors"
        >
          <Plus size={18} />
          Add Service
        </button>
      </div>

      {services.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No services added yet. Click "Add Service" to get started.</p>
      ) : (
        <div className="space-y-4">
          {services.map((service, index) => (
            <div key={index} className="p-4 bg-[#0f1419] rounded-lg border border-gray-700 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="text-white font-medium">Service {index + 1}</h3>
                <button
                  onClick={() => removeService(index)}
                  className="p-1 text-red-400 hover:text-red-300"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <input
                type="text"
                value={service.title}
                onChange={(e) => updateService(index, 'title', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="Service Title"
              />
              <textarea
                value={service.description}
                onChange={(e) => updateService(index, 'description', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500 min-h-[100px]"
                placeholder="Service Description"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
