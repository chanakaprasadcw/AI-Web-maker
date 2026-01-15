import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Plus, Trash2 } from 'lucide-react';

export default function TestimonialsForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const testimonials = data.testimonials || [];

  const addTestimonial = () => {
    onUpdate({
      testimonials: [...testimonials, { name: '', role: '', content: '', rating: 5 }],
    });
  };

  const removeTestimonial = (index: number) => {
    onUpdate({ testimonials: testimonials.filter((_, i) => i !== index) });
  };

  const updateTestimonial = (index: number, field: string, value: string | number) => {
    const newTestimonials = [...testimonials];
    newTestimonials[index] = { ...newTestimonials[index], [field]: value };
    onUpdate({ testimonials: newTestimonials });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Testimonials</h2>
        <button onClick={addTestimonial} className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg text-white transition-colors">
          <Plus size={18} />Add Testimonial
        </button>
      </div>

      {testimonials.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No testimonials yet.</p>
      ) : (
        <div className="space-y-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="p-4 bg-[#0f1419] rounded-lg border border-gray-700 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="text-white font-medium">Testimonial {index + 1}</h3>
                <button onClick={() => removeTestimonial(index)} className="p-1 text-red-400 hover:text-red-300">
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={testimonial.name}
                  onChange={(e) => updateTestimonial(index, 'name', e.target.value)}
                  className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                  placeholder="Name"
                />
                <input
                  type="text"
                  value={testimonial.role}
                  onChange={(e) => updateTestimonial(index, 'role', e.target.value)}
                  className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                  placeholder="Role/Company"
                />
              </div>
              <textarea
                value={testimonial.content}
                onChange={(e) => updateTestimonial(index, 'content', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500 min-h-[100px]"
                placeholder="Testimonial Content"
              />
              <div>
                <label className="text-sm text-gray-400">Rating: {testimonial.rating}/5</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={testimonial.rating || 5}
                  onChange={(e) => updateTestimonial(index, 'rating', parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
