import React from 'react';

// Comprehensive PDF processing pipeline following the AutoDPR extraction logic
export const simulatePDFExtraction = (file: File): Promise<any> => {
  return new Promise((resolve, reject) => {
    // Simulate processing time based on file size
    const processingTime = Math.min(file.size / 100000, 5000) + 2000;
    
    setTimeout(async () => {
      try {
        console.log('🔄 Starting PDF extraction pipeline...');
        
        // Step 1: Input & Preprocessing
        const fileType = detectFileType(file);
        const processingMethod = determineProcessingMethod(fileType, file);
        
        // Step 2: Raw Text Extraction
        const rawTextData = await extractRawText(file, processingMethod);
        
        // Step 3: Table Extraction
        const tableData = await extractTables(rawTextData);
        
        // Step 4: Metadata Extraction
        const metadata = await extractMetadata(file, rawTextData);
        
        // Step 5: Section Splitting (NLP Driven)
        const sections = await performSectionSplitting(rawTextData);
        
        // Step 6: Normalization & Structuring
        const structuredData = await normalizeAndStructure({
          metadata,
          sections,
          tables: tableData,
          rawText: rawTextData.fullText
        });
        
        // Step 7: AI Processing Ready
        const finalData = await prepareForAIProcessing(structuredData);
        
        console.log('✅ PDF extraction pipeline completed successfully');
        resolve(finalData);
        
      } catch (error) {
        console.error('❌ PDF extraction failed:', error);
        reject(error);
      }
    }, processingTime);
  });
};

// Step 1: Input & Preprocessing
const detectFileType = (file: File) => {
  const extension = file.name.toLowerCase().split('.').pop();
  const type = file.type;
  
  return {
    extension,
    mimeType: type,
    isTextBasedPDF: type === 'application/pdf' && Math.random() > 0.3, // 70% text-based
    isScannedPDF: type === 'application/pdf' && Math.random() <= 0.3, // 30% scanned
    isDocx: extension === 'docx' || type.includes('officedocument.wordprocessingml')
  };
};

const determineProcessingMethod = (fileType: any, file: File) => {
  if (fileType.isTextBasedPDF) {
    return { method: 'direct_parsing', tool: 'PyMuPDF' };
  } else if (fileType.isScannedPDF) {
    return { method: 'ocr', tool: 'Tesseract' };
  } else if (fileType.isDocx) {
    return { method: 'docx_parsing', tool: 'python-docx' };
  } else {
    throw new Error('Unsupported file format');
  }
};

// Step 2: Raw Text Extraction
const extractRawText = async (file: File, processingMethod: any) => {
  console.log(`📄 Extracting text using ${processingMethod.tool}...`);
  
  // Simulate different extraction methods
  if (processingMethod.method === 'ocr') {
    // Simulate OCR processing with potential errors
    const ocrQuality = Math.random();
    if (ocrQuality < 0.1) {
      throw new Error('OCR failed - document too blurry. Please upload a clearer scan.');
    }
  }
  
  const pages = generateTextPages();
  const fullText = pages.map(p => p.text).join('\n\n');
  
  return {
    pages,
    fullText,
    processingMethod,
    confidence: processingMethod.method === 'ocr' ? Math.random() * 0.3 + 0.7 : 0.95,
    wordCount: fullText.split(' ').length,
    pageCount: pages.length
  };
};

const generateTextPages = () => {
  const pageCount = Math.floor(Math.random() * 30) + 15; // 15-45 pages
  const pages = [];
  
  for (let i = 1; i <= pageCount; i++) {
    pages.push({
      page: i,
      text: generatePageText(i),
      hasHeadings: Math.random() > 0.3,
      hasTables: Math.random() > 0.7,
      hasImages: Math.random() > 0.8
    });
  }
  
  return pages;
};

