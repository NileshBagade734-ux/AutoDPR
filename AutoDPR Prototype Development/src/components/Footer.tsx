import React from 'react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  FileText, 
  Upload, 
  BarChart3, 
  BookOpen, 
  Phone, 
  Mail, 
  MapPin,
  ExternalLink,
  Shield,
  Globe
} from 'lucide-react';

interface FooterProps {
  selectedLanguage: string;
  translations: any;
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  selectedLanguage,
  translations: t,
  onNavigate
}) => {
  const quickLinks = [
    { id: 'home', label: t.home, icon: FileText },
    { id: 'upload', label: t.upload, icon: Upload },
    { id: 'dashboard', label: t.dashboard, icon: BarChart3 },
    { id: 'guidelines', label: t.guidelines, icon: BookOpen },
  ];

  const governmentLinks = [
    { label: 'MDoNER Official Website', url: 'https://mdoner.gov.in' },
    { label: 'Digital India Portal', url: 'https://digitalindia.gov.in' },
    { label: 'MyGov Platform', url: 'https://mygov.in' },
    { label: 'India.gov.in', url: 'https://india.gov.in' },
  ];

  const supportInfo = {
    English: {
      contact: 'Contact Information',
      address: 'Ministry of DoNER, Vigyan Bhawan Annexe, New Delhi - 110001',
      phone: '+91-11-2338-2915',
      email: 'autodpr-support@mdoner.gov.in',
      helpdesk: '24/7 Technical Support',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      accessibility: 'Web Accessibility',
      copyright: '© 2024 Ministry of Development of North Eastern Region, Government of India. All rights reserved.',
      lastUpdated: 'Last Updated: December 2024'
    },
    Hindi: {
      contact: 'संपर्क जानकारी',
      address: 'पूर्वोत्तर विकास मंत्रालय, विज्ञान भवन एनेक्स, नई दिल्ली - 110001',
      phone: '+91-11-2338-2915',
      email: 'autodpr-support@mdoner.gov.in',
      helpdesk: '24/7 तकनीकी सहायता',
      privacy: 'गोपनीयता नीति',
      terms: 'सेवा की शर्तें',
      accessibility: 'वेब पहुंच',
      copyright: '© 2024 पूर्वोत्तर विकास मंत्रालय, भारत सरकार। सभी अधिकार सुरक्षित।',
      lastUpdated: 'अंतिम अद्यतन: दिसंबर 2024'
    },
    Assamese: {
      contact: 'যোগাযোগৰ তথ্য',
      address: 'উত্তৰ-পূব উন্নয়ন মন্ত্ৰণালয়, বিজ্ঞান ভৱন এনেক্স, নতুন দিল্লী - ১১০০০১',
      phone: '+91-11-2338-2915',
      email: 'autodpr-support@mdoner.gov.in',
      helpdesk: '২৪/৭ কাৰিকৰী সহায়তা',
      privacy: 'গোপনীয়তা নীতি',
      terms: 'সেৱাৰ চৰ্তাৱলী',
      accessibility: 'ৱেব অভিগম্যতা',
      copyright: '© ২০২ৄ উত্তৰ-পূব উন্নয়ন মন্ত্ৰণালয়, ভাৰত চৰকাৰ। সকলো অধিকাৰ সংৰক্ষিত।',
      lastUpdated: 'সৰ্বশেষ আপডেট: ডিচেম্বৰ ২০২ৄ'
    }
  };

  const info = supportInfo[selectedLanguage];

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 text-white mt-auto">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* AutoDPR Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold">{t.title}</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              {selectedLanguage === 'English' && 'Empowering infrastructure development across Northeast India through AI-powered DPR analysis and risk assessment.'}
              {selectedLanguage === 'Hindi' && 'AI-संचालित DPR विश्लेषण और जोखिम मूल्यांकन के माध्यम से पूर्वोत्तर भारत में अवसंरचना विकास को सशक्त बनाना।'}
              {selectedLanguage === 'Assamese' && 'AI-চালিত DPR বিশ্লেষণ আৰু আশংকা মূল্যায়নৰ জৰিয়তে উত্তৰ-পূব ভাৰতত পৰিকাঠামো উন্নয়নক শক্তিশালী কৰা।'}
            </p>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-400" />
              <span className="text-sm text-green-400">
                {selectedLanguage === 'English' && 'Secure & Compliant'}
                {selectedLanguage === 'Hindi' && 'सुरक्षित और अनुपालित'}
                {selectedLanguage === 'Assamese' && 'সুৰক্ষিত আৰু সম্মতিপূৰ্ণ'}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">
              {selectedLanguage === 'English' && 'Quick Links'}
              {selectedLanguage === 'Hindi' && 'त्वरित लिंक'}
              {selectedLanguage === 'Assamese' && 'দ্ৰুত সংযোগ'}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.id}>
                    <Button
                      variant="ghost"
                      className="justify-start p-0 h-auto text-gray-300 hover:text-white hover:bg-transparent"
                      onClick={() => onNavigate(link.id)}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {link.label}
                    </Button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Government Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">
              {selectedLanguage === 'English' && 'Government Portals'}
              {selectedLanguage === 'Hindi' && 'सरकारी पोर्टल'}
              {selectedLanguage === 'Assamese' && 'চৰকাৰী পৰ্টেল'}
            </h4>
            <ul className="space-y-2">
              {governmentLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    {link.label}
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold mb-4 text-white">{info.contact}</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-blue-400" />
                <span className="text-gray-300">{info.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-gray-300">{info.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-yellow-400" />
                <span className="text-gray-300">{info.email}</span>
              </div>
              <div className="mt-4 p-3 bg-blue-900/50 rounded-lg">
                <p className="text-blue-200 font-medium">{info.helpdesk}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-700" />

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
            <span>{info.copyright}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Button variant="ghost" className="text-gray-400 hover:text-white p-0 h-auto">
              {info.privacy}
            </Button>
            <span className="text-gray-600">|</span>
            <Button variant="ghost" className="text-gray-400 hover:text-white p-0 h-auto">
              {info.terms}
            </Button>
            <span className="text-gray-600">|</span>
            <Button variant="ghost" className="text-gray-400 hover:text-white p-0 h-auto">
              {info.accessibility}
            </Button>
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">{info.lastUpdated}</p>
          <div className="flex justify-center items-center gap-2 mt-2">
            <img 
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiNGRkZGRkYiLz4KPHN2ZyB4PSI0IiB5PSI0IiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSI+CjxwYXRoIGQ9Ik04IDJMMTAgNkg2TDggMloiIGZpbGw9IiNGRjY2MDAiLz4KPHN0cmlwZSB4MT0iMCIgeTE9IjYiIHgyPSIxNiIgeTI9IjYiIHN0cm9rZT0iI0ZGRkZGRiIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxzdHJpcGUgeDE9IjAiIHkxPSIxMCIgeDI9IjE2IiB5Mj0iMTAiIHN0cm9rZT0iIzAwN0Y0NyIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPgo8L3N2Zz4K" 
              alt="Digital India" 
              className="w-6 h-6"
            />
            <span className="text-xs text-gray-500">
              {selectedLanguage === 'English' && 'Proudly serving Digital India mission'}
              {selectedLanguage === 'Hindi' && 'डिजिटल इंडिया मिशन की गर्व से सेवा'}
              {selectedLanguage === 'Assamese' && 'ডিজিটেল ইন্ডিয়া মিছনক গৰ্বেৰে সেৱা'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};