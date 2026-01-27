import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Shield, Sparkles } from 'lucide-react';

export default function PrivacyPolicyForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const privacyPolicy = data.privacyPolicy || '';

  const generateTemplate = () => {
    const template = `# Privacy Policy

Last updated: ${new Date().toLocaleDateString()}

## Information Collection

We collect information you provide directly to us, including:
- Name and contact information
- Email address
- Any other information you choose to provide

## Use of Information

We use the information we collect to:
- Provide, maintain, and improve our services
- Send you technical notices and support messages
- Respond to your comments and questions
- Communicate with you about products, services, and events

## Information Sharing

We do not share your personal information with third parties except as described in this privacy policy.

## Data Security

We take reasonable measures to help protect your personal information from loss, theft, misuse, and unauthorized access.

## Contact Us

If you have any questions about this Privacy Policy, please contact us at: ${data.email || 'your-email@example.com'}
`;
    onUpdate({ privacyPolicy: template });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield size={24} className="text-yellow-400" />
          <div>
            <h2 className="text-xl font-semibold text-white">Privacy Policy</h2>
            <p className="text-sm text-gray-400 mt-1">Add your privacy policy for legal compliance</p>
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
          Privacy Policy Content:
        </label>
        <textarea
          value={privacyPolicy}
          onChange={(e) => onUpdate({ privacyPolicy: e.target.value })}
          className="w-full px-4 py-3 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500 font-mono text-sm"
          placeholder="Enter your privacy policy here (supports Markdown)..."
          rows={20}
        />
        <p className="text-xs text-gray-500 mt-2">
          Supports Markdown formatting. A privacy policy page will be added to your portfolio.
        </p>
      </div>

      <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
        <p className="text-sm text-yellow-300">
          <strong>⚠️ Legal Notice:</strong> This is a basic template. Consult with a legal professional to ensure your privacy policy meets all applicable laws and regulations.
        </p>
      </div>
    </div>
  );
}
