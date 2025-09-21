import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Separator } from './ui/separator';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Download, 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  HelpCircle,
  ExternalLink,
  Target,
  Shield,
  Users,
  Clock,
  DollarSign,
  MapPin,
  Leaf
} from 'lucide-react';

interface GuidelinesPageProps {
  language: string;
  translations: any;
  onNavigate: (page: string) => void;
}

export const GuidelinesPage: React.FC<GuidelinesPageProps> = ({
  language,
  translations: t,
  onNavigate
}) => {
  const [activeSection, setActiveSection] = useState('checklist');

  const checklistItems = {
    English: {
      mandatory: [
        { id: 1, title: 'Project Overview', description: 'Clear project description with objectives and scope', completed: true },
        { id: 2, title: 'Budget Analysis', description: 'Detailed cost breakdown with component-wise allocation', completed: true },
        { id: 3, title: 'Timeline & Milestones', description: 'Project schedule with clear dependencies', completed: false },
        { id: 4, title: 'Environmental Impact Assessment', description: 'EIA report with clearance status', completed: false },
        { id: 5, title: 'Stakeholder Consultation', description: 'Community engagement and feedback documentation', completed: true },
        { id: 6, title: 'Risk Assessment', description: 'Identification and mitigation strategies', completed: false },
        { id: 7, title: 'Legal Clearances', description: 'All statutory approvals and permissions', completed: true },
        { id: 8, title: 'Implementation Plan', description: 'Execution strategy and resource allocation', completed: false }
      ],
      recommended: [
        { id: 9, title: 'Technology Assessment', description: 'Technical specifications and standards compliance' },
        { id: 10, title: 'Social Impact Analysis', description: 'Community benefits and displacement analysis' },
        { id: 11, title: 'Sustainability Measures', description: 'Long-term maintenance and environmental protection' },
        { id: 12, title: 'Monitoring Framework', description: 'Performance indicators and review mechanisms' }
      ]
    },
    Hindi: {
      mandatory: [
        { id: 1, title: 'परियोजना अवलोकन', description: 'उद्देश्यों और दायरे के साथ स्पष्ट परियोजना विवरण', completed: true },
        { id: 2, title: 'बजट विश्लेषण', description: 'घटक-वार आवंटन के साथ विस्तृत लागत विवरण', completed: true },
        { id: 3, title: 'समयसीमा और मील के पत्थर', description: 'स्पष्ट निर्भरताओं के साथ परियोजना अनुसूची', completed: false },
        { id: 4, title: 'पर्यावरणीय प्रभाव मूल्यांकन', description: 'क्लीयरेंस स्थिति के साथ EIA रिपोर्ट', completed: false },
        { id: 5, title: 'हितधारक परामर्श', description: 'सामुदायिक सहभागिता और फीडबैक प्रलेखन', completed: true },
        { id: 6, title: 'जोखिम मूल्यांकन', description: 'पहचान और न्यूनीकरण रणनीतियां', completed: false },
        { id: 7, title: 'कानूनी मंजूरी', description: 'सभी वैधानिक अनुमोदन और अनुमतियां', completed: true },
        { id: 8, title: 'कार्यान्वयन योजना', description: 'निष्पादन रणनीति और संसाधन आवंटन', completed: false }
      ],
      recommended: [
        { id: 9, title: 'प्रौद्योगिकी मूल्यांकन', description: 'तकनीकी विनिर्देश और मानक अनुपालन' },
        { id: 10, title: 'सामाजिक प्रभाव विश्लेषण', description: 'सामुदायिक लाभ और विस्थापन विश्लेषण' },
        { id: 11, title: 'स्थिरता उपाय', description: 'दीर्घकालिक रखरखाव और पर्यावरण संरक्षण' },
        { id: 12, title: 'निगरानी ढांचा', description: 'प्रदर्शन संकेतक और समीक्षा तंत्र' }
      ]
    },
    Assamese: {
      mandatory: [
        { id: 1, title: 'প্ৰকল্প অৱলোকন', description: 'উদ্দেশ্য আৰু পৰিসীমাৰ সৈতে স্পষ্ট প্ৰকল্প বিৱৰণ', completed: true },
        { id: 2, title: 'বাজেট বিশ্লেষণ', description: 'উপাদান-ভিত্তিক বৰাদ্দৰ সৈতে বিস্তৃত খৰচৰ বিৱৰণ', completed: true },
        { id: 3, title: 'সময়সীমা আৰু মাইলফলক', description: 'স্পষ্ট নিৰ্ভৰশীলতাৰ সৈতে প্ৰকল্প সূচী', completed: false },
        { id: 4, title: 'পৰিৱেশীয় প্ৰভাৱ মূল্যায়ন', description: 'ক্লিয়াৰেন্স স্থিতিৰ সৈতে EIA প্ৰতিবেদন', completed: false },
        { id: 5, title: 'অংশীদাৰ পৰামৰ্শ', description: 'সমাজৰ অংশগ্ৰহণ আৰু মতামত নথিকৰণ', completed: true },
        { id: 6, title: 'আশংকা মূল্যায়ন', description: 'চিনাক্তকৰণ আৰু নিৰসন কৌশল', completed: false },
        { id: 7, title: 'আইনী অনুমতি', description: 'সকলো বিধিগত অনুমোদন আৰু অনুমতি', completed: true },
        { id: 8, title: 'বাস্তবায়ন পৰিকল্পনা', description: 'নিৰ্বাহ কৌশল আৰু সম্পদ বৰাদ্দ', completed: false }
      ],
      recommended: [
        { id: 9, title: 'প্ৰযুক্তি মূল্যায়ন', description: 'কাৰিকৰী নিৰ্দিষ্টকৰণ আৰু মানদণ্ড সম্মতি' },
        { id: 10, title: 'সামাজিক প্ৰভাৱ বিশ্লেষণ', description: 'সামাজিক লাভালাভ আৰু স্থানচ্যুতি বিশ্লেষণ' },
        { id: 11, title: 'স্থায়িত্ব ব্যৱস্থা', description: 'দীৰ্ঘকালীন ৰক্ষণাবেক্ষণ আৰু পৰিৱেশ সংৰক্ষণ' },
        { id: 12, title: 'নিৰীক্ষণ কাঠামো', description: 'কাৰ্যদক্ষতাৰ সূচক আৰু পৰ্যালোচনা ব্যৱস্থা' }
      ]
    }
  };

  const currentChecklists = checklistItems[language] || checklistItems.English;

  const faqItems = {
    English: [
      {
        question: 'What is the minimum DPR quality score required for approval?',
        answer: 'The minimum quality score required is 70%. This ensures that all mandatory sections are present and adequately detailed according to ministry guidelines.'
      },
      {
        question: 'How long does the AI analysis take?',
        answer: 'Typical DPR analysis takes 2-5 minutes depending on document size and complexity. Large documents with multiple tables may take up to 10 minutes.'
      },
      {
        question: 'Which file formats are supported?',
        answer: 'AutoDPR supports PDF (text-based and scanned), Microsoft Word (.docx), and plain text files. Maximum file size is 50MB.'
      },
      {
        question: 'How is data security ensured?',
        answer: 'All documents are encrypted during upload and processing. Data is stored in secure government-certified cloud infrastructure with regular security audits.'
      },
      {
        question: 'Can I export the analysis results?',
        answer: 'Yes, you can export detailed reports in PDF format and data summaries in Excel format for further analysis and record-keeping.'
      }
    ],
    Hindi: [
      {
        question: 'अनुमोदन के लिए न्यूनतम DPR गुणवत्ता स्कोर क्या है?',
        answer: 'आवश्यक न्यूनतम गुणवत्ता स्कोर 70% है। यह सुनिष्चित करता है कि सभी अनिवार्य अनुभाग मौजूद हैं और मंत्रालय दिशानिर्देशों के अनुसार पर्याप्त रूप से विस्तृत हैं।'
      },
      {
        question: 'AI विश्लेषण में कितना समय लगता है?',
        answer: 'सामान्य DPR विश्लेषण में दस्तावेज़ के आकार और जटिलता के आधार पर 2-5 मिनट लगते हैं। कई तालिकाओं वाले बड़े दस्तावेज़ों में 10 मिनट तक लग सकते हैं।'
      },
      {
        question: 'कौन से फ़ाइल फॉर्मेट समर्थित हैं?',
        answer: 'AutoDPR PDF (टेक्स्ट-आधारित और स्कैन्ड), Microsoft Word (.docx), और प्लेन टेक्स्ट फाइलों का समर्थन करता है। अधिकतम फ़ाइल आकार 50MB है।'
      },
      {
        question: 'डेटा सुरक्षा कैसे सुनिष्चित की जाती है?',
        answer: 'सभी दस्तावेज़ अपलोड और प्रसंस्करण के दौरान एन्क्रिप्ट किए जाते हैं। डेटा नियमित सुरक्षा ऑडिट के साथ सुरक्षित सरकार-प्रमाणित क्लाउड इन्फ्रास्ट्रक्चर में संग्रहीत किया जाता है।'
      },
      {
        question: 'क्या मैं विश्लेषण परिणाम निर्यात कर सकता हूं?',
        answer: 'हां, आप आगे के विश्लेषण और रिकॉर्ड-कीपिंग के लिए PDF फॉर्मेट में विस्तृत रिपोर्ट और Excel फॉर्मेट में डेटा सारांश निर्यात कर सकते हैं।'
      }
    ],
    Assamese: [
      {
        question: 'অনুমোদনৰ বাবে নূন্যতম DPR গুণগত স্কোৰ কিমান?',
        answer: 'প্ৰয়োজনীয় নূন্যতম গুণগত স্কোৰ ৭০%। ই নিশ্চিত কৰে যে সকলো বাধ্যতামূলক অংশ উপস্থিত আছে আৰু মন্ত্ৰণালয়ৰ নিৰ্দেশনা অনুসৰি পৰ্যাপ্তভাৱে বিস্তৃত।'
      },
      {
        question: 'AI বিশ্লেষণত কিমান সময় লাগে?',
        answer: 'সাধাৰণ DPR বিশ্লেষণত নথিৰ আকাৰ আৰু জটিলতাৰ ওপৰত নিৰ্ভৰ কৰি ২-৫ মিনিট লাগে। একাধিক তালিকা থকা ডাঙৰ নথিত ১০ মিনিটলৈকে লাগিব পাৰে।'
      },
      {
        question: 'কোনবোৰ ফাইল ফৰমেট সমৰ্থিত?',
        answer: 'AutoDPR PDF (পাঠ-ভিত্তিক আৰু স্কেন কৰা), Microsoft Word (.docx), আৰু সাধাৰণ পাঠ ফাইল সমৰ্থন কৰে। সৰ্বোচ্চ ফাইল আকাৰ ৫০MB।'
      },
      {
        question: 'তথ্য সুৰক্ষা কেনেকৈ নিশ্চিত কৰা হয়?',
        answer: 'সকলো নথি আপল\'ড আৰু প্ৰক্ৰিয়াকৰণৰ সময়ত এনক্ৰিপ্ট কৰা হয়। তথ্য নিয়মীয়া সুৰক্ষা অডিটৰ সৈতে সুৰক্ষিত চৰকাৰ-প্ৰমাণিত ক্লাউড পৰিকাঠামোত সংৰক্ষিত কৰা হয়।'
      },
      {
        question: 'মই বিশ্লেষণৰ ফলাফল ৰপ্তানি কৰিব পাৰোনে?',
        answer: 'হয়, আপুনি পৰৱৰ্তী বিশ্লেষণ আৰু ৰেকৰ্ড-কীপিঙৰ বাবে PDF ফৰমেটত বিস্তৃত প্ৰতিবেদন আৰু Excel ফৰমেটত তথ্য সাৰাংশ ৰপ্তানি কৰিব পাৰে।'
      }
    ]
  };

  const currentFAQs = faqItems[language] || faqItems.English;

  const templates = [
    {
      title: language === 'English' ? 'Healthcare DPR Template' : language === 'Hindi' ? 'स्वास्थ्य DPR टेम्पलेट' : 'স্বাস্থ্য DPR ৰূপৰেখা',
      description: language === 'English' ? 'Template for hospital and healthcare facility projects' : language === 'Hindi' ? 'अस्पताल और स्वास्थ्य सुविधा परियोजनाओं के लिए टेम्पलेट' : 'চিকিৎসালয় আৰু স্বাস্থ্য সুবিধা প্ৰকল্পৰ বাবে ৰূপৰেখা',
      size: '2.4 MB',
      icon: Users
    },
    {
      title: language === 'English' ? 'Transportation DPR Template' : language === 'Hindi' ? 'परिवहन DPR टेम्पलेट' : 'পৰিবহন DPR ৰূপৰেখা',
      description: language === 'English' ? 'Template for road, bridge and transportation projects' : language === 'Hindi' ? 'सड़क, पुल और परिवहन परियोजनाओं के लिए टेम्पलेट' : 'ৰাস্তা, দলং আৰু পৰিবহন প্ৰকল্পৰ বাবে ৰূপৰেখা',
      size: '3.1 MB',
      icon: MapPin
    },
    {
      title: language === 'English' ? 'Environmental DPR Template' : language === 'Hindi' ? 'पर्यावरणीय DPR टेम्पलेट' : 'পৰিৱেশীয় DPR ৰূপৰেখা',
      description: language === 'English' ? 'Template for environmental and conservation projects' : language === 'Hindi' ? 'पर्यावरणीय और संरक्षण परियोजनाओं के लिए टेम्पलेट' : 'পৰিৱেশীয় আৰু সংৰক্ষণ প্ৰকল্পৰ বাবে ৰূপৰেখা',
      size: '1.8 MB',
      icon: Leaf
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {language === 'English' ? 'DPR Guidelines & Best Practices' : 
               language === 'Hindi' ? 'DPR दिशानिर्देश और सर्वोत्तम प्रथाएं' : 
               'DPR নিৰ্দেশনা আৰু উত্তম অনুশীলন'}
            </h1>
            <p className="text-gray-600 mt-2">
              {language === 'English' ? 'Comprehensive guidance for creating high-quality Detailed Project Reports' : 
               language === 'Hindi' ? 'उच्च गुणवत्ता वाली विस्तृत परियोजना रिपोर्ट बनाने के लिए व्यापक मार्गदर्शन' : 
               'উচ্চ গুণগত বিস্তৃত প্ৰকল্প প্ৰতিবেদন প্ৰস্তুত কৰাৰ বাবে ব্যাপক নিৰ্দেশনা'}
            </p>
          </div>
        </div>
      </motion.div>

      <Tabs value={activeSection} onValueChange={setActiveSection} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-8">
          <TabsTrigger value="checklist" className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            {language === 'English' ? 'Compliance Checklist' : 
             language === 'Hindi' ? 'अनुपालन चेकलिस्ट' : 
             'সম্মতি পৰীক্ষা তালিকা'}
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            {language === 'English' ? 'DPR Templates' : 
             language === 'Hindi' ? 'DPR टेम्पलेट्स' : 
             'DPR ৰূপৰেখা'}
          </TabsTrigger>
          <TabsTrigger value="guidelines" className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            {language === 'English' ? 'Guidelines' : 
             language === 'Hindi' ? 'दिशानिर्देश' : 
             'নিৰ্দেশনা'}
          </TabsTrigger>
          <TabsTrigger value="faq" className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4" />
            {language === 'English' ? 'FAQ' : 
             language === 'Hindi' ? 'प्रश्नोत्तर' : 
             'প্ৰশ্নোত্তৰ'}
          </TabsTrigger>
        </TabsList>

        {/* Compliance Checklist */}
        <TabsContent value="checklist" className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  {language === 'English' ? 'Interactive Compliance Checklist' : 
                   language === 'Hindi' ? 'इंटरैक्टिव अनुपालन चेकलिस्ट' : 
                   'আন্তঃক্ৰিয়াশীল সম্মতি পৰীক্ষা তালিকা'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Mandatory Sections */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                    <h3 className="font-semibold text-lg">
                      {language === 'English' ? 'Mandatory Sections' : 
                       language === 'Hindi' ? 'अनिवार्य अनुभाग' : 
                       'বাধ্যতামূলক অংশ'}
                    </h3>
                    <Badge variant="destructive">
                      {language === 'English' ? 'Required' : 
                       language === 'Hindi' ? 'आवश्यक' : 
                       'আৱশ্যক'}
                    </Badge>
                  </div>
                  
                  <div className="grid gap-4">
                    {currentChecklists.mandatory.map((item) => (
                      <div 
                        key={item.id}
                        className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                          item.completed 
                            ? 'border-green-200 bg-green-50' 
                            : 'border-red-200 bg-red-50'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          item.completed 
                            ? 'bg-green-500 text-white' 
                            : 'bg-red-500 text-white'
                        }`}>
                          {item.completed ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <AlertTriangle className="w-4 h-4" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{item.title}</h4>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                        <Badge variant={item.completed ? "default" : "destructive"}>
                          {item.completed 
                            ? (language === 'English' ? 'Complete' : language === 'Hindi' ? 'पूर्ण' : 'সম্পূৰ্ণ')
                            : (language === 'English' ? 'Missing' : language === 'Hindi' ? 'अनुपस्थित' : 'অনুপস্থিত')
                          }
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Recommended Sections */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-5 h-5 text-blue-500" />
                    <h3 className="font-semibold text-lg">
                      {language === 'English' ? 'Recommended Sections' : 
                       language === 'Hindi' ? 'अनुशंसित अनुभाग' : 
                       'প্ৰস্তাবিত অংশ'}
                    </h3>
                    <Badge variant="secondary">
                      {language === 'English' ? 'Optional' : 
                       language === 'Hindi' ? 'वैकल्पिक' : 
                       'ঐচ্ছিক'}
                    </Badge>
                  </div>
                  
                  <div className="grid gap-4">
                    {currentChecklists.recommended.map((item) => (
                      <div 
                        key={item.id}
                        className="flex items-center gap-4 p-4 rounded-lg border-2 border-blue-200 bg-blue-50 transition-all"
                      >
                        <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center">
                          <Target className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{item.title}</h4>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                        <Badge variant="outline" className="border-blue-500 text-blue-600">
                          {language === 'English' ? 'Recommended' : 
                           language === 'Hindi' ? 'अनुशंसित' : 
                           'প্ৰস্তাবিত'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* DPR Templates */}
        <TabsContent value="templates" className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {templates.map((template, index) => {
              const Icon = template.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{template.title}</CardTitle>
                        <p className="text-sm text-gray-500">{template.size}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">{template.description}</p>
                    <Button className="w-full" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      {language === 'English' ? 'Download Template' : 
                       language === 'Hindi' ? 'टेम्पलेट डाउनलोड करें' : 
                       'ৰূপৰেখা ডাউনল\'ড কৰক'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </motion.div>
        </TabsContent>

        {/* Guidelines */}
        <TabsContent value="guidelines" className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-600" />
                    {language === 'English' ? 'Quality Standards' : 
                     language === 'Hindi' ? 'गुणवत्ता मानक' : 
                     'গুণগত মানদণ্ড'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">
                        {language === 'English' ? 'Minimum 70% completeness score required' : 
                         language === 'Hindi' ? 'न्यूनतम 70% पूर्णता स्कोर आवश्यक' : 
                         'নূন্যতম ৭০% সম্পূৰ্ণতা স্কোৰ আৱশ্যক'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">
                        {language === 'English' ? 'All mandatory sections must be present' : 
                         language === 'Hindi' ? 'सभी अनिवार्य अनुभाग उपस्थित होने चाहिए' : 
                         'সকলো বাধ্যতামূলক অংশ উপস্থিত হ\'ব লাগিব'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">
                        {language === 'English' ? 'Financial projections with 10% contingency' : 
                         language === 'Hindi' ? '10% आकस्मिकता के साथ वित्तीय अनुमान' : 
                         '১০% আকস্মিকতাৰ সৈতে বিত্তীয় পূৰ্বানুমান'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">
                        {language === 'English' ? 'Environmental clearances documented' : 
                         language === 'Hindi' ? 'पर्यावरणीय मंजूरी प्रलेखित' : 
                         'পৰিৱেশীয় অনুমতি নথিভুক্ত'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    {language === 'English' ? 'Submission Timeline' : 
                     language === 'Hindi' ? 'जमा करने की समयसीमा' : 
                     'দাখিল সময়সূচী'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="w-8 text-center">1</Badge>
                      <span className="text-sm">
                        {language === 'English' ? 'Initial DPR submission' : 
                         language === 'Hindi' ? 'प्रारंभिक DPR जमा करना' : 
                         'প্ৰাৰম্ভিক DPR দাখিল'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="w-8 text-center">2</Badge>
                      <span className="text-sm">
                        {language === 'English' ? 'AI analysis and feedback (2-5 days)' : 
                         language === 'Hindi' ? 'AI विश्लेषण और फीडबैक (2-5 दिन)' : 
                         'AI বিশ্লেষণ আৰু মতামত (২-৫ দিন)'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="w-8 text-center">3</Badge>
                      <span className="text-sm">
                        {language === 'English' ? 'Revised DPR submission (if needed)' : 
                         language === 'Hindi' ? 'संशोधित DPR जमा (यदि आवश्यक हो)' : 
                         'সংশোধিত DPR দাখিল (যদি প্ৰয়োজন)'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="w-8 text-center">4</Badge>
                      <span className="text-sm">
                        {language === 'English' ? 'Final approval process (7-14 days)' : 
                         language === 'Hindi' ? 'अंतिम अनुमोदन प्रक्रिया (7-14 दिन)' : 
                         'চূড়ান্ত অনুমোদন প্ৰক্ৰিয়া (৭-১৪ দিন)'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </TabsContent>

        {/* FAQ */}
        <TabsContent value="faq" className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-blue-600" />
                  {language === 'English' ? 'Frequently Asked Questions' : 
                   language === 'Hindi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 
                   'সঘনাই সোধা প্ৰশ্নসমূহ'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {currentFAQs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-12 text-center"
      >
        <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-0">
          <CardContent className="p-8">
            <h3 className="text-xl font-semibold mb-4">
              {language === 'English' ? 'Ready to create your DPR?' : 
               language === 'Hindi' ? 'अपना DPR बनाने के लिए तैयार हैं?' : 
               'আপোনাৰ DPR প্ৰস্তুত কৰিবলৈ সাজু নেকি?'}
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onNavigate('upload')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Upload className="w-4 h-4 mr-2" />
                {language === 'English' ? 'Upload DPR' : 
                 language === 'Hindi' ? 'DPR अपलोड करें' : 
                 'DPR আপলোড কৰক'}
              </Button>
              <Button 
                variant="outline"
                onClick={() => onNavigate('dashboard')}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                {language === 'English' ? 'View Dashboard' : 
                 language === 'Hindi' ? 'डैशबोर्ड देखें' : 
                 'ডেছবোৰ্ড চাওক'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};