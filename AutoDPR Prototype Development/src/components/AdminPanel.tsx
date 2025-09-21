import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import { 
  Settings,
  Users,
  FileText,
  Shield,
  BarChart3,
  Activity,
  Download,
  Eye,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Award,
  Globe
} from 'lucide-react';

interface AdminPanelProps {
  language: string;
  translations: any;
  user: any;
  onNavigate: (page: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  language,
  translations: t,
  user,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for admin dashboard
  const systemMetrics = {
    totalUsers: 1247,
    activeDPRs: 156,
    completedAnalyses: 1847,
    systemUptime: 99.8,
    avgProcessingTime: 3.2,
    errorRate: 0.2
  };

  const recentDPRs = [
    {
      id: 'DPR-2024-089',
      title: 'Rural Healthcare Center - Tezpur',
      submittedBy: 'Dr. Anjali Sharma',
      department: 'Health & FW',
      state: 'Assam',
      status: 'Under Review',
      qualityScore: 82,
      submittedAt: '2024-03-15',
      priority: 'High'
    },
    {
      id: 'DPR-2024-088',
      title: 'Highway Connectivity - Imphal',
      submittedBy: 'Eng. Ravi Kumar',
      department: 'PWD',
      state: 'Manipur',
      status: 'Approved',
      qualityScore: 91,
      submittedAt: '2024-03-14',
      priority: 'Medium'
    },
    {
      id: 'DPR-2024-087',
      title: 'Digital Library Network - Shillong',
      submittedBy: 'Prof. Mary Lyngdoh',
      department: 'Education',
      state: 'Meghalaya',
      status: 'Needs Revision',
      qualityScore: 67,
      submittedAt: '2024-03-13',
      priority: 'Low'
    },
    {
      id: 'DPR-2024-086',
      title: 'Sustainable Tourism Hub - Kohima',
      submittedBy: 'Mr. John Angami',
      department: 'Tourism',
      state: 'Nagaland',
      status: 'Processing',
      qualityScore: 75,
      submittedAt: '2024-03-12',
      priority: 'Medium'
    }
  ];

  const userManagement = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      email: 'rajesh.kumar@mdoner.gov.in',
      role: 'Senior Project Officer',
      department: 'Ministry of DoNER',
      lastActive: '2024-03-15',
      status: 'Active',
      dprsSubmitted: 23
    },
    {
      id: 2,
      name: 'Ms. Priya Singh',
      email: 'priya.singh@assam.gov.in',
      role: 'Project Reviewer',
      department: 'Govt of Assam',
      lastActive: '2024-03-14',
      status: 'Active',
      dprsSubmitted: 18
    },
    {
      id: 3,
      name: 'Eng. Amit Chakraborty',
      email: 'amit.c@tripura.gov.in',
      role: 'Technical Officer',
      department: 'Govt of Tripura',
      lastActive: '2024-03-10',
      status: 'Inactive',
      dprsSubmitted: 12
    }
  ];

  const auditLogs = [
    {
      timestamp: '2024-03-15 14:30:25',
      user: 'Dr. Rajesh Kumar',
      action: 'DPR Upload',
      resource: 'DPR-2024-089',
      status: 'Success',
      ip: '192.168.1.100'
    },
    {
      timestamp: '2024-03-15 13:45:12',
      user: 'Ms. Priya Singh',
      action: 'DPR Review',
      resource: 'DPR-2024-088',
      status: 'Success',
      ip: '192.168.1.101'
    },
    {
      timestamp: '2024-03-15 12:20:08',
      user: 'System Admin',
      action: 'User Role Update',
      resource: 'User-1247',
      status: 'Success',
      ip: '10.0.0.1'
    },
    {
      timestamp: '2024-03-15 11:15:33',
      user: 'Eng. Amit Chakraborty',
      action: 'Login Attempt',
      resource: 'Authentication',
      status: 'Failed',
      ip: '192.168.1.102'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case 'Under Review':
        return <Badge className="bg-blue-100 text-blue-800">Under Review</Badge>;
      case 'Needs Revision':
        return <Badge className="bg-red-100 text-red-800">Needs Revision</Badge>;
      case 'Processing':
        return <Badge className="bg-yellow-100 text-yellow-800">Processing</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <Badge variant="destructive">High</Badge>;
      case 'Medium':
        return <Badge variant="secondary">Medium</Badge>;
      case 'Low':
        return <Badge variant="outline">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {language === 'English' ? 'Admin Control Panel' : 
                 language === 'Hindi' ? 'प्रशासन नियंत्रण पैनल' : 
                 'প্ৰশাসন নিয়ন্ত্ৰণ পেনেল'}
              </h1>
              <p className="text-gray-600">
                {language === 'English' ? 'System management and oversight dashboard' : 
                 language === 'Hindi' ? 'सिस्टम प्रबंधन और निरीक्षण डैशबोर्ड' : 
                 'ছিস্টেম ব্যৱস্থাপনা আৰু তদাৰকি ডেছব\'ৰ্ড'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Avatar>
              <AvatarFallback className="bg-purple-600 text-white">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <div className="font-medium">{user.name}</div>
              <div className="text-gray-500">{user.role}</div>
            </div>
          </div>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-8">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            {language === 'English' ? 'Overview' : language === 'Hindi' ? 'अवलोकन' : 'অৱলোকন'}
          </TabsTrigger>
          <TabsTrigger value="dprs" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            {language === 'English' ? 'DPR Management' : language === 'Hindi' ? 'DPR प्रबंधन' : 'DPR ব্যৱস্থাপনা'}
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            {language === 'English' ? 'User Management' : language === 'Hindi' ? 'उपयोगकर्ता प्रबंधन' : 'ব্যৱহাৰকাৰী ব্যৱস্থাপনা'}
          </TabsTrigger>
          <TabsTrigger value="audit" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            {language === 'English' ? 'Audit Logs' : language === 'Hindi' ? 'ऑडिट लॉग' : 'অডিট লগ'}
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            {language === 'English' ? 'System Settings' : language === 'Hindi' ? 'सिस्टम सेटिंग्स' : 'ছিস্টেম ছেটিংছ'}
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* System Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-0">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-800">{systemMetrics.totalUsers}</div>
                  <div className="text-sm text-blue-700">
                    {language === 'English' ? 'Total Users' : language === 'Hindi' ? 'कुल उपयोगकर्ता' : 'মুঠ ব্যৱহাৰকাৰী'}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-0">
                <CardContent className="p-4 text-center">
                  <FileText className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-800">{systemMetrics.activeDPRs}</div>
                  <div className="text-sm text-green-700">
                    {language === 'English' ? 'Active DPRs' : language === 'Hindi' ? 'सक्रिय DPR' : 'সক্ৰিয় DPR'}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-0">
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-purple-800">{systemMetrics.completedAnalyses}</div>
                  <div className="text-sm text-purple-700">
                    {language === 'English' ? 'Completed' : language === 'Hindi' ? 'पूर्ण' : 'সম্পূৰ্ণ'}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-0">
                <CardContent className="p-4 text-center">
                  <Activity className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-yellow-800">{systemMetrics.systemUptime}%</div>
                  <div className="text-sm text-yellow-700">
                    {language === 'English' ? 'Uptime' : language === 'Hindi' ? 'अपटाइम' : 'আপটাইম'}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-0">
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-indigo-800">{systemMetrics.avgProcessingTime}s</div>
                  <div className="text-sm text-indigo-700">
                    {language === 'English' ? 'Avg Processing' : language === 'Hindi' ? 'औसत प्रसंस्करण' : 'গড় প্ৰক্ৰিয়াকৰণ'}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-50 to-red-100 border-0">
                <CardContent className="p-4 text-center">
                  <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-red-800">{systemMetrics.errorRate}%</div>
                  <div className="text-sm text-red-700">
                    {language === 'English' ? 'Error Rate' : language === 'Hindi' ? 'त्रुटि दर' : 'ত্ৰুটিৰ হাৰ'}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  {language === 'English' ? 'Recent DPR Submissions' : 
                   language === 'Hindi' ? 'हाल की DPR प्रस्तुतियां' : 
                   'শেহতীয়া DPR দাখিল'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentDPRs.slice(0, 3).map((dpr) => (
                    <div key={dpr.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{dpr.title}</h4>
                        <p className="text-sm text-gray-600">
                          {dpr.submittedBy} • {dpr.department} • {dpr.state}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-sm font-medium">{dpr.qualityScore}%</div>
                          <Progress value={dpr.qualityScore} className="w-16 h-2" />
                        </div>
                        {getStatusBadge(dpr.status)}
                        {getPriorityBadge(dpr.priority)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* DPR Management Tab */}
        <TabsContent value="dprs" className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {language === 'English' ? 'DPR Management Dashboard' : 
                     language === 'Hindi' ? 'DPR प्रबंधन डैशबोर्ड' : 
                     'DPR ব্যৱস্থাপনা ডেছব\'ৰ্ড'}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>DPR ID</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Submitted By</TableHead>
                      <TableHead>State</TableHead>
                      <TableHead>Quality Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentDPRs.map((dpr) => (
                      <TableRow key={dpr.id}>
                        <TableCell className="font-medium">{dpr.id}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{dpr.title}</div>
                            <div className="text-sm text-gray-500">{dpr.department}</div>
                          </div>
                        </TableCell>
                        <TableCell>{dpr.submittedBy}</TableCell>
                        <TableCell>{dpr.state}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={dpr.qualityScore} className="w-16 h-2" />
                            <span className="text-sm font-medium">{dpr.qualityScore}%</span>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(dpr.status)}</TableCell>
                        <TableCell>{getPriorityBadge(dpr.priority)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* User Management Tab */}
        <TabsContent value="users" className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {language === 'English' ? 'User Management' : 
                     language === 'Hindi' ? 'उपयोगकर्ता प्रबंधन' : 
                     'ব্যৱহাৰকাৰী ব্যৱস্থাপনা'}
                  </CardTitle>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    {language === 'English' ? 'Add User' : language === 'Hindi' ? 'उपयोगकर्ता जोड़ें' : 'ব্যৱহাৰকাৰী যোগ কৰক'}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead>DPRs Submitted</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userManagement.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>
                                {user.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{user.name}</div>
                              <div className="text-sm text-gray-500">{user.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{user.role}</TableCell>
                        <TableCell>{user.department}</TableCell>
                        <TableCell>{user.lastActive}</TableCell>
                        <TableCell>{user.dprsSubmitted}</TableCell>
                        <TableCell>
                          <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Shield className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-600">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Audit Logs Tab */}
        <TabsContent value="audit" className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  {language === 'English' ? 'System Audit Trail' : 
                   language === 'Hindi' ? 'सिस्टम ऑडिट ट्रेल' : 
                   'ছিস্টেম অডিট ট্ৰেইল'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Resource</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>IP Address</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditLogs.map((log, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                        <TableCell>{log.user}</TableCell>
                        <TableCell>{log.action}</TableCell>
                        <TableCell className="font-mono">{log.resource}</TableCell>
                        <TableCell>
                          <Badge variant={log.status === 'Success' ? 'default' : 'destructive'}>
                            {log.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{log.ip}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* System Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-600" />
                  {language === 'English' ? 'System Configuration' : 
                   language === 'Hindi' ? 'सिस्टम कॉन्फ़िगरेशन' : 
                   'ছিস্টেম কনফিগাৰেশ্বন'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>AI Analysis Timeout</span>
                  <span className="font-mono">300s</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Max File Size</span>
                  <span className="font-mono">50MB</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Concurrent Processing</span>
                  <span className="font-mono">10 files</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Data Retention</span>
                  <span className="font-mono">5 years</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-green-600" />
                  {language === 'English' ? 'Localization Settings' : 
                   language === 'Hindi' ? 'स्थानीयकरण सेटिंग्स' : 
                   'স্থানীয়কৰণ ছেটিংছ'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Default Language</span>
                  <Badge>English</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Supported Languages</span>
                  <div className="flex gap-1">
                    <Badge variant="outline">EN</Badge>
                    <Badge variant="outline">HI</Badge>
                    <Badge variant="outline">AS</Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span>Timezone</span>
                  <span className="font-mono">IST (UTC+5:30)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Date Format</span>
                  <span className="font-mono">DD/MM/YYYY</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
};