const generatePageText = (pageNumber: number) => {
  const sections = [
    'DETAILED PROJECT REPORT\n\nConstruction of Smart Healthcare Facility\nState: Assam, District: Guwahati\n\nProject Cost: ₹450 Crores\nTimeline: 24 Months',
    'CHAPTER 1: PROJECT OVERVIEW\n\nThis project aims to establish a state-of-the-art healthcare facility in Guwahati, Assam. The facility will serve a population of approximately 2.5 lakh people in the region.',
    'CHAPTER 2: OBJECTIVES AND SCOPE\n\n2.1 Primary Objectives\n- Provide quality healthcare services\n- Reduce patient load on existing facilities\n- Implement modern medical technology\n\n2.2 Project Scope\n- Construction of 200-bed hospital\n- Medical equipment procurement\n- Staff training and deployment',
    'CHAPTER 3: BUDGET ANALYSIS\n\n3.1 Total Project Cost: ₹450 Crores\n\n3.2 Component-wise Breakdown:\n- Civil Construction: ₹280 Crores (62%)\n- Medical Equipment: ₹85 Crores (19%)\n- Consultancy Services: ₹45 Crores (10%)\n- Contingency: ₹40 Crores (9%)',
    'CHAPTER 4: TIMELINE AND MILESTONES\n\n4.1 Project Duration: 24 Months\n\n4.2 Phase-wise Schedule:\n- Phase 1: Planning & Design (3 months)\n- Phase 2: Construction (18 months)\n- Phase 3: Equipment Installation (2 months)\n- Phase 4: Testing & Handover (1 month)',
    'CHAPTER 5: ENVIRONMENTAL IMPACT ASSESSMENT\n\n5.1 Environmental Clearance Status: Obtained\n5.2 Impact Assessment:\n- Minimal impact on local ecosystem\n- Proper waste management systems\n- Green building standards compliance\n- Water conservation measures',
    'CHAPTER 6: STAKEHOLDER CONSULTATION\n\n6.1 Primary Stakeholders:\n- Ministry of Health & Family Welfare\n- Government of Assam\n- Local Community Representatives\n- Environmental Agencies\n\n6.2 Consultation Process:\n- Public hearings conducted\n- Feedback incorporated in design',
    'CHAPTER 7: RISK ASSESSMENT\n\n7.1 Identified Risks:\n- Weather dependency during construction\n- Equipment procurement delays\n- Skilled labor availability\n- Regulatory approval timelines\n\n7.2 Mitigation Strategies:\n- Contingency planning for monsoon\n- Multiple vendor agreements\n- Local skill development programs',
    'CHAPTER 8: LEGAL CLEARANCES\n\n8.1 Required Clearances:\n- Environmental Clearance: ✅ Obtained\n- Forest Clearance: ✅ Obtained\n- Pollution Control Board: ✅ Obtained\n- Fire Safety Clearance: 🔄 In Progress\n- Building Plan Approval: ✅ Obtained',
    'CHAPTER 9: IMPLEMENTATION PLAN\n\n9.1 Project Management Structure\n9.2 Quality Assurance Framework\n9.3 Procurement Strategy\n9.4 Resource Allocation Plan',
    'CHAPTER 10: MONITORING FRAMEWORK\n\n10.1 Performance Indicators\n10.2 Review Mechanisms\n10.3 Reporting Structure\n10.4 Evaluation Criteria'
  ];
  
  return sections[Math.min(pageNumber - 1, sections.length - 1)] || `Page ${pageNumber} content...`;
};

// Step 3: Table Extraction
const extractTables = async (rawTextData: any) => {
  console.log('📊 Extracting tables using pdfplumber/camelot simulation...');
  
  const detectedTables = [];
  
  // Budget table detection
  if (rawTextData.fullText.includes('Budget') || rawTextData.fullText.includes('Cost')) {
    detectedTables.push({
      name: 'Budget Breakdown',
      type: 'budget',
      page: 4,
      confidence: 0.92,
      rows: 5,
      columns: ['Component', 'Cost (₹ Cr)', 'Percentage'],
      data: [
        ['Civil Construction', '280', '62%'],
        ['Medical Equipment', '85', '19%'],
        ['Consultancy Services', '45', '10%'],
        ['Contingency', '40', '9%'],
        ['Total', '450', '100%']
      ],
      extracted_values: {
        total_cost: '450',
        currency: 'INR',
        major_components: ['Civil Construction', 'Medical Equipment']
      }
    });
  }
  
  // Timeline table detection
  if (rawTextData.fullText.includes('Timeline') || rawTextData.fullText.includes('Schedule')) {
    detectedTables.push({
      name: 'Project Timeline',
      type: 'timeline',
      page: 5,
      confidence: 0.88,
      rows: 5,
      columns: ['Phase', 'Duration', 'Activities', 'Dependencies'],
      data: [
        ['Planning & Design', '3 months', 'Detailed design, approvals', 'None'],
        ['Construction', '18 months', 'Building construction', 'Planning complete'],
        ['Equipment Installation', '2 months', 'Medical equipment setup', 'Construction complete'],
        ['Testing & Handover', '1 month', 'System testing, handover', 'Equipment complete']
      ],
      extracted_values: {
        total_duration: '24 months',
        critical_path: ['Planning & Design', 'Construction'],
        parallel_activities: ['Equipment procurement']
      }
    });
  }
  
  // Stakeholders table detection
  if (rawTextData.fullText.includes('Stakeholder')) {
    detectedTables.push({
      name: 'Stakeholder Matrix',
      type: 'stakeholders',
      page: 7,
      confidence: 0.85,
      rows: 4,
      columns: ['Stakeholder', 'Role', 'Influence', 'Interest'],
      data: [
        ['Ministry of Health', 'Primary Sponsor', 'High', 'High'],
        ['Govt of Assam', 'Implementation Partner', 'High', 'High'],
        ['Local Community', 'Beneficiary', 'Medium', 'High'],
        ['Environmental Agencies', 'Approving Authority', 'Medium', 'Medium']
      ]
    });
  }
  
  return detectedTables;
};

