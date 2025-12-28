// Comprehensive IP Archive Data Structure based on Admin Interview Findings

// Sample IP Records
export const sampleIPRecords = [
  {
    id: 'ip-001',
    applicationCode: 'C-2024-001',
    type: 'Copyright',
    title: 'University Learning Management System (ULMS) Software',
    description: 'A comprehensive learning management system designed for university students and faculty.',
    source: 'Research',
    creators: [
      { name: 'Prof. Juan dela Cruz', type: 'Internal', affiliation: 'Computer Science Department', role: 'Lead Developer' },
      { name: 'Dr. Maria Santos', type: 'Internal', affiliation: 'IT Department', role: 'Co-Developer' },
      { name: 'John Smith', type: 'External', affiliation: 'Tech Solutions Inc.', role: 'Consultant' }
    ],
    dateOfApplication: '2024-08-15',
    dateSubmittedToIPOPHL: '2024-08-20',
    status: 'Granted',
    grantInfo: {
      dateGranted: '2024-10-05',
      tcrNumber: 'TCR-2024-08765',
      registrationDetails: 'Registered as literary work - computer program'
    },
    documents: [
      { id: 'doc-001', name: 'Source Code Documentation', type: 'Requirement', uploadDate: '2024-08-15', url: '#' },
      { id: 'doc-002', name: 'Certificate of Registration', type: 'Acknowledgment', uploadDate: '2024-10-05', url: '#' },
      { id: 'doc-003', name: 'Author IDs', type: 'ID Copy', uploadDate: '2024-08-15', url: '#' }
    ],
    folderLink: 'https://drive.google.com/folder-c001',
    fundingSource: 'IPTBM Funds',
    fundingAmount: 5000,
    reimbursementStatus: 'Completed',
    mailingRecords: [
      { date: '2024-08-20', type: 'Response Filed', description: 'Initial application submitted to IPOPHL' },
      { date: '2024-10-05', type: 'IPOPHL Correspondence', description: 'Certificate of Registration received' }
    ],
    notes: [
      'Fast-tracked due to university priority project',
      'Reimbursement completed on 2024-10-10'
    ],
    hasActiveAlert: false,
    daysInProcess: 51
  },
  {
    id: 'ip-002',
    applicationCode: 'P-2023-001',
    type: 'Patent',
    title: 'Coconut Dehusking Machine with Automated Shell Separation',
    source: 'Research',
    creators: [
      { name: 'Dr. Pedro Reyes', type: 'Internal', affiliation: 'Agricultural Engineering', role: 'Principal Inventor' },
      { name: 'Eng. Maria Garcia', type: 'Internal', affiliation: 'Mechanical Engineering', role: 'Co-Inventor' }
    ],
    dateOfApplication: '2023-09-10',
    dateSubmittedToIPOPHL: '2023-09-20',
    expectedCompletionDate: '2027-09-20',
    applicationNumber: 'PH-1-2023-051234',
    status: 'Ongoing',
    documents: [
      { id: 'doc-004', name: 'Patent Specification', type: 'Requirement', uploadDate: '2023-09-10', url: '#' },
      { id: 'doc-005', name: 'Technical Drawings', type: 'Requirement', uploadDate: '2023-09-10', url: '#' },
      { id: 'doc-006', name: 'Formality Examination Report', type: 'Examination Report', uploadDate: '2024-01-15', url: '#' },
      { id: 'doc-007', name: 'Request for Substantive Examination', type: 'Response', uploadDate: '2024-03-01', url: '#' },
      { id: 'doc-008', name: 'Inventor IDs', type: 'ID Copy', uploadDate: '2023-09-10', url: '#' }
    ],
    folderLink: 'https://drive.google.com/folder-p001',
    fundingSource: 'University/DOST-PCARRD',
    fundingAmount: 45000,
    reimbursementStatus: 'Ongoing',
    mailingRecords: [
      { date: '2023-09-20', type: 'Response Filed', description: 'Patent application submitted' },
      { date: '2024-01-15', type: 'Formality Examination', description: 'Formality examination passed', documentId: 'doc-006' },
      { date: '2024-03-01', type: 'Substantive Examination', description: 'Request for substantive examination submitted', documentId: 'doc-007' },
      { date: '2024-09-10', type: 'IPOPHL Correspondence', description: 'Awaiting substantive examination results' }
    ],
    notes: [
      'Expected timeline: 3-4 years for patent grant',
      'Follow up needed for substantive examination status',
      'Reimbursement pending university approval'
    ],
    hasActiveAlert: true,
    alertReason: 'Substantive examination pending for 9 months - follow-up recommended',
    daysInProcess: 456,
    stages: {
      formalityExamination: { completed: true, date: '2024-01-15' },
      substantiveExamination: { completed: false },
      publicationNotice: { completed: false }
    }
  },
  {
    id: 'ip-003',
    applicationCode: 'T-2024-001',
    type: 'Trademark',
    title: 'AgriTech Solutions - University Agricultural Extension Logo',
    description: 'Official branding and logo for the university\'s agricultural extension program serving local farmers.',
    source: 'Extension',
    creators: [
      { name: 'Dr. Ana Reyes', type: 'Internal', affiliation: 'Agriculture Extension Office', role: 'Director' },
      { name: 'Creative Design Studio', type: 'External', affiliation: 'External Design Firm', role: 'Designer' }
    ],
    dateOfApplication: '2024-06-01',
    dateSubmittedToIPOPHL: '2024-06-10',
    status: 'Granted',
    grantInfo: {
      dateGranted: '2024-11-20',
      certificateNumber: 'TM-REG-2024-12345',
      registrationDetails: 'Class 44: Agricultural services'
    },
    documents: [
      { id: 'doc-009', name: 'Logo Design Files', type: 'Requirement', uploadDate: '2024-06-01', url: '#' },
      { id: 'doc-010', name: 'Trademark Application Form', type: 'Requirement', uploadDate: '2024-06-01', url: '#' },
      { id: 'doc-011', name: 'Certificate of Registration', type: 'Acknowledgment', uploadDate: '2024-11-20', url: '#' },
      { id: 'doc-012', name: 'Applicant IDs', type: 'ID Copy', uploadDate: '2024-06-01', url: '#' }
    ],
    folderLink: 'https://drive.google.com/folder-t001',
    fundingSource: 'IPTBM Funds',
    fundingAmount: 8000,
    reimbursementStatus: 'Completed',
    mailingRecords: [
      { date: '2024-06-10', type: 'Response Filed', description: 'Trademark application submitted' },
      { date: '2024-08-15', type: 'Notice of Publication', description: 'Published in IPO Gazette' },
      { date: '2024-11-20', type: 'IPOPHL Correspondence', description: 'Certificate of Registration issued' }
    ],
    notes: [
      'No opposition filed during publication period',
      'Registration valid for 10 years from filing date'
    ],
    hasActiveAlert: false,
    daysInProcess: 173
  },
  {
    id: 'ip-004',
    applicationCode: 'U-2024-001',
    type: 'Utility Model',
    title: 'Portable Rainwater Harvesting and Filtration System',
    source: 'Student Initiative',
    creators: [
      { name: 'Eng. Carlos Villa', type: 'Internal', affiliation: 'Civil Engineering', role: 'Lead Student' },
      { name: 'Dr. Luis Santos', type: 'Internal', affiliation: 'Faculty Adviser', role: 'Adviser' }
    ],
    dateOfApplication: '2024-07-15',
    dateSubmittedToIPOPHL: '2024-07-25',
    expectedCompletionDate: '2025-07-25',
    applicationNumber: 'UM-1-2024-000678',
    status: 'Ongoing',
    documents: [
      { id: 'doc-013', name: 'Utility Model Specification', type: 'Requirement', uploadDate: '2024-07-15', url: '#' },
      { id: 'doc-014', name: 'Technical Drawings', type: 'Requirement', uploadDate: '2024-07-15', url: '#' },
      { id: 'doc-015', name: 'Formality Examination Report', type: 'Examination Report', uploadDate: '2024-10-01', url: '#' },
      { id: 'doc-016', name: 'Creator IDs', type: 'ID Copy', uploadDate: '2024-07-15', url: '#' }
    ],
    folderLink: 'https://drive.google.com/folder-u001',
    fundingSource: 'IPTBM Funds',
    fundingAmount: 12000,
    reimbursementStatus: 'Ongoing',
    mailingRecords: [
      { date: '2024-07-25', type: 'Response Filed', description: 'Utility model application submitted' },
      { date: '2024-10-01', type: 'Formality Examination', description: 'Formality examination completed', documentId: 'doc-015' },
      { date: '2024-11-15', type: 'IPOPHL Correspondence', description: 'Awaiting final grant decision' }
    ],
    notes: [
      'Student capstone project - high innovation potential',
      'Expected grant within 12 months',
      'Reimbursement pending completion'
    ],
    hasActiveAlert: false,
    daysInProcess: 152,
    stages: {
      formalityExamination: { completed: true, date: '2024-10-01' },
      substantiveExamination: { completed: false }
    }
  },
  {
    id: 'ip-005',
    applicationCode: 'C-2024-002',
    type: 'Copyright',
    title: 'Interactive Mathematics Learning Video Series (Grades 7-12)',
    source: 'Faculty',
    creators: [
      { name: 'Prof. Lisa Garcia', type: 'Internal', affiliation: 'Mathematics Department', role: 'Content Creator' },
      { name: 'Video Production Team', type: 'Internal', affiliation: 'Multimedia Center', role: 'Producer' }
    ],
    dateOfApplication: '2024-11-01',
    dateSubmittedToIPOPHL: '2024-11-08',
    status: 'For Filing',
    documents: [
      { id: 'doc-017', name: 'Video Series Episodes (USB)', type: 'Requirement', uploadDate: '2024-11-01', url: '#' },
      { id: 'doc-018', name: 'Script and Lesson Plans', type: 'Supporting Doc', uploadDate: '2024-11-01', url: '#' },
      { id: 'doc-019', name: 'Creator IDs', type: 'ID Copy', uploadDate: '2024-11-01', url: '#' }
    ],
    folderLink: 'https://drive.google.com/folder-c002',
    fundingSource: 'IPTBM Funds',
    fundingAmount: 3000,
    reimbursementStatus: 'Not Applicable',
    mailingRecords: [
      { date: '2024-11-08', type: 'Response Filed', description: 'Copyright application submitted to IPOPHL' }
    ],
    notes: [
      'Submitted on November 8, 2024',
      'Awaiting TCR assignment',
      'Fast-track request due to DepEd partnership'
    ],
    hasActiveAlert: true,
    alertReason: 'Submitted over 4 weeks ago - expected processing time exceeded',
    daysInProcess: 36
  },
  {
    id: 'ip-006',
    applicationCode: 'P-2024-002',
    type: 'Patent',
    title: 'Solar-Powered Irrigation Control System with IoT Integration',
    source: 'Research',
    creators: [
      { name: 'Dr. Roberto Gomez', type: 'Internal', affiliation: 'Electronics Engineering', role: 'Principal Inventor' },
      { name: 'Eng. Sarah Lee', type: 'External', affiliation: 'Tech Innovations Corp.', role: 'Co-Inventor' }
    ],
    dateOfApplication: '2024-09-05',
    dateSubmittedToIPOPHL: '2024-09-15',
    expectedCompletionDate: '2028-09-15',
    applicationNumber: 'PH-1-2024-052891',
    status: 'Ongoing',
    documents: [
      { id: 'doc-020', name: 'Patent Specification', type: 'Requirement', uploadDate: '2024-09-05', url: '#' },
      { id: 'doc-021', name: 'Technical Diagrams', type: 'Requirement', uploadDate: '2024-09-05', url: '#' },
      { id: 'doc-022', name: 'Prior Art Search Report', type: 'Supporting Doc', uploadDate: '2024-09-05', url: '#' },
      { id: 'doc-023', name: 'Formality Examination Notice', type: 'Examination Report', uploadDate: '2024-11-20', url: '#' },
      { id: 'doc-024', name: 'Inventor IDs', type: 'ID Copy', uploadDate: '2024-09-05', url: '#' }
    ],
    folderLink: 'https://drive.google.com/folder-p002',
    fundingSource: 'University/DOST-PCARRD',
    fundingAmount: 50000,
    reimbursementStatus: 'Ongoing',
    mailingRecords: [
      { date: '2024-09-15', type: 'Response Filed', description: 'Patent application filed' },
      { date: '2024-11-20', type: 'Formality Examination', description: 'Formality examination notice received', documentId: 'doc-023' }
    ],
    notes: [
      'Co-developed with industry partner',
      'Expected 4-year processing timeline',
      'Awaiting formality examination completion'
    ],
    hasActiveAlert: false,
    daysInProcess: 91,
    stages: {
      formalityExamination: { completed: false },
      substantiveExamination: { completed: false }
    }
  },
  {
    id: 'ip-007',
    applicationCode: 'C-2023-003',
    type: 'Copyright',
    title: 'University Hymn and Institutional Anthems Collection',
    description: 'Official musical compositions including the university hymn and ceremonial anthems.',
    source: 'Faculty',
    creators: [
      { name: 'Prof. Antonio Rivera', type: 'Internal', affiliation: 'Music Department', role: 'Composer' }
    ],
    dateOfApplication: '2023-05-10',
    dateSubmittedToIPOPHL: '2023-05-15',
    status: 'Granted',
    grantInfo: {
      dateGranted: '2023-07-20',
      tcrNumber: 'TCR-2023-05432',
      registrationDetails: 'Registered as musical works'
    },
    documents: [
      { id: 'doc-025', name: 'Musical Scores', type: 'Requirement', uploadDate: '2023-05-10', url: '#' },
      { id: 'doc-026', name: 'Audio Recordings', type: 'Requirement', uploadDate: '2023-05-10', url: '#' },
      { id: 'doc-027', name: 'Certificate of Registration', type: 'Acknowledgment', uploadDate: '2023-07-20', url: '#' },
      { id: 'doc-028', name: 'Composer ID', type: 'ID Copy', uploadDate: '2023-05-10', url: '#' }
    ],
    folderLink: 'https://drive.google.com/folder-c003',
    fundingSource: 'IPTBM Funds',
    fundingAmount: 2000,
    reimbursementStatus: 'Completed',
    mailingRecords: [
      { date: '2023-05-15', type: 'Response Filed', description: 'Copyright application submitted' },
      { date: '2023-07-20', type: 'IPOPHL Correspondence', description: 'TCR certificate received' }
    ],
    notes: [
      'University official anthems',
      'Registration completed successfully'
    ],
    hasActiveAlert: false,
    daysInProcess: 71
  },
  {
    id: 'ip-008',
    applicationCode: 'U-2024-002',
    type: 'Utility Model',
    title: 'Modular Classroom Ventilation System',
    source: 'Staff',
    creators: [
      { name: 'Eng. Miguel Torres', type: 'Internal', affiliation: 'Facilities Management', role: 'Designer' }
    ],
    dateOfApplication: '2024-10-10',
    status: 'Lacking Requirements',
    documents: [
      { id: 'doc-029', name: 'Initial Design Sketch', type: 'Supporting Doc', uploadDate: '2024-10-10', url: '#' },
      { id: 'doc-030', name: 'Creator ID', type: 'ID Copy', uploadDate: '2024-10-10', url: '#' }
    ],
    folderLink: 'https://drive.google.com/folder-u002',
    fundingSource: 'No Funding',
    reimbursementStatus: 'Not Applicable',
    mailingRecords: [],
    notes: [
      'Incomplete technical drawings - requested from creator',
      'Pending full specification document',
      'Target submission: January 2025'
    ],
    hasActiveAlert: true,
    alertReason: 'Lacking requirements for over 60 days - follow-up needed',
    daysInProcess: 65
  }
];

