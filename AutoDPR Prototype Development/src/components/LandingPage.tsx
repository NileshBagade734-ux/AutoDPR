import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import { 
  Upload, 
  BarChart3, 
  Shield, 
  Zap, 
  CheckCircle, 
  TrendingUp,
  FileText,
  Map,
  Users,
  Award,
  ArrowRight,
  Target,
  Clock,
  DollarSign
} from 'lucide-react';

interface LandingPageProps {
  language: string;
  translations: any;
  systemStats: any;
  onUploadDPR: () => void;
  onViewDashboard: () => void;
  onNavigate: (page: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  language,
  translations: t,
  systemStats,
  onUploadDPR,
  onViewDashboard,
  onNavigate
}) => {
  const features = {
    English: [
      {
        icon: Zap,
        title: 'AI-Powered Analysis',
        description: 'Advanced machine learning algorithms analyze DPRs for completeness, feasibility, and compliance in seconds.'
      },
      {
        icon: Shield,
        title: 'Risk Prediction',
        description: 'Predict potential project risks including cost overruns, timeline delays, and environmental impacts.'
      },
      {
        icon: CheckCircle,
        title: 'Compliance Checking',
        description: 'Automated verification against government guidelines and ministry standards for Northeast projects.'
      },
      {
        icon: TrendingUp,
        title: 'Performance Benchmarking',
        description: 'Compare your project metrics with similar successful projects across the region.'
      }
    ],
    Hindi: [
      {
        icon: Zap,
        title: 'AI-संचालित विश्लेषण',
        description: 'उन्नत मशीन लर्निंग एल्गोरिदम सेकंडों में DPR की पूर्णता, व्यवहार्यता और अनुपालन का विश्लेषण करते हैं।'
      },
      {
        icon: Shield,
        title: 'जोखिम पूर्वानुमान',
        description: 'लागत वृद्धि, समयसीमा में देरी और पर्यावरणीय प्रभावों सहित संभावित परियोजना जोखिमों का पूर्वानुमान।'
      },
      {
        icon: CheckCircle,
        title: 'अनुपालन जांच',
        description: 'पूर्वोत्तर परियोजनाओं के लिए सरकारी दिशानिर्देशों और मंत्रालय मानकों के विरुद्ध स्वचालित सत्यापन।'
      },
      {
        icon: TrendingUp,
        title: 'प्रदर्शन बेंचमार्किंग',
        description: 'क्षेत्र भर की समान सफल परियोजनाओं के साथ अपनी परियोजना मेट्रिक्स की तुलना करें।'
      }
    ],
    Assamese: [
      {
        icon: Zap,
        title: 'AI-চালিত বিশ্লেষণ',
        description: 'উন্নত মেছিন লাৰ্নিং এলগৰিদমে সেকেণ্ডৰ ভিতৰতে DPR ৰ সম্পূৰ্ণতা, সম্ভাব্যতা আৰু সম্মতিৰ বিশ্লেষণ কৰে।'
      },
      {
        icon: Shield,
        title: 'আশংকা পূৰ্বানুমান',
        description: 'খৰচ বৃদ্ধি, সময়সীমাৰ বিলম্ব আৰু পৰিৱেশগত প্ৰভাৱকে ধৰি সম্ভাব্য প্ৰকল্প আশংকাৰ পূৰ্বানুমান।'
      },
      {
        icon: CheckCircle,
        title: 'সম্মতি পৰীক্ষা',
        description: 'উত্তৰ-পূব প্ৰকল্পসমূহৰ বাবে চৰকাৰী নিৰ্দেশনা আৰু মন্ত্ৰণালয়ৰ মানদণ্ডৰ বিপৰীতে স্বয়ংক্ৰিয় সত্যাপন।'
      },
      {
        icon: TrendingUp,
        title: 'কৰ্মক্ষমতা বেঞ্চমাৰ্কিং',
        description: 'অঞ্চলটোৰ সমান সফল প্ৰকল্পৰ সৈতে আপোনাৰ প্ৰকল্প মেট্ৰিকৰ তুলনা কৰক।'
      }
    ]
  };

  const currentFeatures = features[language] || features.English;

  const benefitStats = [
    { label: language === 'English' ? 'Processing Time' : language === 'Hindi' ? 'प्रसंस्करण समय' : 'প্ৰক্ৰিয়াকৰণ সময়', value: '85%', suffix: language === 'English' ? 'faster' : language === 'Hindi' ? 'तेज' : 'দ্ৰুত', icon: Clock, color: 'text-blue-600' },
    { label: language === 'English' ? 'Risk Detection' : language === 'Hindi' ? 'जोखिम पहचान' : 'আশংকা চিনাক্তকৰণ', value: '92%', suffix: language === 'English' ? 'accuracy' : language === 'Hindi' ? 'सटीकता' : 'নিখুঁততা', icon: Target, color: 'text-green-600' },
    { label: language === 'English' ? 'Cost Savings' : language === 'Hindi' ? 'लागत बचत' : 'খৰচ সাশ্ৰয়', value: '₹127Cr', suffix: language === 'English' ? 'saved' : language === 'Hindi' ? 'बचत' : 'সঞ্চয়', icon: DollarSign, color: 'text-purple-600' }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-green-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-800 border-0 px-4 py-2">
                  🚀 {language === 'English' ? 'Powered by AI & Machine Learning' : language === 'Hindi' ? 'AI और मशीन लर्निंग द्वारा संचालित' : 'AI আৰু মেছিন লাৰ্নিংৰ দ্বাৰা চালিত'}
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  {t.heroTitle}
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
                  {t.heroSubtitle}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-medium shadow-lg"
                  onClick={onUploadDPR}
                >
                  <Upload className="w-5 h-5 mr-2" />
                  {t.uploadDPR}
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 text-lg font-medium"
                  onClick={onViewDashboard}
                >
                  <BarChart3 className="w-5 h-5 mr-2" />
                  {t.viewDashboard}
                </Button>
              </div>

              {/* Benefit Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                {benefitStats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="text-center"
                    >
                      <Icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                      <div className="font-bold text-lg text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.suffix}</div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <Card className="bg-white shadow-2xl border-0">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">DPR Analysis Dashboard</h3>
                      <p className="text-sm text-gray-500">Real-time processing status</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Quality Assessment</span>
                      <span className="font-semibold">78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Compliance Score</span>
                      <span className="font-semibold">85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Risk Analysis</span>
                      <span className="font-semibold">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-1" />
                      <div className="text-sm font-medium text-green-800">Compliant</div>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <Shield className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                      <div className="text-sm font-medium text-blue-800">Low Risk</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {language === 'English' ? 'Transforming Infrastructure Development' : 
               language === 'Hindi' ? 'अवसंरचना विकास का रूपांतरण' : 
               'পৰিকাঠামো উন্নয়নৰ ৰূপান্তৰ'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {language === 'English' ? 'Real-time insights from projects across Northeast India' : 
               language === 'Hindi' ? 'पूर्वोत्तर भारत की परियोजनाओं से वास्तविक समय की जानकारी' : 
               'উত্তৰ-পূব ভাৰতৰ প্ৰকল্পসমূহৰ পৰা প্ৰকৃত সময়ৰ অন্তৰ্দৃষ্টি'}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="text-center p-6 border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
                <FileText className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-blue-800 mb-1">
                  {systemStats.totalDPRsProcessed.toLocaleString()}
                </div>
                <div className="text-sm text-blue-700">
                  {language === 'English' ? 'DPRs Processed' : 
                   language === 'Hindi' ? 'प्रसंस्कृत DPR' : 
                   'প্ৰক্ৰিয়াকৃত DPR'}
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="text-center p-6 border-0 shadow-lg bg-gradient-to-br from-red-50 to-red-100">
                <Shield className="w-8 h-8 text-red-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-red-800 mb-1">
                  {systemStats.risksIdentified}
                </div>
                <div className="text-sm text-red-700">
                  {language === 'English' ? 'Risks Flagged' : 
                   language === 'Hindi' ? 'जोखिम चिह्नित' : 
                   'আশংকা চিহ্নিত'}
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="text-center p-6 border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
                <Award className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-green-800 mb-1">
                  {systemStats.avgQualityScore}%
                </div>
                <div className="text-sm text-green-700">
                  {language === 'English' ? 'Avg Quality Score' : 
                   language === 'Hindi' ? 'औसत गुणवत्ता स्कोर' : 
                   'গড় গুণগত স্কোৰ'}
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="text-center p-6 border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100">
                <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-purple-800 mb-1">
                  {systemStats.completionRate}%
                </div>
                <div className="text-sm text-purple-700">
                  {language === 'English' ? 'Completion Rate' : 
                   language === 'Hindi' ? 'पूर्णता दर' : 
                   'সমাপ্তিৰ হাৰ'}
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Card className="text-center p-6 border-0 shadow-lg bg-gradient-to-br from-yellow-50 to-yellow-100">
                <Users className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-yellow-800 mb-1">
                  {systemStats.activeProjects}
                </div>
                <div className="text-sm text-yellow-700">
                  {language === 'English' ? 'Active Projects' : 
                   language === 'Hindi' ? 'सक्रिय परियोजनाएं' : 
                   'সক্ৰিয় প্ৰকল্প'}
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Card className="text-center p-6 border-0 shadow-lg bg-gradient-to-br from-indigo-50 to-indigo-100">
                <Map className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-indigo-800 mb-1">
                  {systemStats.statesServed}
                </div>
                <div className="text-sm text-indigo-700">
                  {language === 'English' ? 'States Served' : 
                   language === 'Hindi' ? 'सेवित राज्य' : 
                   'সেৱা প্ৰদান কৰা ৰাজ্য'}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {language === 'English' ? 'Powerful Features for Better Projects' : 
               language === 'Hindi' ? 'बेहतर परियोजनाओं के लिए शक्तिशाली फीचर्स' : 
               'উন্নত প্ৰকল্পৰ বাবে শক্তিশালী বৈশিষ্ট্য'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {language === 'English' ? 'Advanced AI capabilities designed specifically for government infrastructure projects' : 
               language === 'Hindi' ? 'सरकारी अवसंरचना परियोजनाओं के लिए विशेष रूप से डिज़ाइन की गई उन्नत AI क्षमताएं' : 
               'চৰকাৰী পৰিকাঠামো প্ৰকল্পৰ বাবে বিশেষভাবে ডিজাইন কৰা উন্নত AI সক্ষমতা'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {currentFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                    <CardHeader className="text-center pb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 text-center leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-bold text-white">
              {language === 'English' ? 'Ready to Transform Your DPR Process?' : 
               language === 'Hindi' ? 'अपनी DPR प्रक्रिया को बदलने के लिए तैयार हैं?' : 
               'আপোনাৰ DPR প্ৰক্ৰিয়া ৰূপান্তৰিত কৰিবলৈ সাজু নেকি?'}
            </h2>
            <p className="text-xl text-blue-100">
              {language === 'English' ? 'Start analyzing your DPRs with AI-powered insights today.' : 
               language === 'Hindi' ? 'आज ही AI-संचालित अंतर्दृष्टि के साथ अपने DPR का विश्लेषण शुरू करें।' : 
               'আজিয়েই AI-চালিত অন্তৰ্দৃষ্টিৰে আপোনাৰ DPR বিশ্লেষণ আৰম্ভ কৰক।'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-3 text-lg font-medium shadow-lg"
                onClick={onUploadDPR}
              >
                <Upload className="w-5 h-5 mr-2" />
                {language === 'English' ? 'Upload Your First DPR' : 
                 language === 'Hindi' ? 'अपना पहला DPR अपलोड करें' : 
                 'আপোনাৰ প্ৰথম DPR আপলোড কৰক'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};