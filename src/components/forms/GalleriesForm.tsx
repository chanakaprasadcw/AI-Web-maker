import React from 'react';
import { PortfolioData } from '@/types/portfolio';

export default function GalleriesForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6">
      <h2 className="text-xl font-semibold text-white mb-4">Galleries</h2>
      <p className="text-gray-400">Add image galleries to showcase your work.</p>
    </div>
  );
}