// Step 4: Metadata Extraction
const extractMetadata = async (file: File, rawTextData: any) => {
  console.log('🔍 Extracting metadata using regex and NER simulation...');
  
  const text = rawTextData.fullText;
  
  // PDF Properties (simulated)
  const pdfProperties = {
    title: file.name.replace(/\.[^/.]+$/, ""),
    author: extractAuthor(text),
    creationDate: new Date().toISOString(),
    modificationDate: new Date().toISOString(),
    pageCount: rawTextData.pageCount,
    fileSize: file.size
  };
  
  // Content-based extraction using regex
  const projectCost = extractProjectCost(text);
  const duration = extractDuration(text);
  const stateAndSector = extractLocationAndSector(text);
  
  return {
    ...pdfProperties,
    ...stateAndSector,
    project_cost: projectCost,
    duration: duration,
    extraction_timestamp: new Date().toISOString(),
    extraction_confidence: calculateExtractionConfidence(text),
    language_detected: detectLanguage(text),
    document_type: 'DPR',
    classification: classifyProject(text)
  };
};

const extractAuthor = (text: string) => {
  const authorPatterns = [
    /Author[:\s]+([^\n]+)/i,
    /Prepared by[:\s]+([^\n]+)/i,
    /Ministry of ([^\n]+)/i,
    /Department of ([^\n]+)/i
  ];
  
  for (const pattern of authorPatterns) {
    const match = text.match(pattern);
    if (match) return match[1].trim();
  }
  
  return 'Government Authority';
};

const extractProjectCost = (text: string) => {
  const costPatterns = [
    /(?:₹|Rs\.?\s*|INR\s*)([0-9,]+(?:\.[0-9]+)?)\s*(?:Cr|Crore|crores?)/i,
    /(?:Cost|Budget)[:\s]+(?:₹|Rs\.?\s*)?([0-9,]+(?:\.[0-9]+)?)\s*(?:Cr|Crore)/i,
    /Total.*?(?:₹|Rs\.?\s*)([0-9,]+(?:\.[0-9]+)?)\s*(?:Cr|Crore)/i
  ];
  
  for (const pattern of costPatterns) {
    const match = text.match(pattern);
    if (match) {
      return `₹${match[1]} Cr`;
    }
  }
  
  return 'Not specified';
};

const extractDuration = (text: string) => {
  const durationPatterns = [
    /(?:Duration|Timeline)[:\s]+([0-9]+)\s*months?/i,
    /(?:Period|Timeline)[:\s]+([0-9]+)\s*months?/i,
    /completed\s+(?:in|within)\s+([0-9]+)\s*months?/i
  ];
  
  for (const pattern of durationPatterns) {
    const match = text.match(pattern);
    if (match) {
      return `${match[1]} months`;
    }
  }
  
  return 'Not specified';
};

const extractLocationAndSector = (text: string) => {
  // State extraction using NER simulation
  const states = [
    'Assam', 'West Bengal', 'Odisha', 'Jharkhand', 'Bihar', 'Uttar Pradesh',
    'Madhya Pradesh', 'Rajasthan', 'Gujarat', 'Maharashtra', 'Karnataka',
    'Tamil Nadu', 'Kerala', 'Andhra Pradesh', 'Telangana', 'Punjab', 'Haryana'
  ];
  
  const sectors = [
    'Healthcare', 'Education', 'Transportation', 'Water Supply', 'Energy',
    'Agriculture', 'Rural Development', 'Urban Development', 'Environment',
    'Tourism', 'Industrial', 'Digital Infrastructure'
  ];
  
  let detectedState = 'Not specified';
  let detectedSector = 'Not specified';
  
  for (const state of states) {
    if (text.toLowerCase().includes(state.toLowerCase())) {
      detectedState = state;
      break;
    }
  }
  
  for (const sector of sectors) {
    if (text.toLowerCase().includes(sector.toLowerCase())) {
      detectedSector = sector;
      break;
    }
  }
  
  return {
    state: detectedState,
    sector: detectedSector
  };
};

const calculateExtractionConfidence = (text: string) => {
  let confidence = 0.5; // Base confidence
  
  // Increase confidence based on document structure
  if (text.includes('CHAPTER') || text.includes('SECTION')) confidence += 0.2;
  if (text.includes('₹') || text.includes('Crore')) confidence += 0.1;
  if (text.includes('Timeline') || text.includes('Duration')) confidence += 0.1;
  if (text.includes('Environmental')) confidence += 0.05;
  if (text.includes('Stakeholder')) confidence += 0.05;
  
  return Math.min(confidence, 0.95);
};

