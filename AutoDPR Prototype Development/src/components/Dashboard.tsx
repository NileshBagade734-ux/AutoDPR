import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, AlertTriangle, CheckCircle, Clock, FileText, DollarSign } from 'lucide-react';

interface DashboardProps {
  dprData: any;
  language: string;
}

const riskData = [
  { name: 'Budget Risk', value: 35, color: '#ef4444' },
  { name: 'Timeline Risk', value: 25, color: '#f97316' },
  { name: 'Environmental Risk', value: 20, color: '#eab308' },
  { name: 'Legal Risk', value: 20, color: '#22c55e' }
];

const complianceData = [
  { section: 'Project Overview', compliance: 95 },
  { section: 'Budget Analysis', compliance: 88 },
  { section: 'Timeline', compliance: 78 },
  { section: 'Environmental', compliance: 45 },
  { section: 'Legal Clearance', compliance: 92 },
  { section: 'Stakeholder', compliance: 67 }
];

export const Dashboard: React.FC<DashboardProps> = ({ dprData, language }) => {
  const translations = {
    English: {
      overview: 'Project Overview',
      dprQuality: 'DPR Quality Index',
      riskAssessment: 'Risk Assessment',
      complianceBreakdown: 'Compliance Breakdown',
      totalProjects: 'Total Projects',
      avgQualityScore: 'Avg Quality Score',
      highRiskProjects: 'High Risk Projects',
      pendingReviews: 'Pending Reviews',
      projectCost: 'Project Cost',
      timeline: 'Timeline',
      status: 'Status',
      riskLevel: 'Risk Level'
    },
    Hindi: {
      overview: 'परियोजना अवलोकन',
      dprQuality: 'DPR गुणवत्ता सूचकांक',
      riskAssessment: 'जोखिम मूल्यांकन',
      complianceBreakdown: 'अनुपालन विवरण',
      totalProjects: 'कुल परियोजनाएं',
      avgQualityScore: 'औसत गुणवत्ता स्कोर',
      highRiskProjects: 'उच्च जोखिम परियोजनाएं',
      pendingReviews: 'लंबित समीक्षाएं',
      projectCost: 'परियोजना लागत',
      timeline: 'समयरेखा',
      status: 'स्थिति',
      riskLevel: 'जोखिम स्तर'
    },
    Assamese: {
      overview: 'প্ৰকল্প অৱলোকন',
      dprQuality: 'DPR গুণগত সূচক',
      riskAssessment: 'আশংকা মূল্যায়ন',
      complianceBreakdown: 'অনুসৰণ বিৱৰণ',
      totalProjects: 'মুঠ প্ৰকল্প',
      avgQualityScore: 'গড় গুণগত স্ক\'ৰ',
      highRiskProjects: 'উচ্চ আশংকা প্ৰকল্প',
      pendingReviews: 'বিচাৰাধীন পৰ্যালোচনা',
      projectCost: 'প্ৰকল্প ব্যয়',
      timeline: 'সময়সীমা',
      status: 'স্থিতি',
      riskLevel: 'আশংকা স্তৰ'
    }
  };

  const t = translations[language];

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground mb-1">{t.totalProjects}</p>
                <p className="text-2xl">156</p>
              </div>
              <FileText className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground mb-1">{t.avgQualityScore}</p>
                <p className="text-2xl">82%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground mb-1">{t.highRiskProjects}</p>
                <p className="text-2xl">23</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground mb-1">{t.pendingReviews}</p>
                <p className="text-2xl">34</p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current DPR Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {t.overview}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h3 className="mb-2">{dprData.title}</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t.projectCost}:</span>
                  <span>{dprData.cost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t.timeline}:</span>
                  <span>{dprData.timeline}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t.status}:</span>
                  <Badge variant="outline">{dprData.status}</Badge>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-2">{t.dprQuality}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Quality Score</span>
                  <span className="font-semibold">{dprData.qualityScore}%</span>
                </div>
                <Progress value={dprData.qualityScore} className="h-2" />
              </div>
            </div>

            <div>
              <h4 className="mb-2">{t.riskLevel}</h4>
              <Badge variant={dprData.riskLevel === 'High' ? 'destructive' : dprData.riskLevel === 'Medium' ? 'secondary' : 'default'}>
                {dprData.riskLevel} Risk
              </Badge>
            </div>

            <div>
              <h4 className="mb-2">Compliance</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Overall</span>
                  <span className="font-semibold">{dprData.complianceScore}%</span>
                </div>
                <Progress value={dprData.complianceScore} className="h-2" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t.riskAssessment}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {riskData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t.complianceBreakdown}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={complianceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="section" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  fontSize={12}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="compliance" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};