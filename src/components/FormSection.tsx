import React from 'react';
import { PortfolioData, SectionType } from '@/types/portfolio';
import BasicDetailsForm from './forms/BasicDetailsForm';
import PersonalDetailsForm from './forms/PersonalDetailsForm';
import ServicesForm from './forms/ServicesForm';
import ProductsForm from './forms/ProductsForm';
import GalleriesForm from './forms/GalleriesForm';
import BlogsForm from './forms/BlogsForm';
import TestimonialsForm from './forms/TestimonialsForm';
import BusinessHoursForm from './forms/BusinessHoursForm';
import SocialLinksForm from './forms/SocialLinksForm';
import SEOForm from './forms/SEOForm';
import AppointmentsForm from './forms/AppointmentsForm';
import CustomLinksForm from './forms/CustomLinksForm';
import QRCodeForm from './forms/QRCodeForm';

interface FormSectionProps {
  section: SectionType;
  data: Partial<PortfolioData>;
  onUpdate: (data: Partial<PortfolioData>) => void;
}

export default function FormSection({ section, data, onUpdate }: FormSectionProps) {
  const renderForm = () => {
    switch (section) {
      case 'basic-details':
        return <BasicDetailsForm data={data} onUpdate={onUpdate} />;
      case 'personal-details':
        return <PersonalDetailsForm data={data} onUpdate={onUpdate} />;
      case 'services':
        return <ServicesForm data={data} onUpdate={onUpdate} />;
      case 'products':
        return <ProductsForm data={data} onUpdate={onUpdate} />;
      case 'galleries':
        return <GalleriesForm data={data} onUpdate={onUpdate} />;
      case 'blogs':
        return <BlogsForm data={data} onUpdate={onUpdate} />;
      case 'testimonials':
        return <TestimonialsForm data={data} onUpdate={onUpdate} />;
      case 'business-hours':
        return <BusinessHoursForm data={data} onUpdate={onUpdate} />;
      case 'social-links':
        return <SocialLinksForm data={data} onUpdate={onUpdate} />;
      case 'custom-links':
        return <CustomLinksForm data={data} onUpdate={onUpdate} />;
      case 'seo':
        return <SEOForm data={data} onUpdate={onUpdate} />;
      case 'appointments':
        return <AppointmentsForm data={data} onUpdate={onUpdate} />;
      case 'qr-code':
        return <QRCodeForm data={data} onUpdate={onUpdate} />;
      case 'vcard-templates':
        return (
          <div className="bg-[#1a1f2e] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">vCard Templates</h2>
            <p className="text-gray-400">Choose from pre-designed vCard templates. This feature will be available in the generated portfolio.</p>
          </div>
        );
      case 'dynamic-vcard':
        return (
          <div className="bg-[#1a1f2e] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Dynamic vCard</h2>
            <p className="text-gray-400">Enable dynamic vCard functionality for real-time updates. This will be configured in the generated portfolio.</p>
          </div>
        );
      case 'iframes':
        return (
          <div className="bg-[#1a1f2e] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Embed iFrames</h2>
            <p className="text-gray-400">Add custom iFrame embeds to your portfolio (e.g., videos, maps, external content).</p>
          </div>
        );
      case 'banner':
        return (
          <div className="bg-[#1a1f2e] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Banner Settings</h2>
            <p className="text-gray-400">Customize your portfolio banner and header settings.</p>
          </div>
        );
      case 'advanced':
        return (
          <div className="bg-[#1a1f2e] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Advanced Settings</h2>
            <p className="text-gray-400">Configure advanced features like custom CSS, JavaScript, and analytics.</p>
          </div>
        );
      case 'fonts':
        return (
          <div className="bg-[#1a1f2e] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Font Settings</h2>
            <p className="text-gray-400">Choose custom fonts for your portfolio website.</p>
          </div>
        );
      case 'privacy-policy':
        return (
          <div className="bg-[#1a1f2e] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Privacy Policy</h2>
            <p className="text-gray-400">Add your privacy policy to the portfolio.</p>
          </div>
        );
      case 'terms-conditions':
        return (
          <div className="bg-[#1a1f2e] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Terms & Conditions</h2>
            <p className="text-gray-400">Add your terms and conditions to the portfolio.</p>
          </div>
        );
      case 'manage-section':
        return (
          <div className="bg-[#1a1f2e] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Manage Sections</h2>
            <p className="text-gray-400">Enable or disable sections to appear in your portfolio.</p>
          </div>
        );
      default:
        return (
          <div className="bg-[#1a1f2e] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Coming Soon</h2>
            <p className="text-gray-400">This section is under development.</p>
          </div>
        );
    }
  };

  return <div className="w-full">{renderForm()}</div>;
}