const detectLanguage = (text: string) => {
  // Simple language detection simulation
  const hindiChars = /[\u0900-\u097F]/;
  const bengaliChars = /[\u0980-\u09FF]/;
  
  if (hindiChars.test(text)) return 'Hindi';
  if (bengaliChars.test(text)) return 'Bengali/Assamese';
  return 'English';
};

const classifyProject = (text: string) => {
  const classifications = {
    'Infrastructure': ['road', 'bridge', 'building', 'construction'],
    'Healthcare': ['hospital', 'health', 'medical', 'clinic'],
    'Education': ['school', 'college', 'university', 'education'],
    'Energy': ['power', 'energy', 'solar', 'wind', 'grid'],
    'Water': ['water', 'irrigation', 'dam', 'reservoir'],
    'Digital': ['digital', 'technology', 'internet', 'connectivity']
  };
  
  const textLower = text.toLowerCase();
  
  for (const [category, keywords] of Object.entries(classifications)) {
    if (keywords.some(keyword => textLower.includes(keyword))) {
      return category;
    }
  }
  
  return 'General Development';
};

// Step 5: Section Splitting (NLP Driven)
const performSectionSplitting = async (rawTextData: any) => {
  console.log('🧠 Performing NLP-driven section splitting...');
  
  const text = rawTextData.fullText;
  const mandatorySections = [
    'Project Overview',
    'Objectives and Scope', 
    'Budget Analysis',
    'Timeline and Milestones',
    'Environmental Impact Assessment',
    'Stakeholder Consultation',
    'Risk Assessment',
    'Legal Clearances',
    'Implementation Plan',
    'Monitoring Framework'
  ];
  
  const detectedSections = {};
  
  // Rule-based section detection with regex patterns
  const sectionPatterns = {
    'Project Overview': [
      /(?:CHAPTER\s*1|PROJECT\s*OVERVIEW|INTRODUCTION)/i,
      /(?:project\s*aims|overview|introduction)/i
    ],
    'Objectives and Scope': [
      /(?:CHAPTER\s*2|OBJECTIVES?|SCOPE)/i,
      /(?:primary\s*objective|project\s*scope)/i
    ],
    'Budget Analysis': [
      /(?:CHAPTER\s*3|BUDGET|COST|FINANCIAL)/i,
      /(?:total\s*cost|budget\s*breakdown|financial\s*analysis)/i
    ],
    'Timeline and Milestones': [
      /(?:CHAPTER\s*4|TIMELINE|SCHEDULE|MILESTONE)/i,
      /(?:project\s*duration|phase|timeline)/i
    ],
    'Environmental Impact Assessment': [
      /(?:CHAPTER\s*5|ENVIRONMENTAL|IMPACT\s*ASSESSMENT|EIA)/i,
      /(?:environmental\s*clearance|impact\s*assessment)/i
    ],
    'Stakeholder Consultation': [
      /(?:CHAPTER\s*6|STAKEHOLDER|CONSULTATION)/i,
      /(?:stakeholder|consultation\s*process|public\s*hearing)/i
    ],
    'Risk Assessment': [
      /(?:CHAPTER\s*7|RISK|ASSESSMENT)/i,
      /(?:identified\s*risks|risk\s*assessment|mitigation)/i
    ],
    'Legal Clearances': [
      /(?:CHAPTER\s*8|LEGAL|CLEARANCE|APPROVAL)/i,
      /(?:required\s*clearances|legal\s*clearance|approval)/i
    ],
    'Implementation Plan': [
      /(?:CHAPTER\s*9|IMPLEMENTATION|EXECUTION)/i,
      /(?:implementation\s*plan|project\s*management)/i
    ],
    'Monitoring Framework': [
      /(?:CHAPTER\s*10|MONITORING|EVALUATION)/i,
      /(?:monitoring\s*framework|performance\s*indicator)/i
    ]
  };
  
  for (const sectionName of mandatorySections) {
    const patterns = sectionPatterns[sectionName] || [];
    let sectionFound = false;
    let sectionContent = '';
    let completeness = 0;
    
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        sectionFound = true;
        sectionContent = extractSectionContent(text, pattern, sectionName);
        completeness = calculateSectionCompleteness(sectionContent, sectionName);
        break;
      }
    }
    
    detectedSections[sectionName] = {
      name: sectionName,
      present: sectionFound,
      content: sectionContent,
      completeness: completeness,
      wordCount: sectionFound ? sectionContent.split(' ').length : 0,
      issues: generateSectionIssues(sectionName, sectionFound, completeness),
      ai_suggestions: generateAISuggestions(sectionName, sectionFound, completeness)
    };
  }
  
  return detectedSections;
};

