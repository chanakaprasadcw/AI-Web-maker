import React from 'react';
import {
  FileText,
  User,
  CreditCard,
  Zap,
  Clock,
  QrCode,
  Briefcase,
  Package,
  Image,
  BookOpen,
  MessageSquare,
  Frame,
  Calendar,
  Globe,
  Link,
  Layout,
  Settings,
  Type,
  Search,
  Lock,
  FileCheck,
  List,
} from 'lucide-react';
import { SectionType } from '@/types/portfolio';

interface SidebarProps {
  activeSection: SectionType;
  onSectionChange: (section: SectionType) => void;
}

interface MenuItem {
  id: SectionType;
  label: string;
  icon: React.ReactNode;
  color: string;
}

const menuItems: MenuItem[] = [
  { id: 'basic-details', label: 'Basic Details', icon: <FileText size={18} />, color: 'text-teal-400' },
  { id: 'personal-details', label: 'Personal Details', icon: <User size={18} />, color: 'text-blue-400' },
  { id: 'vcard-templates', label: 'vCard Templates', icon: <CreditCard size={18} />, color: 'text-red-400' },
  { id: 'dynamic-vcard', label: 'Dynamic vCard', icon: <Zap size={18} />, color: 'text-green-400' },
  { id: 'business-hours', label: 'Business Hours', icon: <Clock size={18} />, color: 'text-yellow-400' },
  { id: 'qr-code', label: 'Customize QR Code', icon: <QrCode size={18} />, color: 'text-purple-400' },
  { id: 'services', label: 'Services', icon: <Briefcase size={18} />, color: 'text-orange-400' },
  { id: 'products', label: 'Products', icon: <Package size={18} />, color: 'text-green-400' },
  { id: 'galleries', label: 'Galleries', icon: <Image size={18} />, color: 'text-green-400' },
  { id: 'blogs', label: 'Blogs', icon: <BookOpen size={18} />, color: 'text-yellow-400' },
  { id: 'testimonials', label: 'Testimonials', icon: <MessageSquare size={18} />, color: 'text-red-400' },
  { id: 'iframes', label: 'Iframes', icon: <Frame size={18} />, color: 'text-purple-400' },
  { id: 'appointments', label: 'Appointments', icon: <Calendar size={18} />, color: 'text-green-400' },
  { id: 'social-links', label: 'Social links - Website', icon: <Globe size={18} />, color: 'text-teal-400' },
  { id: 'custom-links', label: 'Custom Links', icon: <Link size={18} />, color: 'text-green-400' },
  { id: 'banner', label: 'Banner', icon: <Layout size={18} />, color: 'text-red-400' },
  { id: 'advanced', label: 'Advanced', icon: <Settings size={18} />, color: 'text-orange-400' },
  { id: 'fonts', label: 'Fonts', icon: <Type size={18} />, color: 'text-yellow-400' },
  { id: 'seo', label: 'SEO', icon: <Search size={18} />, color: 'text-green-400' },
  { id: 'privacy-policy', label: 'Privacy Policy', icon: <Lock size={18} />, color: 'text-yellow-400' },
  { id: 'terms-conditions', label: 'Terms & Conditions', icon: <FileCheck size={18} />, color: 'text-red-400' },
  { id: 'manage-section', label: 'Manage Section', icon: <List size={18} />, color: 'text-gray-400' },
];

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-[#0f1419] border-r border-gray-800 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-xl font-bold text-white mb-6">Portfolio Builder</h2>
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeSection === item.id
                  ? 'bg-teal-600/20 border-l-4 border-teal-500'
                  : 'hover:bg-gray-800/50'
              }`}
            >
              <span className={item.color}>{item.icon}</span>
              <span
                className={`text-sm ${
                  activeSection === item.id ? 'text-white font-semibold' : 'text-gray-300'
                }`}
              >
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
