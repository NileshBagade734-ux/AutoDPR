import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { DPRUpload } from './components/DPRUpload';
import { QualityAssessment } from './components/QualityAssessment';
import { RiskAnalysis } from './components/RiskAnalysis';
import { ReviewerWorkflow } from './components/ReviewerWorkflow';
import { GuidelinesPage } from './components/GuidelinesPage';
import { AdminPanel } from './components/AdminPanel';
import { motion, AnimatePresence } from 'motion/react';

// Mock system statistics
const systemStats = {
  totalDPRsProcessed: 1847,
  risksIdentified: 342,
  avgQualityScore: 73.2,
  completionRate: 89.5,
  activeProjects: 156,
  statesServed: 8
};

// Mock DPR data
const mockDPRData = {
  id: 'DPR-2024-001',
  title: 'Smart Healthcare Facility - Guwahati',
  state: 'Assam',
  sector: 'Healthcare',
  cost: '₹450 Cr',
  timeline: '24 months',
  uploadedAt: '2024-01-15',
  status: 'Under Review',
  qualityScore: 78,
  complianceScore: 85,
  riskLevel: 'Medium',
  missingSection: ['Environmental Impact Assessment', 'Stakeholder Consultation Report']
};

export default function App() {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [currentPage, setCurrentPage] = useState('home');
  const [uploadedDPR, setUploadedDPR] = useState(null);
  const [user, setUser] = useState({
    name: 'Dr. Rajesh Kumar',
    role: 'Senior Project Officer',
    department: 'Ministry of DoNER',
    isAuthenticated: true
  });

  const handleDPRUpload = (dprData) => {
    setUploadedDPR(dprData);
    setCurrentPage('evaluation');
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const translations = {
    English: {
      // Navigation
      home: 'Home',
      upload: 'Upload DPR',
      dashboard: 'Risk Dashboard', 
      guidelines: 'Guidelines',
      admin: 'Admin Panel',
      // Main content
      title: 'AutoDPR',
      tagline: 'AI-powered DPR Quality Assessment & Risk Prediction for Smarter Infrastructure',
      heroTitle: 'Transform Infrastructure Planning with AI',
      heroSubtitle: 'Comprehensive DPR analysis, risk prediction, and compliance checking for Northeast infrastructure projects.',
      // Actions
      uploadDPR: 'Upload DPR',
      viewDashboard: 'View Dashboard',
      login: 'Login',
      register: 'Register'
    },
    Hindi: {
      // Navigation  
      home: 'मुख्य पृष्ठ',
      upload: 'DPR अपलोड करें',
      dashboard: 'जोखिम डैशबोर्ड',
      guidelines: 'दिशानिर्देश',
      admin: 'प्रशासन पैनल',
      // Main content
      title: 'AutoDPR',
      tagline: 'स्मार्ट अवसंरचना के लिए AI-संचालित DPR गुणवत्ता मूल्यांकन और जोखिम पूर्वानुमान',
      heroTitle: 'AI के साथ अवसंरचना योजना को रूपांतरित करें',
      heroSubtitle: 'पूर्वोत्तर अवसंरचना परियोजनाओं के लिए व्यापक DPR विश्लेषण, जोखिम पूर्वानुमान और अनुपालन जांच।',
      // Actions
      uploadDPR: 'DPR अपलोड करें',
      viewDashboard: 'डैशबोर्ड देखें',
      login: 'लॉगिन',
      register: 'पंजीकरण'
    },
    Assamese: {
      // Navigation
      home: 'গৃহ পৃষ্ঠা', 
      upload: 'DPR আপলোড কৰক',
      dashboard: 'আশংকা ডেছবোৰ্ড',
      guidelines: 'নিৰ্দেশনা',
      admin: 'প্ৰশাসন পেনেল',
      // Main content
      title: 'AutoDPR',
      tagline: 'স্মাৰ্ট পৰিকাঠামোৰ বাবে AI-চালিত DPR গুণগত মূল্যায়ন আৰু আশংকা পূৰ্বানুমান',
      heroTitle: 'AI ৰ সৈতে পৰিকাঠামো পৰিকল্পনা ৰূপান্তৰিত কৰক',
      heroSubtitle: 'উত্তৰ-পূবৰ পৰিকাঠামো প্ৰকল্পসমূহৰ বাবে ব্যাপক DPR বিশ্লেষণ, আশংকা পূৰ্বানুমান আৰু সম্মতি পৰীক্ষা।',
      // Actions  
      uploadDPR: 'DPR আপলোড কৰক',
      viewDashboard: 'ডেছবোৰ্ড চাওক',
      login: 'লগইন',
      register: 'পঞ্জীকৰণ'
    }
  };

  const t = translations[selectedLanguage];

  const renderPage = () => {
    const pageProps = {
      language: selectedLanguage,
      translations: t,
      onNavigate: handleNavigation
    };

    switch (currentPage) {
      case 'home':
        return (
          <LandingPage 
            {...pageProps}
            systemStats={systemStats}
            onUploadDPR={() => setCurrentPage('upload')}
            onViewDashboard={() => setCurrentPage('dashboard')}
          />
        );
      case 'upload':
        return <DPRUpload {...pageProps} onUpload={handleDPRUpload} />;
      case 'evaluation':
        return <QualityAssessment {...pageProps} dprData={uploadedDPR || mockDPRData} />;
      case 'dashboard':
        return <Dashboard {...pageProps} dprData={uploadedDPR || mockDPRData} />;
      case 'risk':
        return <RiskAnalysis {...pageProps} dprData={uploadedDPR || mockDPRData} />;
      case 'guidelines':
        return <GuidelinesPage {...pageProps} />;
      case 'admin':
        return <AdminPanel {...pageProps} user={user} />;
      case 'reviewer':
        return <ReviewerWorkflow {...pageProps} dprData={uploadedDPR || mockDPRData} />;
      default:
        return (
          <LandingPage 
            {...pageProps}
            systemStats={systemStats}
            onUploadDPR={() => setCurrentPage('upload')}
            onViewDashboard={() => setCurrentPage('dashboard')}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col">
      <Header
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
        currentPage={currentPage}
        onNavigate={handleNavigation}
        user={user}
        translations={t}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        selectedLanguage={selectedLanguage}
        translations={t}
        onNavigate={handleNavigation}
      />
    </div>
  );
}