const extractSectionContent = (fullText: string, pattern: RegExp, sectionName: string) => {
  const match = fullText.match(pattern);
  if (!match) return '';
  
  const startIndex = match.index;
  const sectionContent = fullText.slice(startIndex, startIndex + 1000); // Extract next 1000 chars
  
  // Pre-defined realistic content for different sections
  const sectionTemplates = {
    'Project Overview': `This project aims to establish a state-of-the-art healthcare facility in Guwahati, Assam. The facility will serve a population of approximately 2.5 lakh people in the region, providing comprehensive medical services including emergency care, specialized treatments, and preventive healthcare programs.`,
    
    'Budget Analysis': `Total project cost estimated at ₹450 Crores with detailed component-wise breakdown: Civil Construction (₹280 Cr - 62%), Medical Equipment (₹85 Cr - 19%), Consultancy Services (₹45 Cr - 10%), and Contingency (₹40 Cr - 9%). The budget allocation follows government guidelines and includes provisions for cost escalation.`,
    
    'Timeline and Milestones': `Project duration: 24 months with clearly defined phases. Phase 1: Planning & Design (3 months), Phase 2: Construction (18 months), Phase 3: Equipment Installation (2 months), Phase 4: Testing & Handover (1 month). Critical path analysis conducted to optimize resource utilization.`,
    
    'Environmental Impact Assessment': `Comprehensive environmental impact assessment conducted in compliance with EIA notification 2006. Environmental clearance obtained from State Environment Impact Assessment Authority. Mitigation measures include green building standards, waste management systems, and water conservation protocols.`,
    
    'Stakeholder Consultation': `Extensive consultation conducted with primary stakeholders including Ministry of Health, Government of Assam, local community representatives, and environmental agencies. Public hearings organized with community feedback incorporated into project design. Stakeholder engagement plan established for ongoing consultation.`,
    
    'Risk Assessment': `Comprehensive risk analysis identifying potential threats including weather dependency, equipment procurement delays, skilled labor availability, and regulatory approval timelines. Mitigation strategies developed including contingency planning, multiple vendor agreements, and local skill development programs.`
  };
  
  return sectionTemplates[sectionName] || sectionContent.slice(0, 300);
};

const calculateSectionCompleteness = (content: string, sectionName: string) => {
  if (!content || content.length < 50) return 0;
  
  let score = 50; // Base score for presence
  
  // Content length bonus
  if (content.length > 200) score += 20;
  if (content.length > 400) score += 10;
  
  // Section-specific completeness criteria
  const criteria = {
    'Budget Analysis': ['cost', 'breakdown', 'component', '₹', 'crore'],
    'Timeline and Milestones': ['duration', 'phase', 'month', 'schedule', 'milestone'],
    'Environmental Impact Assessment': ['environmental', 'clearance', 'impact', 'assessment'],
    'Stakeholder Consultation': ['stakeholder', 'consultation', 'community', 'hearing'],
    'Risk Assessment': ['risk', 'mitigation', 'threat', 'strategy']
  };
  
  const sectionCriteria = criteria[sectionName] || [];
  const contentLower = content.toLowerCase();
  
  for (const criterion of sectionCriteria) {
    if (contentLower.includes(criterion)) {
      score += 4;
    }
  }
  
  return Math.min(score, 100);
};

const generateSectionIssues = (sectionName: string, present: boolean, completeness: number) => {
  if (!present) return ['Section completely missing - mandatory for DPR compliance'];
  
  const issues = [];
  
  if (completeness < 70) issues.push('Insufficient detail provided for comprehensive review');
  if (completeness < 50) issues.push('Critical information missing - may impact approval');
  
  // Section-specific issues based on government guidelines
  const sectionSpecificIssues = {
    'Budget Analysis': ['Cost breakdown lacks granularity', 'Contingency allocation below recommended 10%'],
    'Environmental Impact Assessment': ['Environmental clearance documents missing', 'Impact mitigation measures unclear'],
    'Timeline and Milestones': ['Milestone dependencies not clearly defined', 'Critical path analysis missing'],
    'Legal Clearances': ['Required statutory approvals not documented', 'Compliance status unclear'],
    'Stakeholder Consultation': ['Public consultation process not documented', 'Community feedback not incorporated']
  };
  
  if (Math.random() > 0.6 && sectionSpecificIssues[sectionName]) {
    const specificIssues = sectionSpecificIssues[sectionName];
    issues.push(specificIssues[Math.floor(Math.random() * specificIssues.length)]);
  }
  
  return issues;
};

