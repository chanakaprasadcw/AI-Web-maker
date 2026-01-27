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
import IframesForm from './forms/IframesForm';
import BannerForm from './forms/BannerForm';
import AdvancedForm from './forms/AdvancedForm';
import FontsForm from './forms/FontsForm';
import PrivacyPolicyForm from './forms/PrivacyPolicyForm';
import TermsConditionsForm from './forms/TermsConditionsForm';
import ManageSectionForm from './forms/ManageSectionForm';
import TemplateSelectionForm from './forms/TemplateSelectionForm';
import ThemeCustomizationForm from './forms/ThemeCustomizationForm';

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
        return <TemplateSelectionForm data={data} onUpdate={onUpdate} />;
      case 'dynamic-vcard':
        return <ThemeCustomizationForm data={data} onUpdate={onUpdate} />;
      case 'iframes':
        return <IframesForm data={data} onUpdate={onUpdate} />;
      case 'banner':
        return <BannerForm data={data} onUpdate={onUpdate} />;
      case 'advanced':
        return <AdvancedForm data={data} onUpdate={onUpdate} />;
      case 'fonts':
        return <FontsForm data={data} onUpdate={onUpdate} />;
      case 'privacy-policy':
        return <PrivacyPolicyForm data={data} onUpdate={onUpdate} />;
      case 'terms-conditions':
        return <TermsConditionsForm data={data} onUpdate={onUpdate} />;
      case 'manage-section':
        return <ManageSectionForm data={data} onUpdate={onUpdate} />;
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
