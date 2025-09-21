import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { CheckCircle, XCircle, MessageSquare, Clock, User, FileText, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

interface ReviewerWorkflowProps {
  dprData: any;
  language: string;
}

const auditTrail = [
  {
    id: 1,
    action: 'DPR Uploaded',
    user: 'Project Officer Sharma',
    timestamp: '2024-01-15 10:30 AM',
    details: 'Initial DPR submission for Guwahati-Shillong Highway project'
  },
  {
    id: 2,
    action: 'AI Analysis Completed',
    user: 'AutoDPR System',
    timestamp: '2024-01-15 10:35 AM',
    details: 'Quality Score: 78%, Risk Level: Medium, Compliance: 85%'
  },
  {
    id: 3,
    action: 'Assigned for Review',
    user: 'Senior Review Officer Patel',
    timestamp: '2024-01-15 11:00 AM',
    details: 'Assigned to technical review team for detailed assessment'
  },
  {
    id: 4,
    action: 'Comments Added',
    user: 'Technical Reviewer Das',
    timestamp: '2024-01-16 02:15 PM',
    details: 'Requested clarification on environmental impact assessment'
  }
];

const reviewChecklist = [
  { item: 'Project objectives clearly defined', status: 'checked' },
  { item: 'Budget allocation justified', status: 'checked' },
  { item: 'Timeline realistic and achievable', status: 'checked' },
  { item: 'Environmental clearances obtained', status: 'pending' },
  { item: 'Stakeholder consultation completed', status: 'checked' },
  { item: 'Risk assessment comprehensive', status: 'partial' },
  { item: 'Legal compliance verified', status: 'pending' }
];

export const ReviewerWorkflow: React.FC<ReviewerWorkflowProps> = ({ dprData, language }) => {
  const [reviewComment, setReviewComment] = useState('');
  const [reviewStatus, setReviewStatus] = useState('pending');

  const translations = {
    English: {
      title: 'Reviewer Workflow',
      currentStatus: 'Current Status',
      reviewChecklist: 'Review Checklist',
      auditTrail: 'Audit Trail',
      addComments: 'Add Review Comments',
      approve: 'Approve DPR',
      reject: 'Reject DPR',
      requestRevision: 'Request Revision',
      submitReview: 'Submit Review',
      checked: 'Completed',
      pending: 'Pending',
      partial: 'Partial',
      placeholder: 'Enter your review comments here...',
      approved: 'Approved',
      rejected: 'Rejected',
      underReview: 'Under Review',
      revision: 'Revision Required'
    },
    Hindi: {
      title: 'समीक्षक कार्यप्रवाह',
      currentStatus: 'वर्तमान स्थिति',
      reviewChecklist: 'समीक्षा चेकलिस्ट',
      auditTrail: 'ऑडिट ट्रेल',
      addComments: 'समीक्षा टिप्पणी जोड़ें',
      approve: 'DPR अनुमोदित करें',
      reject: 'DPR अस्वीकार करें',
      requestRevision: 'संशोधन का अनुरोध करें',
      submitReview: 'समीक्षा जमा करें',
      checked: 'पूर्ण',
      pending: 'लंबित',
      partial: 'आंशिक',
      placeholder: 'यहाँ अपनी समीक्षा टिप्पणी दर्ज करें...',
      approved: 'अनुमोदित',
      rejected: 'अस्वीकृत',
      underReview: 'समीक्षाधीन',
      revision: 'संशोधन आवश्यक'
    },
    Assamese: {
      title: 'পৰ্যালোচক কাৰ্যপ্ৰবাহ',
      currentStatus: 'বৰ্তমান স্থিতি',
      reviewChecklist: 'পৰ্যালোচনা তালিকা',
      auditTrail: 'অডিট ট্ৰেইল',
      addComments: 'পৰ্যালোচনা মন্তব্য যোগ কৰক',
      approve: 'DPR অনুমোদন কৰক',
      reject: 'DPR প্ৰত্যাখ্যান কৰক',
      requestRevision: 'সংশোধনৰ অনুৰোধ কৰক',
      submitReview: 'পৰ্যালোচনা জমা দিয়ক',
      checked: 'সম্পূৰ্ণ',
      pending: 'বিচাৰাধীন',
      partial: 'আংশিক',
      placeholder: 'ইয়াত আপোনাৰ পৰ্যালোচনা মন্তব্য দিয়ক...',
      approved: 'অনুমোদিত',
      rejected: 'প্ৰত্যাখ্যাত',
      underReview: 'পৰ্যালোচনাধীন',
      revision: 'সংশোধন প্ৰয়োজন'
    }
  };

  const t = translations[language];

  const handleApprove = () => {
    setReviewStatus('approved');
    // Handle approval logic
  };

  const handleReject = () => {
    setReviewStatus('rejected');
    // Handle rejection logic
  };

  const handleRequestRevision = () => {
    setReviewStatus('revision');
    // Handle revision request logic
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'checked':
        return 'text-green-600';
      case 'pending':
        return 'text-red-600';
      case 'partial':
        return 'text-orange-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'checked':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'partial':
        return <AlertTriangle className="h-4 w-4 text-orange-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            {t.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="mb-2">{t.currentStatus}</h3>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {t.underReview}
              </Badge>
            </div>

            <div>
              <h3 className="mb-2">Assigned Reviewer</h3>
              <div className="flex items-center gap-2">
                <Avatar>
                  <AvatarFallback>SP</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">Sr. Officer Patel</p>
                  <p className="text-sm text-muted-foreground">Technical Review Team</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-2">Priority Level</h3>
              <Badge variant="destructive">High Priority</Badge>
              <p className="text-sm text-muted-foreground mt-1">
                Due: 2024-01-20
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Review Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>{t.reviewChecklist}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {reviewChecklist.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-between p-3 border rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center gap-3">
                  {getStatusIcon(item.status)}
                  <span>{item.item}</span>
                </div>
                <Badge 
                  variant={item.status === 'checked' ? 'default' : item.status === 'partial' ? 'secondary' : 'destructive'}
                >
                  {item.status === 'checked' ? t.checked : item.status === 'partial' ? t.partial : t.pending}
                </Badge>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Review Comments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            {t.addComments}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              placeholder={t.placeholder}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              className="min-h-32"
            />
            
            <div className="flex gap-3">
              <Button 
                onClick={handleApprove}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4" />
                {t.approve}
              </Button>
              
              <Button 
                variant="destructive"
                onClick={handleReject}
                className="flex items-center gap-2"
              >
                <XCircle className="h-4 w-4" />
                {t.reject}
              </Button>
              
              <Button 
                variant="outline"
                onClick={handleRequestRevision}
                className="flex items-center gap-2"
              >
                <AlertTriangle className="h-4 w-4" />
                {t.requestRevision}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Trail */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {t.auditTrail}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {auditTrail.map((entry, index) => (
              <motion.div
                key={entry.id}
                className="flex gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                  {index < auditTrail.length - 1 && (
                    <div className="w-px h-16 bg-border mt-2" />
                  )}
                </div>
                
                <div className="flex-1 pb-4">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium">{entry.action}</h4>
                    <span className="text-sm text-muted-foreground">
                      {entry.timestamp}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">
                    by {entry.user}
                  </p>
                  <p className="text-sm">{entry.details}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Status Update */}
      {reviewStatus !== 'pending' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 bg-green-50 border border-green-200 rounded-lg"
        >
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="font-medium text-green-800">
              Review Status Updated: {reviewStatus === 'approved' ? t.approved : reviewStatus === 'rejected' ? t.rejected : t.revision}
            </span>
          </div>
          <p className="text-sm text-green-700 mt-1">
            The DPR status has been updated and relevant stakeholders have been notified.
          </p>
        </motion.div>
      )}
    </div>
  );
};