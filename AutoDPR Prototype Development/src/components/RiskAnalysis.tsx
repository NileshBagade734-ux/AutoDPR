import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, Area, AreaChart } from 'recharts';
import { AlertTriangle, TrendingUp, DollarSign, Clock, Leaf, Scale, Info, Download, Brain, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { BenchmarkAnalysis } from './BenchmarkAnalysis';

interface RiskAnalysisProps {
  dprData: any;
  language: string;
}

const benchmarkData = [
  { category: 'Similar Projects Avg', budget: 420, timeline: 28, success: 75 },
  { category: 'Current DPR', budget: 450, timeline: 24, success: 78 },
  { category: 'Best Practice', budget: 380, timeline: 22, success: 90 }
];

const timelineRiskData = [
  { month: 'Month 1-6', risk: 20, milestone: 'Planning & Approvals' },
  { month: 'Month 7-12', risk: 45, milestone: 'Foundation Work' },
  { month: 'Month 13-18', risk: 65, milestone: 'Construction Peak' },
  { month: 'Month 19-24', risk: 30, milestone: 'Completion & Handover' }
];

export const RiskAnalysis: React.FC<RiskAnalysisProps> = ({ dprData, language }) => {
  // Get risk data from DPR analysis or use defaults
  const getRiskCategories = () => {
    if (dprData.riskAnalysis) {
      const risks = dprData.riskAnalysis;
      return [
        {
          name: 'Budget Risk',
          score: risks.budget?.score || 50,
          level: risks.budget?.level || 'Medium',
          color: '#f97316',
          factors: risks.budget?.factors || ['Cost overrun history', 'Market volatility'],
          prediction: risks.budget?.prediction || '25% chance of cost overrun',
          explanation: risks.budget?.explanation || 'Risk based on budget analysis'
        },
        {
          name: 'Timeline Risk', 
          score: risks.timeline?.score || 45,
          level: risks.timeline?.level || 'Medium',
          color: '#ef4444',
          factors: risks.timeline?.factors || ['Weather dependency', 'Approval delays'],
          prediction: risks.timeline?.prediction || '40% chance of delay',
          explanation: risks.timeline?.explanation || 'Risk based on timeline analysis'
        },
        {
          name: 'Environmental Risk',
          score: risks.environmental?.score || 30,
          level: risks.environmental?.level || 'Low',
          color: '#22c55e',
          factors: risks.environmental?.factors || ['Minimal ecological impact'],
          prediction: risks.environmental?.prediction || '10% chance of environmental issues',
          explanation: risks.environmental?.explanation || 'Risk based on environmental assessment'
        },
        {
          name: 'Legal Risk',
          score: risks.legal?.score || 40,
          level: risks.legal?.level || 'Medium', 
          color: '#eab308',
          factors: risks.legal?.factors || ['Land acquisition pending'],
          prediction: risks.legal?.prediction || '20% chance of legal complications',
          explanation: risks.legal?.explanation || 'Risk based on legal documentation'
        }
      ];
    }

    // Fallback data
    return [
      {
        name: 'Budget Risk',
        score: 65,
        level: 'Medium',
        color: '#f97316',
        factors: ['Cost overrun history', 'Market volatility', 'Resource pricing'],
        prediction: '25% chance of cost overrun',
        explanation: 'Risk calculated based on budget allocation and market conditions'
      },
      {
        name: 'Timeline Risk',
        score: 45,
        level: 'High',
        color: '#ef4444',
        factors: ['Weather dependency', 'Approval delays', 'Resource availability'],
        prediction: '40% chance of delay',
        explanation: 'Risk based on project complexity and external dependencies'
      },
      {
        name: 'Environmental Risk',
        score: 30,
        level: 'Low',
        color: '#22c55e',
        factors: ['Minimal ecological impact', 'Clear environmental plan'],
        prediction: '10% chance of environmental issues',
        explanation: 'Low risk due to comprehensive environmental planning'
      },
      {
        name: 'Legal Risk',
        score: 55,
        level: 'Medium',
        color: '#eab308',
        factors: ['Land acceleration pending', 'Some clearances missing'],
        prediction: '20% chance of legal complications',
        explanation: 'Risk due to pending legal clearances and documentation'
      }
    ];
  };

  const riskCategories = getRiskCategories();
  const translations = {
    English: {
      title: 'Risk Analysis & Prediction',
      overallRisk: 'Overall Risk Score',
      riskBreakdown: 'Risk Category Breakdown',
      benchmarkComparison: 'Benchmark Comparison',
      timelineRisk: 'Timeline Risk Analysis',
      riskFactors: 'Key Risk Factors',
      predictions: 'AI Predictions',
      mitigation: 'Mitigation Strategies',
      downloadReport: 'Download Risk Report',
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      budget: 'Budget (₹Cr)',
      timeline: 'Timeline (Months)',
      successRate: 'Success Rate (%)'
    },
    Hindi: {
      title: 'जोखिम विश्लेषण और भविष्यवाणी',
      overallRisk: 'समग्र जोखिम स्कोर',
      riskBreakdown: 'जोखिम श्रेणी विवरण',
      benchmarkComparison: 'बेंचमार्क तुलना',
      timelineRisk: 'समयसीमा जोखिम विश्लेषण',
      riskFactors: 'मुख्य जोखिम कारक',
      predictions: 'AI भविष्यवाणियां',
      mitigation: 'शमन रणनीतियां',
      downloadReport: 'जोखिम रिपोर्ट डाउनलोड करें',
      low: 'कम',
      medium: 'मध्यम',
      high: 'उच्च',
      budget: 'बजट (₹करोड़)',
      timeline: 'समयसीमा (महीने)',
      successRate: 'सफलता दर (%)'
    },
    Assamese: {
      title: 'আশংকা বিশ্লেষণ আৰু ভৱিষ্যদ্বাণী',
      overallRisk: 'সামগ্ৰিক আশংকা স্ক\'ৰ',
      riskBreakdown: 'আশংকা শ্ৰেণী বিৱৰণ',
      benchmarkComparison: 'বেঞ্চমাৰ্ক তুলনা',
      timelineRisk: 'সময়সীমা আশংকা বিশ্লেষণ',
      riskFactors: 'মুখ্য আশংকা কাৰক',
      predictions: 'AI ভৱিষ্যদ্বাণী',
      mitigation: 'প্ৰশমন কৌশল',
      downloadReport: 'আশংকা প্ৰতিবে���ন ডাউনল\'ড কৰক',
      low: 'কম',
      medium: 'মধ্যম',
      high: 'উচ্চ',
      budget: 'বাজেট (₹কোটি)',
      timeline: 'সময়সীমা (মাহ)',
      successRate: 'সফলতাৰ হাৰ (%)'
    }
  };

  const t = translations[language];

  const overallRiskScore = Math.round(riskCategories.reduce((sum, risk) => sum + risk.score, 0) / riskCategories.length);

  const getRiskLevel = (score: number) => {
    if (score <= 35) return { level: t.low, color: 'text-green-600', variant: 'default' as const };
    if (score <= 65) return { level: t.medium, color: 'text-orange-600', variant: 'secondary' as const };
    return { level: t.high, color: 'text-red-600', variant: 'destructive' as const };
  };

  const riskLevel = getRiskLevel(overallRiskScore);

  return (
    <div className="space-y-6">
      {/* Overall Risk Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            {t.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h3>{t.overallRisk}</h3>
              <div className={`text-3xl font-semibold ${riskLevel.color}`}>
                {overallRiskScore}%
              </div>
              <Badge variant={riskLevel.variant}>{riskLevel.level} Risk</Badge>
            </div>
            
            <div className="space-y-2">
              <h3>Project Success Probability</h3>
              <div className="text-3xl font-semibold text-green-600">
                {100 - overallRiskScore}%
              </div>
              <Progress value={100 - overallRiskScore} className="h-3" />
            </div>

            <div className="space-y-2">
              <h3>Risk Trend</h3>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                <span className="text-green-600 font-medium">Improving</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Risk reduced by 12% since initial assessment
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>{t.riskBreakdown}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {riskCategories.map((risk, index) => (
              <motion.div
                key={index}
                className="p-4 border rounded-lg"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">{risk.name}</h4>
                  <Badge variant={getRiskLevel(risk.score).variant}>
                    {getRiskLevel(risk.score).level}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Risk Score</span>
                    <span className="font-semibold">{risk.score}%</span>
                  </div>
                  <Progress value={risk.score} className="h-3" />
                  
                  <div className="text-sm">
                    <p className="text-muted-foreground mb-2">Key Factors:</p>
                    <ul className="list-disc list-inside space-y-1">
                      {risk.factors.map((factor, idx) => (
                        <li key={idx} className="text-sm">{factor}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="p-2 bg-muted rounded text-sm">
                    <span className="font-medium">Prediction: </span>
                    {risk.prediction}
                  </div>

                  {/* Explainable AI Section */}
                  <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded">
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">AI Explanation</span>
                    </div>
                    <p className="text-xs text-blue-700">{risk.explanation}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Benchmark Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart className="h-5 w-5" />
            {t.benchmarkComparison}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={benchmarkData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="budget" fill="hsl(var(--chart-1))" name={t.budget} />
              <Bar dataKey="timeline" fill="hsl(var(--chart-2))" name={t.timeline} />
              <Bar dataKey="success" fill="hsl(var(--chart-3))" name={t.successRate} />
            </BarChart>
          </ResponsiveContainer>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="text-center p-3 bg-orange-50 rounded">
              <div className="flex items-center justify-center gap-2 mb-1">
                <DollarSign className="h-4 w-4 text-orange-600" />
                <span className="font-medium">Budget Analysis</span>
              </div>
              <p className="text-sm text-muted-foreground">
                7% higher than similar projects
              </p>
            </div>
            
            <div className="text-center p-3 bg-green-50 rounded">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Clock className="h-4 w-4 text-green-600" />
                <span className="font-medium">Timeline Analysis</span>
              </div>
              <p className="text-sm text-muted-foreground">
                14% faster than average
              </p>
            </div>
            
            <div className="text-center p-3 bg-blue-50 rounded">
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingUp className="h-4 w-4 text-blue-600" />
                <span className="font-medium">Success Probability</span>
              </div>
              <p className="text-sm text-muted-foreground">
                4% above average success rate
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline Risk Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>{t.timelineRisk}</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={timelineRiskData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="risk" 
                stroke="hsl(var(--chart-1))" 
                fill="hsl(var(--chart-1))"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <h4 className="font-medium mb-2">High Risk Periods</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span>Month 13-18: Construction peak phase</span>
                </li>
                <li className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                  <span>Month 7-12: Foundation & infrastructure</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Mitigation Strategies</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Info className="h-4 w-4 text-blue-500" />
                  <span>Parallel processing during peak phases</span>
                </li>
                <li className="flex items-center gap-2">
                  <Info className="h-4 w-4 text-blue-500" />
                  <span>Weather contingency planning</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benchmark Analysis */}
      <BenchmarkAnalysis dprData={dprData} language={language} />

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          {t.downloadReport}
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4" />
          Generate Mitigation Plan
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <Target className="h-4 w-4" />
          View Similar Projects
        </Button>
      </div>
    </div>
  );
};