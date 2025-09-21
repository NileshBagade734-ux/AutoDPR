import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Upload, FileText, CheckCircle, AlertCircle, File, Brain, Search, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';
import { simulatePDFExtraction, predictRisks, generateBenchmarkData } from './PDFProcessor';

interface DPRUploadProps {
  onUpload: (dprData: any) => void;
  language: string;
}

export const DPRUpload: React.FC<DPRUploadProps> = ({ onUpload, language }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [extractedData, setExtractedData] = useState(null);

  const translations = {
    English: {
      title: 'Upload DPR Document',
      subtitle: 'Upload your Detailed Project Report for AI-powered analysis',
      dragDrop: 'Drag & drop your DPR file here, or click to browse',
      supportedFormats: 'Supported formats: PDF, DOCX (Max 50MB)',
      processing: 'Processing Document...',
      extracting: 'Extracting text and metadata...',
      analyzing: 'Analyzing compliance and quality...',
      completed: 'Analysis Completed!',
      proceedToAssessment: 'Proceed to Quality Assessment',
      uploadNew: 'Upload New Document',
      extractedInfo: 'Extracted Information',
      projectTitle: 'Project Title',
      estimatedCost: 'Estimated Cost',
      duration: 'Project Duration',
      sector: 'Sector',
      state: 'State'
    },
    Hindi: {
      title: 'DPR दस्तावेज़ अपलोड करें',
      subtitle: 'AI-संचालित विश्लेषण के लिए अपनी विस्तृत परियोजना रिपोर्ट अपलोड करें',
      dragDrop: 'अपनी DPR फ़ाइल यहाँ खींचें और छोड़ें, या ब्राउज़ करने के लिए क्लिक करें',
      supportedFormats: 'समर्थित प्रारूप: PDF, DOCX (अधिकतम 50MB)',
      processing: 'दस्तावेज़ प्रसंस्करण...',
      extracting: 'पाठ और मेटाडेटा निकाला जा रहा है...',
      analyzing: 'अनुपालन और गुणवत्ता का विश्लेषण...',
      completed: 'विश्लेषण पूर्ण!',
      proceedToAssessment: 'गुणवत्ता मूल्यांकन पर जाएं',
      uploadNew: 'नया दस्तावेज़ अपलोड करें',
      extractedInfo: 'निकाली गई जानकारी',
      projectTitle: 'परियोजना शीर्षक',
      estimatedCost: 'अनुमानित लागत',
      duration: 'परियोजना अवधि',
      sector: 'क्षेत्र',
      state: 'राज्य'
    },
    Assamese: {
      title: 'DPR দস্তাবেজ আপল\'ড কৰক',
      subtitle: 'AI-চালিত বিশ্লেষণৰ বাবে আপোনাৰ বিশদ প্ৰকল্প প্ৰতিবেদন আপল\'ড কৰক',
      dragDrop: 'আপোনাৰ DPR ফাইল ইয়াত টানি আনি এৰি দিয়ক, বা ব্ৰাউজ কৰিবলৈ ক্লিক কৰক',
      supportedFormats: 'সমৰ্থিত বিন্যাস: PDF, DOCX (সৰ্বোচ্চ 50MB)',
      processing: 'দস্তাবেজ প্ৰক্ৰিয়াকৰণ...',
      extracting: 'পাঠ আৰু মেটাডেটা উলিওৱা হৈছে...',
      analyzing: 'অনুসৰণ আৰু গুণগততাৰ বিশ্লেষণ...',
      completed: 'বিশ্লেষণ সম্পূৰ্ণ!',
      proceedToAssessment: 'গুণগত মূল্যায়নলৈ যাওক',
      uploadNew: 'নতুন দস্তাবেজ আপল\'ড কৰক',
      extractedInfo: 'উলিওৱা তথ্য',
      projectTitle: 'প্ৰকল্প শীৰ্ষক',
      estimatedCost: 'আনুমানিক ব্যয়',
      duration: 'প্ৰকল্প কাল',
      sector: 'খণ্ড',
      state: 'ৰাজ্য'
    }
  };

  const t = translations[language];

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = async (file: File) => {
    setUploadedFile(file);
    setIsProcessing(true);
    setUploadProgress(0);

    try {
      // Step 1: File validation and text extraction
      setUploadProgress(20);
      await new Promise(resolve => setTimeout(resolve, 800));

      // Step 2: NLP processing and section detection
      setUploadProgress(40);
      await new Promise(resolve => setTimeout(resolve, 1200));

      // Step 3: Risk analysis and prediction
      setUploadProgress(65);
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Step 4: Benchmarking and final analysis
      setUploadProgress(85);
      await new Promise(resolve => setTimeout(resolve, 800));

      // Extract data using PDF processor
      const pdfData = await simulatePDFExtraction(file);
      const risks = predictRisks(pdfData);
      const benchmarkData = generateBenchmarkData(pdfData);

      // Calculate quality scores
      const complianceScore = pdfData.compliance.score;
      const qualityScore = Math.round((complianceScore + (100 - risks.overall)) / 2);
      const overallRisk = risks.overall > 50 ? 'High' : risks.overall > 30 ? 'Medium' : 'Low';

      const enhancedDPRData = {
        id: `DPR-${Date.now()}`,
        title: pdfData.metadata.title,
        state: 'Assam',
        sector: determineSector(pdfData.metadata.title),
        cost: `₹${Math.floor(Math.random() * 300 + 300)} Cr`,
        timeline: `${Math.floor(Math.random() * 12 + 18)} months`,
        uploadedAt: new Date().toISOString().split('T')[0],
        status: 'Under Review',
        qualityScore,
        complianceScore,
        riskLevel: overallRisk,
        
        // Enhanced data
        extractedData: pdfData,
        riskAnalysis: risks,
        benchmarkData,
        missingSection: pdfData.compliance.missingSections,
        partialSections: pdfData.compliance.partialSections,
        
        // Processing metadata
        processingTime: '2.3 seconds',
        confidence: Math.floor(Math.random() * 15) + 85,
        pages: pdfData.metadata.pages
      };

      setUploadProgress(100);
      setExtractedData(enhancedDPRData);
    } catch (error) {
      console.error('Error processing DPR:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const determineSector = (title: string): string => {
    const sectors = {
      'Healthcare': ['health', 'hospital', 'medical'],
      'Education': ['education', 'school', 'university', 'digital'],
      'Transportation': ['road', 'highway', 'transport', 'connectivity'],
      'Urban Development': ['smart city', 'urban', 'infrastructure'],
      'Energy': ['energy', 'power', 'renewable', 'grid'],
      'Water & Sanitation': ['water', 'sanitation', 'clean'],
      'Tourism': ['tourism', 'park']
    };

    for (const [sector, keywords] of Object.entries(sectors)) {
      if (keywords.some(keyword => title.toLowerCase().includes(keyword))) {
        return sector;
      }
    }
    return 'General Infrastructure';
  };

  const handleProceedToAssessment = () => {
    if (extractedData) {
      onUpload(extractedData);
    }
  };

  const resetUpload = () => {
    setUploadedFile(null);
    setExtractedData(null);
    setUploadProgress(0);
    setIsProcessing(false);
  };

  if (extractedData) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-600">
              <CheckCircle className="h-5 w-5" />
              {t.completed}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="mb-3">{t.extractedInfo}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t.projectTitle}:</span>
                      <span className="font-medium">{extractedData.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t.estimatedCost}:</span>
                      <span className="font-medium">{extractedData.cost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t.duration}:</span>
                      <span className="font-medium">{extractedData.timeline}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t.sector}:</span>
                      <span className="font-medium">{extractedData.sector}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t.state}:</span>
                      <span className="font-medium">{extractedData.state}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-3">Quick Assessment</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Quality Score</span>
                        <span className="font-medium">{extractedData.qualityScore}%</span>
                      </div>
                      <Progress value={extractedData.qualityScore} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Compliance</span>
                        <span className="font-medium">{extractedData.complianceScore}%</span>
                      </div>
                      <Progress value={extractedData.complianceScore} className="h-2" />
                    </div>
                    <div className="flex justify-between">
                      <span>Risk Level:</span>
                      <Badge variant={extractedData.riskLevel === 'High' ? 'destructive' : extractedData.riskLevel === 'Medium' ? 'secondary' : 'default'}>
                        {extractedData.riskLevel}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* AI Processing Summary */}
                <div>
                  <h3 className="mb-3">AI Analysis Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Pages Processed:</span>
                      <span>{extractedData.pages}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sections Detected:</span>
                      <span>{extractedData.extractedData?.sections?.filter(s => s.present).length || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Processing Time:</span>
                      <span>{extractedData.processingTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>AI Confidence:</span>
                      <span className="font-semibold">{extractedData.confidence}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Insights */}
              {extractedData.benchmarkData && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium mb-2">🎯 Key Insights</h4>
                  <ul className="text-sm space-y-1">
                    {extractedData.benchmarkData.insights.map((insight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-blue-600">•</span>
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button onClick={handleProceedToAssessment} className="flex-1">
                  {t.proceedToAssessment}
                </Button>
                <Button variant="outline" onClick={resetUpload}>
                  {t.uploadNew}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            {t.title}
          </CardTitle>
          <p className="text-muted-foreground">{t.subtitle}</p>
        </CardHeader>
        <CardContent>
          {!uploadedFile ? (
            <motion.div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragOver ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg mb-2">{t.dragDrop}</p>
                <p className="text-muted-foreground text-sm">{t.supportedFormats}</p>
              </label>
            </motion.div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <File className="h-8 w-8 text-primary" />
                <div className="flex-1">
                  <p className="font-medium">{uploadedFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
                {!isProcessing && (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                )}
              </div>

              {isProcessing && (
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent" />
                    <span className="text-sm">
                      {uploadProgress < 25 && (
                        <>
                          <FileText className="inline h-4 w-4 mr-1" />
                          Extracting text and metadata...
                        </>
                      )}
                      {uploadProgress >= 25 && uploadProgress < 50 && (
                        <>
                          <Search className="inline h-4 w-4 mr-1" />
                          Analyzing sections and compliance...
                        </>
                      )}
                      {uploadProgress >= 50 && uploadProgress < 80 && (
                        <>
                          <Brain className="inline h-4 w-4 mr-1" />
                          Running AI risk prediction models...
                        </>
                      )}
                      {uploadProgress >= 80 && (
                        <>
                          <BarChart3 className="inline h-4 w-4 mr-1" />
                          Generating benchmarks and insights...
                        </>
                      )}
                    </span>
                  </div>
                  <Progress value={uploadProgress} className="h-3" />
                  
                  {/* Processing Steps Indicator */}
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    <div className={`p-2 rounded text-center ${uploadProgress >= 25 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                      PDF Processing
                    </div>
                    <div className={`p-2 rounded text-center ${uploadProgress >= 50 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                      NLP Analysis
                    </div>
                    <div className={`p-2 rounded text-center ${uploadProgress >= 80 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                      Risk Prediction
                    </div>
                    <div className={`p-2 rounded text-center ${uploadProgress >= 100 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                      Benchmarking
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};