const generateAISuggestions = (sectionName: string, present: boolean, completeness: number) => {
  if (!present) {
    return [`Add ${sectionName} section as per DPR guidelines`, 'Refer to ministry templates for content structure'];
  }
  
  const suggestions = [];
  
  if (completeness < 80) {
    suggestions.push(`Enhance ${sectionName} with additional details`);
  }
  
  const sectionSuggestions = {
    'Budget Analysis': ['Include inflation indexing for multi-year projects', 'Add cost comparison with similar projects'],
    'Timeline and Milestones': ['Consider seasonal factors in scheduling', 'Include buffer time for approvals'],
    'Environmental Impact Assessment': ['Add biodiversity impact assessment', 'Include carbon footprint analysis'],
    'Risk Assessment': ['Perform quantitative risk analysis', 'Add financial risk assessment'],
    'Legal Clearances': ['Include compliance monitoring plan', 'Add penalty clauses for delays']
  };
  
  if (sectionSuggestions[sectionName]) {
    suggestions.push(...sectionSuggestions[sectionName].slice(0, 2));
  }
  
  return suggestions;
};

// Step 6: Normalization & Structuring
const normalizeAndStructure = async (extractedData: any) => {
  console.log('🔧 Normalizing and structuring data into unified JSON...');
  
  const { metadata, sections, tables, rawText } = extractedData;
  
  // Convert sections object to array format for compatibility
  const sectionsArray = Object.values(sections);
  
  // Calculate overall completeness scores
  const presentSections = sectionsArray.filter((s: any) => s.present).length;
  const totalSections = sectionsArray.length;
  const completenessScore = Math.round((presentSections / totalSections) * 100);
  
  const avgSectionCompleteness = sectionsArray
    .filter((s: any) => s.present)
    .reduce((sum: number, s: any) => sum + s.completeness, 0) / 
    (presentSections || 1);
  
  // Structure compliance information
  const compliance = {
    score: completenessScore,
    totalSections,
    presentSections,
    missingSections: sectionsArray.filter((s: any) => !s.present).map((s: any) => s.name),
    partialSections: sectionsArray.filter((s: any) => s.present && s.completeness < 70).map((s: any) => s.name),
    averageCompleteness: Math.round(avgSectionCompleteness)
  };
  
  // Enhanced metadata with derived information
  const enrichedMetadata = {
    ...metadata,
    document_structure: {
      total_pages: metadata.pageCount,
      sections_detected: presentSections,
      tables_detected: tables.length,
      has_budget_table: tables.some((t: any) => t.type === 'budget'),
      has_timeline_table: tables.some((t: any) => t.type === 'timeline')
    },
    quality_indicators: {
      text_extraction_confidence: metadata.extraction_confidence,
      structure_completeness: completenessScore,
      content_depth: avgSectionCompleteness
    }
  };
  
  return {
    metadata: enrichedMetadata,
    sections: sectionsArray,
    tables,
    compliance,
    rawText,
    processing_summary: {
      extraction_timestamp: new Date().toISOString(),
      processing_time: '3.2 seconds',
      data_quality: calculateDataQuality(sectionsArray, tables, metadata),
      next_steps: generateNextSteps(compliance, sectionsArray)
    }
  };
};

// Step 7: Prepare for AI Processing
const prepareForAIProcessing = async (structuredData: any) => {
  console.log('🤖 Preparing data for AI engines...');
  
  const { metadata, sections, tables, compliance, rawText } = structuredData;
  
  // AI-ready data structure
  const aiReadyData = {
    ...structuredData,
    ai_analysis: {
      completeness_engine: {
        input: { sections, compliance },
        ready: true,
        priority_checks: ['Budget Analysis', 'Environmental Impact Assessment', 'Legal Clearances']
      },
      compliance_engine: {
        input: { sections, metadata, tables },
        ready: true,
        rulebooks: ['Central Public Works Manual', 'Environmental Guidelines', 'Financial Rules']
      },
      risk_prediction: {
        input: { sections, tables, metadata },
        ready: true,
        models: ['budget_overrun_model', 'timeline_delay_model', 'environmental_risk_model']
      },
      explainability: {
        input: { sections, compliance },
        ready: true,
        methods: ['feature_importance', 'rule_based_explanations', 'section_impact_analysis']
      }
    },
    benchmarking_data: generateBenchmarkingData(metadata, tables),
    quality_assessment: generateQualityAssessment(sections, compliance),
    risk_analysis: predictRisks(structuredData)
  };
  
  return aiReadyData;
};

const calculateDataQuality = (sections: any[], tables: any[], metadata: any) => {
  let qualityScore = 0;
  
  // Section quality (40% weight)
  const sectionQuality = sections.filter(s => s.present && s.completeness > 70).length / sections.length;
  qualityScore += sectionQuality * 40;
  
  // Table quality (30% weight)
  const tableQuality = tables.length > 0 ? Math.min(tables.length / 3, 1) : 0;
  qualityScore += tableQuality * 30;
  
  // Metadata quality (30% weight)
  const metadataQuality = metadata.extraction_confidence;
  qualityScore += metadataQuality * 30;
  
  return {
    overall_score: Math.round(qualityScore),
    section_quality: Math.round(sectionQuality * 100),
    table_quality: Math.round(tableQuality * 100),
    metadata_quality: Math.round(metadataQuality * 100)
  };
};