// Helper functions
export const getIPRecordsByType = (type) => {
  return sampleIPRecords.filter(record => record.type === type);
};

export const getIPRecordsByStatus = (status) => {
  return sampleIPRecords.filter(record => record.status === status);
};

export const getActiveAlerts = () => {
  return sampleIPRecords.filter(record => record.hasActiveAlert);
};

export const searchIPRecords = (query) => {
  const lowerQuery = query.toLowerCase();
  return sampleIPRecords.filter(record => 
    record.applicationCode.toLowerCase().includes(lowerQuery) ||
    record.title.toLowerCase().includes(lowerQuery) ||
    record.creators.some(creator => creator.name.toLowerCase().includes(lowerQuery))
  );
};

export const getIPStatistics = () => {
  return {
    total: sampleIPRecords.length,
    byType: {
      patent: sampleIPRecords.filter(r => r.type === 'Patent').length,
      copyright: sampleIPRecords.filter(r => r.type === 'Copyright').length,
      trademark: sampleIPRecords.filter(r => r.type === 'Trademark').length,
      utilityModel: sampleIPRecords.filter(r => r.type === 'Utility Model').length
    },
    byStatus: {
      granted: sampleIPRecords.filter(r => r.status === 'Granted').length,
      ongoing: sampleIPRecords.filter(r => r.status === 'Ongoing').length,
      forFiling: sampleIPRecords.filter(r => r.status === 'For Filing').length,
      lackingRequirements: sampleIPRecords.filter(r => r.status === 'Lacking Requirements').length,
      underDevelopment: sampleIPRecords.filter(r => r.status === 'Under Development').length,
      declined: sampleIPRecords.filter(r => r.status === 'Declined').length
    },
    activeAlerts: sampleIPRecords.filter(r => r.hasActiveAlert).length,
    totalFunding: sampleIPRecords.reduce((sum, r) => sum + (r.fundingAmount || 0), 0)
  };
};
