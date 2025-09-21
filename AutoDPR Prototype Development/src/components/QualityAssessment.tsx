import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { CheckCircle, AlertCircle, XCircle, FileText, Lightbulb, ArrowRight, Brain, Wand2, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface QualityAssessmentProps {
  dprData: any;
  language: string;
}

const recommendations = [
  {
    type: 'critical',
    title: 'Missing Environmental Impact Assessment',
    description: 'This section is mandatory for all infrastructure projects above ₹100 Cr.',
    action: 'Add detailed environmental clearance documentation'
  },
  {
    type: 'warning',
    title: 'Incomplete Legal Clearances',
    description: 'Some required legal clearances are missing or incomplete.',
    action: 'Ensure all NOCs and legal approvals are documented'
  },
  {
    type: 'suggestion',
    title: 'Enhance Risk Assessment',
    description: 'Consider adding more detailed contingency planning.',
    action: 'Include detailed risk mitigation strategies'
  }
];

export const QualityAssessment: React.FC<QualityAssessmentProps> = ({ dprData, language }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [generatedContent, setGeneratedContent] = useState<{[key: string]: string}>({});

  // Get sections from extracted data or use defaults
  const getSections = () => {
    if (dprData.extractedData?.sections) {
      return dprData.extractedData.sections.map(section => ({
        name: section.name,
        status: section.present ? (section.completeness >= 70 ? 'complete' : 'partial') : 'missing',
        score: section.completeness,
        issues: section.issues,
        wordCount: section.wordCount,
        content: section.content
      }));
    }
    
    // Fallback data
    return [
      { name: 'Project Overview', status: 'complete', score: 95, issues: [], wordCount: 450 },
      { name: 'Budget Analysis', status: 'complete', score: 88, issues: [], wordCount: 320 },
      { name: 'Timeline & Milestones', status: 'complete', score: 78, issues: [], wordCount: 280 },
      { name: 'Environmental Impact Assessment', status: 'missing', score: 0, issues: ['Section completely missing'], wordCount: 0 },
      { name: 'Legal Clearances', status: 'partial', score: 45, issues: ['Critical information missing'], wordCount: 120 },
      { name: 'Stakeholder Consultation', status: 'complete', score: 92, issues: [], wordCount: 380 },
      { name: 'Risk Assessment', status: 'partial', score: 67, issues: ['Insufficient detail provided'], wordCount: 200 },
      { name: 'Financial Projections', status: 'complete', score: 85, issues: [], wordCount: 340 }
    ];
  };

  const mandatorySections = getSections();
  const translations = {
    English: {
      title: 'DPR Quality Assessment',
      overallScore: 'Overall Quality Score',
      complianceCheck: 'Compliance Check',
      mandatorySections: 'Mandatory Sections',
      recommendations: 'Smart Recommendations',
      complete: 'Complete',
      partial: 'Partial',
      missing: 'Missing',
      critical: 'Critical',
      warning: 'Warning',
      suggestion: 'Suggestion',
      autoFix: 'Auto-Fix',
      generateSection: 'Generate Section',
      markComplete: 'Mark Complete',
      sectionAnalysis: 'Section Analysis',
      qualityBreakdown: 'Quality Breakdown'
    },
    Hindi: {
      title: 'DPR गुणवत्ता मूल्यांकन',
      overallScore: 'समग्र गुणवत्ता स्कोर',
      complianceCheck: 'अनुपालन जांच',
      mandatorySections: 'आवश्यक अनुभाग',
      recommendations: 'स्मार्ट सुझाव',
      complete: 'पूर्ण',
      partial: 'आंशिक',
      missing: 'अनुपस्थित',
      critical: 'महत्वपूर्ण',
      warning: 'चेतावनी',
      suggestion: 'सुझाव',
      autoFix: 'स्वचालित सुधार',
      generateSection: 'अनुभाग उत्पन्न करें',
      markComplete: 'पूर्ण चिह्नित करें',
      sectionAnalysis: 'अनुभाग विश्लेषण',
      qualityBreakdown: 'गुणवत्ता विवरण'
    },
    Assamese: {
      title: 'DPR গুণগত মূল্যায়ন',
      overallScore: 'সামগ্ৰিক গুণগত স্ক\'ৰ',
      complianceCheck: 'অনুসৰণ পৰীক্ষা',
      mandatorySections: 'আৱশ্যকীয় বিভাগ',
      recommendations: 'স্মাৰ্ট পৰামৰ্শ',
      complete: 'সম্পূৰ্ণ',
      partial: 'আংশিক',
      missing: 'অনুপস্থিত',
      critical: 'গুৰুত্বপূৰ্ণ',
      warning: 'সতৰ্কবাণী',
      suggestion: 'পৰামৰ্শ',
      autoFix: 'স্বয়ংক্ৰিয় সমাধান',
      generateSection: 'বিভাগ সৃষ্টি কৰক',
      markComplete: 'সম্পূৰ্ণ চিহ্নিত কৰক',
      sectionAnalysis: 'বিভাগ বিশ্লেষণ',
      qualityBreakdown: 'গুণগত বিৱৰণ'
    }
  };

  const t = translations[language];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'partial':
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      case 'missing':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      complete: { variant: 'default' as const, text: t.complete },
      partial: { variant: 'secondary' as const, text: t.partial },
      missing: { variant: 'destructive' as const, text: t.missing }
    };
    
    const statusInfo = statusMap[status] || { variant: 'outline' as const, text: status };
    return <Badge variant={statusInfo.variant}>{statusInfo.text}</Badge>;
  };

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      case 'suggestion':
        return <Lightbulb className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const generateSectionContent = (sectionName: string) => {
    const templates = {
      'Environmental Impact Assessment': `
**Environmental Impact Assessment Report**

1. **Project Location Analysis**
   - Geographical coordinates and site characteristics
   - Proximity to ecologically sensitive areas
   - Existing environmental conditions

2. **Impact Assessment**
   - Air quality impact analysis
   - Water resource impact evaluation
   - Soil and land use considerations
   - Biodiversity and ecosystem effects

3. **Mitigation Measures**
   - Proposed environmental protection measures
   - Restoration and rehabilitation plans
   - Monitoring and compliance framework

4. **Regulatory Compliance**
   - Environmental clearance status
   - Pollution Control Board approvals
   - Forest clearance requirements
      `,
      'Legal Clearances': `
**Legal Clearances and Compliance Documentation**

1. **Land Acquisition**
   - Land ownership verification
   - Acquisition process status
   - Compensation framework

2. **Regulatory Approvals**
   - Ministry/Department approvals
   - State government clearances
   - Local authority permissions

3. **Compliance Framework**
   - Applicable laws and regulations
   - Compliance monitoring mechanism
   - Legal risk assessment
      `
    };
    
    const content = templates[sectionName] || `
**${sectionName} - Generated Content**

This section should include comprehensive details about ${sectionName.toLowerCase()}, including:
- Relevant objectives and scope
- Detailed analysis and methodology  
- Key findings and recommendations
- Implementation guidelines
- Monitoring and evaluation framework
    `;
    
    setGeneratedContent(prev => ({...prev, [sectionName]: content}));
  };

  const toggleSectionExpansion = (sectionName: string) => {
    setExpandedSection(expandedSection === sectionName ? null : sectionName);
  };

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {t.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h3>{t.overallScore}</h3>
              <div className="text-3xl font-semibold text-primary">{dprData.qualityScore}%</div>
              <Progress value={dprData.qualityScore} className="h-3" />
            </div>
            
            <div className="space-y-2">
              <h3>Compliance Score</h3>
              <div className="text-3xl font-semibold text-green-600">{dprData.complianceScore}%</div>
              <Progress value={dprData.complianceScore} className="h-3" />
            </div>

            <div className="space-y-2">
              <h3>Risk Level</h3>
              <Badge 
                variant={dprData.riskLevel === 'High' ? 'destructive' : dprData.riskLevel === 'Medium' ? 'secondary' : 'default'}
                className="text-lg px-4 py-2"
              >
                {dprData.riskLevel} Risk
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>{t.sectionAnalysis}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mandatorySections.map((section, index) => (
              <div key={index} className="space-y-4">
                <motion.div
                  className="flex items-center justify-between p-4 border rounded-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center gap-3">
                    {getStatusIcon(section.status)}
                    <div>
                      <h4 className="font-medium">{section.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        {getStatusBadge(section.status)}
                        {section.score > 0 && (
                          <span className="text-sm text-muted-foreground">
                            Score: {section.score}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {section.status === 'missing' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => generateSectionContent(section.name)}
                        className="flex items-center gap-1"
                      >
                        <Wand2 className="h-3 w-3" />
                        {t.generateSection}
                      </Button>
                    )}
                    {section.status === 'partial' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => generateSectionContent(section.name)}
                        className="flex items-center gap-1"
                      >
                        <Brain className="h-3 w-3" />
                        {t.autoFix}
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleSectionExpansion(section.name)}
                      className="flex items-center gap-1"
                    >
                      <Eye className="h-3 w-3" />
                      Details
                    </Button>
                    {section.score > 0 && (
                      <div className="w-20">
                        <Progress value={section.score} className="h-2" />
                      </div>
                    )}
                  </div>
                </motion.div>
                
                {/* Expanded Section Details */}
                {expandedSection === section.name && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-gray-50 rounded-lg border"
                  >
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Word Count:</span>
                          <span className="ml-2">{section.wordCount}</span>
                        </div>
                        <div>
                          <span className="font-medium">Completeness:</span>
                          <span className="ml-2">{section.score}%</span>
                        </div>
                      </div>
                      
                      {section.issues && section.issues.length > 0 && (
                        <div>
                          <h5 className="font-medium text-red-600 mb-1">Issues Found:</h5>
                          <ul className="text-sm space-y-1">
                            {section.issues.map((issue, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <AlertCircle className="h-3 w-3 text-red-500 mt-0.5 flex-shrink-0" />
                                <span>{issue}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {section.content && (
                        <div>
                          <h5 className="font-medium mb-2">Content Preview:</h5>
                          <p className="text-sm text-gray-600 line-clamp-3">
                            {section.content}
                          </p>
                        </div>
                      )}

                      {generatedContent[section.name] && (
                        <div>
                          <h5 className="font-medium mb-2 text-green-600">AI Generated Content:</h5>
                          <Textarea
                            value={generatedContent[section.name]}
                            onChange={(e) => setGeneratedContent(prev => ({...prev, [section.name]: e.target.value}))}
                            className="min-h-32 text-sm"
                            placeholder="Generated content will appear here..."
                          />
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" variant="outline">Accept & Add to DPR</Button>
                            <Button size="sm" variant="ghost">Regenerate</Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Smart Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            {t.recommendations}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <motion.div
                key={index}
                className="p-4 border rounded-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="flex items-start gap-3">
                  {getRecommendationIcon(rec.type)}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{rec.title}</h4>
                      <Badge 
                        variant={rec.type === 'critical' ? 'destructive' : rec.type === 'warning' ? 'secondary' : 'outline'}
                      >
                        {rec.type === 'critical' ? t.critical : rec.type === 'warning' ? t.warning : t.suggestion}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-3">{rec.description}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Action:</span>
                      <span className="text-sm">{rec.action}</span>
                      <Button size="sm" variant="outline" className="ml-auto">
                        <ArrowRight className="h-3 w-3 mr-1" />
                        Fix Now
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quality Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>{t.qualityBreakdown}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4>Content Quality</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Completeness</span>
                  <span>85%</span>
                </div>
                <Progress value={85} className="h-2" />
                
                <div className="flex justify-between">
                  <span>Clarity</span>
                  <span>78%</span>
                </div>
                <Progress value={78} className="h-2" />
                
                <div className="flex justify-between">
                  <span>Technical Accuracy</span>
                  <span>92%</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>
            </div>

            <div className="space-y-3">
              <h4>Compliance Quality</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Regulatory Compliance</span>
                  <span>88%</span>
                </div>
                <Progress value={88} className="h-2" />
                
                <div className="flex justify-between">
                  <span>Documentation Standards</span>
                  <span>75%</span>
                </div>
                <Progress value={75} className="h-2" />
                
                <div className="flex justify-between">
                  <span>Format Compliance</span>
                  <span>95%</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};