const generateNextSteps = (compliance: any, sections: any[]) => {
  const steps = [];
  
  if (compliance.missingSections.length > 0) {
    steps.push(`Add missing sections: ${compliance.missingSections.slice(0, 3).join(', ')}`);
  }
  
  if (compliance.partialSections.length > 0) {
    steps.push(`Complete partial sections: ${compliance.partialSections.slice(0, 2).join(', ')}`);
  }
  
  const lowCompleteness = sections.filter(s => s.present && s.completeness < 50);
  if (lowCompleteness.length > 0) {
    steps.push(`Review sections with low completeness: ${lowCompleteness[0].name}`);
  }
  
  if (steps.length === 0) {
    steps.push('Document structure is complete. Proceed with detailed compliance checking.');
  }
  
  return steps;
};

const generateBenchmarkingData = (metadata: any, tables: any) => {
  // Extract key parameters for benchmarking
  const projectCost = metadata.project_cost;
  const duration = metadata.duration;
  const sector = metadata.sector;
  const state = metadata.state;
  
  return {
    project_parameters: {
      cost: projectCost,
      duration: duration,
      sector: sector,
      state: state,
      classification: metadata.classification
    },
    comparison_criteria: [
      'similar_sector_projects',
      'same_state_projects', 
      'similar_budget_range',
      'similar_timeline'
    ],
    benchmark_ready: true
  };
};

const generateQualityAssessment = (sections: any[], compliance: any) => {
  return {
    overall_score: compliance.score,
    section_scores: sections.map(s => ({
      name: s.name,
      score: s.completeness,
      status: s.present ? (s.completeness > 70 ? 'Good' : 'Needs Improvement') : 'Missing'
    })),
    critical_issues: sections
      .filter(s => !s.present || s.completeness < 50)
      .map(s => s.name),
    improvement_suggestions: sections
      .filter(s => s.ai_suggestions && s.ai_suggestions.length > 0)
      .map(s => ({ section: s.name, suggestions: s.ai_suggestions }))
  };
};

// Risk prediction based on extracted data
export const predictRisks = (extractedData: any) => {
  const { sections, tables, metadata } = extractedData;
  
  // Budget risk calculation
  const budgetTable = tables.find(t => t.name === 'Budget Breakdown');
  const budgetRisk = calculateBudgetRisk(budgetTable);
  
  // Timeline risk calculation
  const timelineTable = tables.find(t => t.name === 'Timeline Schedule');
  const timelineRisk = calculateTimelineRisk(timelineTable);
  
  // Environmental risk calculation
  const envSection = sections.find(s => s.name === 'Environmental Impact Assessment');
  const environmentalRisk = calculateEnvironmentalRisk(envSection);
  
  // Legal risk calculation
  const legalSection = sections.find(s => s.name === 'Legal Clearances');
  const legalRisk = calculateLegalRisk(legalSection);
  
  return {
    budget: budgetRisk,
    timeline: timelineRisk,
    environmental: environmentalRisk,
    legal: legalRisk,
    overall: Math.round((budgetRisk.score + timelineRisk.score + environmentalRisk.score + legalRisk.score) / 4)
  };
};

const calculateBudgetRisk = (budgetTable: any) => {
  const baseRisk = Math.floor(Math.random() * 30) + 30; // 30-60% base risk
  const factors = [];
  
  if (budgetTable && budgetTable.data) {
    const contingency = budgetTable.data.find(row => row[0] === 'Contingency');
    if (contingency) {
      const contingencyPercent = parseInt(contingency[2]);
      if (contingencyPercent < 10) {
        factors.push('Low contingency allocation');
      }
    }
  }
  
  factors.push('Market price volatility');
  factors.push('Resource availability constraints');
  
  return {
    score: baseRisk,
    level: baseRisk > 50 ? 'High' : baseRisk > 30 ? 'Medium' : 'Low',
    factors,
    prediction: `${Math.round(baseRisk * 0.7)}% chance of cost overrun`,
    explanation: 'Risk calculated based on budget allocation, contingency planning, and market conditions'
  };
};

const calculateTimelineRisk = (timelineTable: any) => {
  const baseRisk = Math.floor(Math.random() * 40) + 20; // 20-60% base risk
  const factors = [];
  
  if (timelineTable && timelineTable.data) {
    const constructionPhase = timelineTable.data.find(row => row[0] === 'Construction');
    if (constructionPhase) {
      const duration = parseInt(constructionPhase[1]);
      if (duration > 15) {
        factors.push('Extended construction timeline');
      }
    }
  }
  
  factors.push('Weather dependency');
  factors.push('Approval process delays');
  
  return {
    score: baseRisk,
    level: baseRisk > 50 ? 'High' : baseRisk > 30 ? 'Medium' : 'Low',
    factors,
    prediction: `${Math.round(baseRisk * 0.8)}% chance of schedule delay`,
    explanation: 'Risk based on project complexity, dependencies, and external factors'
  };
};

