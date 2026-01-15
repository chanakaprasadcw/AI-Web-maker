import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { FileCheck, Sparkles } from 'lucide-react';

export default function TermsConditionsForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const termsConditions = data.termsConditions || '';

  const generateTemplate = () => {
    const template = `# Terms and Conditions

Last updated: ${new Date().toLocaleDateString()}

## Agreement to Terms

By accessing this portfolio website, you agree to be bound by these Terms and Conditions.

## Intellectual Property Rights

Unless otherwise stated, ${data.vcardName || 'the portfolio owner'} owns the intellectual property rights for all material on this portfolio.

## Use License

Permission is granted to temporarily view the materials on this website for personal, non-commercial use only.

This is the grant of a license, not a transfer of title, and under this license you may not:
- Modify or copy the materials
- Use the materials for any commercial purpose
- Attempt to decompile or reverse engineer any software contained on the website
- Remove any copyright or other proprietary notations from the materials

## Disclaimer

The materials on this portfolio website are provided on an 'as is' basis. ${data.vcardName || 'The portfolio owner'} makes no warranties, expressed or implied.

## Limitations

In no event shall ${data.vcardName || 'the portfolio owner'} be liable for any damages arising out of the use or inability to use the materials on this website.

## Contact Information

For any questions regarding these terms and conditions, please contact: ${data.email || 'your-email@example.com'}
`;
    onUpdate({ termsConditions: template });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileCheck size={24} className="text-red-400" />
          <div>
            <h2 className="text-xl font-semibold text-white">Terms & Conditions</h2>
            <p className="text-sm text-gray-400 mt-1">Define the terms of use for your portfolio</p>
          </div>
        </div>
        <button
          onClick={generateTemplate}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white text-sm transition-colors"
        >
          <Sparkles size={16} />
          Generate Template
        </button>
      </div>

      <div>
        <label className="text-sm font-medium text-white mb-2 block">
          Terms & Conditions Content:
        </label>
        <textarea
          value={termsConditions}
          onChange={(e) => onUpdate({ termsConditions: e.target.value })}
          className="w-full px-4 py-3 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500 font-mono text-sm"
          placeholder="Enter your terms and conditions here (supports Markdown)..."
          rows={20}
        />
        <p className="text-xs text-gray-500 mt-2">
          Supports Markdown formatting. A terms & conditions page will be added to your portfolio.
        </p>
      </div>

      <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
        <p className="text-sm text-yellow-300">
          <strong>⚠️ Legal Notice:</strong> This is a basic template. Consult with a legal professional to ensure your terms and conditions meet all applicable laws and regulations.
        </p>
      </div>
    </div>
  );
}
