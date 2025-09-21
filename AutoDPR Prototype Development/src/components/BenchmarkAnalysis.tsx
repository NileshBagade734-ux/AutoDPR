import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, LineChart, Line } from 'recharts';
import { TrendingUp, TrendingDown, Target, AlertTriangle, CheckCircle } from 'lucide-react';

interface BenchmarkAnalysisProps {
  dprData: any;
  language: string;
}

export const BenchmarkAnalysis: React.FC<BenchmarkAnalysisProps> = ({ dprData, language }) => {
  const benchmarkData = dprData.benchmarkData || {
    comparison: {
      cost: { current: 450, average: 390, deviation: 15 },
      timeline: { current: 24, average: 26, deviation: -8 },
      successRate: { predicted: 82, average: 78 }
    },
    similarProjects: [
      { name: 'Project A', cost: 380, timeline: 22, success: 85 },
      { name: 'Project B', cost: 420, timeline: 26, success: 78 },
      { name: 'Current DPR', cost: 450, timeline: 24, success: 82 }
    ],
    insights: [
      'Budget is 15% higher than similar projects',
      'Timeline is 8% shorter than typical projects'
    ]
  };

  const performanceData = [
    { metric: 'Cost Efficiency', current: 85, benchmark: 78, target: 90 },
    { metric: 'Timeline Optimization', current: 92, benchmark: 85, target: 95 },
    { metric: 'Risk Management', current: 76, benchmark: 72, target: 85 },
    { metric: 'Compliance Score', current: dprData.complianceScore, benchmark: 80, target: 90 }
  ];

  const riskComparisonData = [
    { project: 'Similar Avg', budgetRisk: 45, timelineRisk: 35, envRisk: 25, legalRisk: 30 },
    { project: 'Best Practice', budgetRisk: 20, timelineRisk: 15, envRisk: 10, legalRisk: 15 },
    { project: 'Current DPR', budgetRisk: dprData.riskAnalysis?.budget?.score || 50, timelineRisk: dprData.riskAnalysis?.timeline?.score || 40, envRisk: dprData.riskAnalysis?.environmental?.score || 30, legalRisk: dprData.riskAnalysis?.legal?.score || 35 }
  ];

  const getDeviationColor = (deviation: number) => {
    if (deviation > 15) return 'text-red-600';
    if (deviation > 5) return 'text-orange-600';
    if (deviation < -5) return 'text-green-600';
    return 'text-blue-600';
  };

  const getDeviationIcon = (deviation: number) => {
    if (Math.abs(deviation) <= 5) return <Target className="h-4 w-4 text-blue-600" />;
    return deviation > 0 ? <TrendingUp className="h-4 w-4 text-red-600" /> : <TrendingDown className="h-4 w-4 text-green-600" />;
  };

  return (
    <div className="space-y-6">
      {/* Benchmark Comparison Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Benchmark Comparison Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium">Budget Analysis</h4>
              <div className="text-2xl font-semibold">₹{benchmarkData.comparison.cost.current} Cr</div>
              <div className="flex items-center gap-2">
                {getDeviationIcon(benchmarkData.comparison.cost.deviation)}
                <span className={`text-sm ${getDeviationColor(benchmarkData.comparison.cost.deviation)}`}>
                  {benchmarkData.comparison.cost.deviation > 0 ? '+' : ''}{benchmarkData.comparison.cost.deviation}% vs average
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                Average: ₹{benchmarkData.comparison.cost.average} Cr
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Timeline Analysis</h4>
              <div className="text-2xl font-semibold">{benchmarkData.comparison.timeline.current} months</div>
              <div className="flex items-center gap-2">
                {getDeviationIcon(benchmarkData.comparison.timeline.deviation)}
                <span className={`text-sm ${getDeviationColor(benchmarkData.comparison.timeline.deviation)}`}>
                  {benchmarkData.comparison.timeline.deviation > 0 ? '+' : ''}{benchmarkData.comparison.timeline.deviation}% vs average
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                Average: {benchmarkData.comparison.timeline.average} months
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Success Prediction</h4>
              <div className="text-2xl font-semibold text-green-600">{benchmarkData.comparison.successRate.predicted}%</div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-600">
                  +{benchmarkData.comparison.successRate.predicted - benchmarkData.comparison.successRate.average}% vs average
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                Average: {benchmarkData.comparison.successRate.average}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics vs Benchmarks</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="metric" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="current" fill="hsl(var(--chart-1))" name="Current DPR" />
              <Bar dataKey="benchmark" fill="hsl(var(--chart-2))" name="Industry Benchmark" />
              <Bar dataKey="target" fill="hsl(var(--chart-3))" name="Best Practice Target" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Risk Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Risk Profile Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={riskComparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="project" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="budgetRisk" stackId="a" fill="#ef4444" name="Budget Risk" />
              <Bar dataKey="timelineRisk" stackId="a" fill="#f97316" name="Timeline Risk" />
              <Bar dataKey="envRisk" stackId="a" fill="#eab308" name="Environmental Risk" />
              <Bar dataKey="legalRisk" stackId="a" fill="#8b5cf6" name="Legal Risk" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Similar Projects Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Similar Projects Database</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <ResponsiveContainer width="100%" height={250}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="cost" name="Cost (₹Cr)" />
                <YAxis dataKey="success" name="Success Rate %" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Similar Projects" data={benchmarkData.similarProjects} fill="hsl(var(--chart-1))" />
              </ScatterChart>
            </ResponsiveContainer>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-3">Key Insights</h4>
                <ul className="space-y-2">
                  {benchmarkData.insights.map((insight, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-medium mb-3">Recommendations</h4>
                <div className="space-y-2 text-sm">
                  {benchmarkData.comparison.cost.deviation > 10 && (
                    <div className="flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-red-500 mt-0.5" />
                      <span>Review budget allocation - consider cost optimization strategies</span>
                    </div>
                  )}
                  {benchmarkData.comparison.timeline.deviation < -10 && (
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5" />
                      <span>Timeline appears aggressive - validate feasibility with similar projects</span>
                    </div>
                  )}
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Project parameters align well with successful similar initiatives</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sector-wise Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Sector Performance Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">{dprData.sector} Sector</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Avg Success Rate:</span>
                  <span className="font-medium">78%</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg Cost Overrun:</span>
                  <span className="font-medium">12%</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg Delay:</span>
                  <span className="font-medium">3.2 months</span>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Regional Performance</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Northeast Region:</span>
                  <span className="font-medium">82%</span>
                </div>
                <div className="flex justify-between">
                  <span>Similar Climate:</span>
                  <span className="font-medium">79%</span>
                </div>
                <div className="flex justify-between">
                  <span>Assam State:</span>
                  <span className="font-medium">85%</span>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Best Practices</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 text-green-500 mt-0.5" />
                  <span>Detailed stakeholder engagement</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 text-green-500 mt-0.5" />
                  <span>Robust risk mitigation plans</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 text-green-500 mt-0.5" />
                  <span>Regular monitoring framework</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};