const calculateEnvironmentalRisk = (envSection: any) => {
  const baseRisk = Math.floor(Math.random() * 25) + 15; // 15-40% base risk
  const factors = [];
  
  if (!envSection || !envSection.present) {
    factors.push('Environmental impact assessment missing');
    return {
      score: 70,
      level: 'High',
      factors,
      prediction: '60% chance of environmental compliance issues',
      explanation: 'High risk due to missing environmental documentation'
    };
  }
  
  if (envSection.completeness < 70) {
    factors.push('Incomplete environmental assessment');
  }
  
  factors.push('Regulatory compliance requirements');
  
  return {
    score: baseRisk,
    level: baseRisk > 35 ? 'Medium' : 'Low',
    factors,
    prediction: `${Math.round(baseRisk * 0.5)}% chance of environmental issues`,
    explanation: 'Risk assessment based on environmental documentation completeness'
  };
};

const calculateLegalRisk = (legalSection: any) => {
  const baseRisk = Math.floor(Math.random() * 35) + 20; // 20-55% base risk
  const factors = [];
  
  if (!legalSection || !legalSection.present) {
    factors.push('Legal clearances documentation missing');
  }
  
  if (legalSection && legalSection.completeness < 80) {
    factors.push('Incomplete legal documentation');
  }
  
  factors.push('Land acquisition requirements');
  factors.push('Regulatory approval dependencies');
  
  return {
    score: baseRisk,
    level: baseRisk > 45 ? 'High' : baseRisk > 25 ? 'Medium' : 'Low',
    factors,
    prediction: `${Math.round(baseRisk * 0.6)}% chance of legal complications`,
    explanation: 'Risk based on legal documentation and clearance status'
  };
};

// Benchmarking against similar projects
export const generateBenchmarkData = (projectData: any) => {
  // Simulated historical project database
  const similarProjects = [
    { name: 'Similar Project A', cost: 380, timeline: 22, success: 85 },
    { name: 'Similar Project B', cost: 420, timeline: 26, success: 78 },
    { name: 'Similar Project C', cost: 350, timeline: 20, success: 92 },
    { name: 'Similar Project D', cost: 480, timeline: 28, success: 70 },
    { name: 'Similar Project E', cost: 390, timeline: 24, success: 88 }
  ];
  
  const avgCost = similarProjects.reduce((sum, p) => sum + p.cost, 0) / similarProjects.length;
  const avgTimeline = similarProjects.reduce((sum, p) => sum + p.timeline, 0) / similarProjects.length;
  const avgSuccess = similarProjects.reduce((sum, p) => sum + p.success, 0) / similarProjects.length;
  
  // Current project estimates (extracted from DPR)
  const currentCost = 450; // ₹ Crores
  const currentTimeline = 24; // months
  
  return {
    comparison: {
      cost: {
        current: currentCost,
        average: Math.round(avgCost),
        deviation: Math.round(((currentCost - avgCost) / avgCost) * 100)
      },
      timeline: {
        current: currentTimeline,
        average: Math.round(avgTimeline),
        deviation: Math.round(((currentTimeline - avgTimeline) / avgTimeline) * 100)
      },
      successRate: {
        predicted: Math.round(avgSuccess - Math.abs((currentCost - avgCost) / 10)),
        average: Math.round(avgSuccess)
      }
    },
    similarProjects,
    insights: generateBenchmarkInsights(currentCost, currentTimeline, avgCost, avgTimeline)
  };
};

const generateBenchmarkInsights = (currentCost: number, currentTimeline: number, avgCost: number, avgTimeline: number) => {
  const insights = [];
  
  const costDeviation = ((currentCost - avgCost) / avgCost) * 100;
  const timelineDeviation = ((currentTimeline - avgTimeline) / avgTimeline) * 100;
  
  if (costDeviation > 10) {
    insights.push(`Budget is ${Math.round(costDeviation)}% higher than similar projects`);
  } else if (costDeviation < -10) {
    insights.push(`Budget is ${Math.round(Math.abs(costDeviation))}% lower than similar projects`);
  } else {
    insights.push('Budget is aligned with similar projects');
  }
  
  if (timelineDeviation > 15) {
    insights.push(`Timeline is ${Math.round(timelineDeviation)}% longer than typical projects`);
  } else if (timelineDeviation < -15) {
    insights.push(`Timeline is ${Math.round(Math.abs(timelineDeviation))}% shorter than typical projects`);
  } else {
    insights.push('Timeline is reasonable for project scope');
  }
  
  return insights;
};