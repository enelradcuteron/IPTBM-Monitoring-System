// Comprehensive IP Data Structures for IPTBM System

// Sample data generator with realistic IPTBM records
export const generateSampleIPRecords = () => {
  const records = []
  
  // Patent samples
  records.push({
    id: 'p-001',
    type: 'Patent',
    applicationCode: 'P-2024-001',
    title: 'Automated Coconut Dehusking Machine with AI-Powered Quality Assessment',
    projectTitle: 'Smart Agriculture Tools Development',
    source: 'Research',
    creators: [
      { id: 'c1', name: 'Dr. Maria Santos', type: 'Internal', affiliation: 'Engineering Dept', email: 'msantos@university.edu', role: 'Lead Inventor' },
      { id: 'c2', name: 'Prof. Juan Reyes', type: 'Internal', affiliation: 'Computer Science', email: 'jreyes@university.edu', role: 'Co-Inventor' },
      { id: 'c3', name: 'Dr. Robert Chen', type: 'External', affiliation: 'Tech Solutions Inc.', email: 'rchen@techsolutions.com', role: 'Technical Consultant' }
    ],
    documents: [],
    dateOfApplication: '2024-01-15',
    applicationNumber: 'PH-2024-050123',
    status: 'Ongoing',
    remarks: 'Awaiting substantive examination results',
    notes: ['Initial formality examination passed on Feb 2024', 'Request for additional technical specifications sent'],
    corrections: [],
    fundingSource: 'DOST-PCARRD',
    fundingAmount: 85000,
    reimbursementStatus: 'Ongoing',
    mailingRecords: [
      {
        id: 'm1',
        date: '2024-01-15',
        type: 'Application Sent',
        description: 'Initial patent application submitted to IPOPHL',
        documents: [],
        completed: true
      },
      {
        id: 'm2',
        date: '2024-02-10',
        type: 'Formality Examination',
        description: 'Formality examination report received - Approved',
        documents: [],
        completed: true
      },
      {
        id: 'm3',
        date: '2024-03-15',
        type: 'Response Filed',
        description: 'Response to request for technical clarifications',
        documents: [],
        deadline: '2024-04-15',
        completed: true
      }
    ],
    lastUpdated: '2024-03-15',
    nextDeadline: '2024-06-15',
    alertEnabled: true,
    expectedProcessingTime: '3-4 years',
    daysInProcess: 89,
    ipophlEmails: [],
    appealHistory: [],
    createdBy: 'admin@university.edu',
    createdDate: '2024-01-10',
    lastModifiedBy: 'admin@university.edu',
    lastModifiedDate: '2024-03-15'
  })

  // Copyright samples
  records.push({
    id: 'c-001',
    type: 'Copyright',
    applicationCode: 'C-2024-001',
    title: 'University Learning Management System (ULMS) Software',
    source: 'Faculty',
    creators: [
      { id: 'c4', name: 'Prof. Anna Garcia', type: 'Internal', affiliation: 'IT Department', role: 'Lead Developer' },
      { id: 'c5', name: 'Mr. Carlos Bautista', type: 'Internal', affiliation: 'IT Support Staff', role: 'Co-Developer' }
    ],
    documents: [],
    dateOfApplication: '2024-02-20',
    grantInfo: {
      dateGranted: '2024-03-05',
      tcrNumber: 'TCR-2024-00456'
    },
    status: 'Granted',
    remarks: 'Copyright granted successfully',
    notes: ['Fast-tracked due to urgency', 'Certificate received'],
    corrections: [],
    fundingSource: 'University Funds',
    fundingAmount: 5000,
    reimbursementStatus: 'Completed',
    mailingRecords: [
      {
        id: 'm4',
        date: '2024-02-20',
        type: 'Application Sent',
        description: 'Copyright registration application submitted',
        documents: [],
        completed: true
      },
      {
        id: 'm5',
        date: '2024-03-05',
        type: 'Acknowledgment',
        description: 'Copyright certificate issued',
        documents: [],
        completed: true
      }
    ],
    lastUpdated: '2024-03-05',
    alertEnabled: false,
    expectedProcessingTime: '2-3 weeks',
    daysInProcess: 14,
    ipophlEmails: [],
    appealHistory: [],
    createdBy: 'admin@university.edu',
    createdDate: '2024-02-15',
    lastModifiedBy: 'admin@university.edu',
    lastModifiedDate: '2024-03-05'
  })

  // Trademark samples
  records.push({
    id: 't-001',
    type: 'Trademark',
    applicationCode: 'T-2024-001',
    title: 'AgriTech Solutions - University Innovation Brand',
    source: 'Extension',
    creators: [
      { id: 'c6', name: 'Dr. Elena Rodriguez', type: 'Internal', affiliation: 'Agriculture Extension', role: 'Brand Creator' }
    ],
    documents: [],
    dateOfApplication: '2023-11-10',
    grantInfo: {
      dateGranted: '2024-02-28',
      certificateNumber: 'TM-2024-12345',
      registrationNumber: 'REG-456789',
      validUntil: '2034-02-28'
    },
    status: 'Granted',
    remarks: 'Trademark successfully registered',
    notes: ['Opposition period ended without challenges', 'Certificate issued'],
    corrections: [],
    fundingSource: 'IPTBM Funds',
    fundingAmount: 12000,
    reimbursementStatus: 'Completed',
    mailingRecords: [
      {
        id: 'm6',
        date: '2023-11-10',
        type: 'Application Sent',
        description: 'Trademark application filed',
        documents: [],
        completed: true
      },
      {
        id: 'm7',
        date: '2024-01-15',
        type: 'Publication Notice',
        description: 'Published in IPO Gazette for opposition',
        documents: [],
        completed: true
      },
      {
        id: 'm8',
        date: '2024-02-28',
        type: 'Acknowledgment',
        description: 'Trademark registration certificate issued',
        documents: [],
        completed: true
      }
    ],
    lastUpdated: '2024-02-28',
    alertEnabled: false,
    expectedProcessingTime: '3-4 months',
    daysInProcess: 110,
    ipophlEmails: [],
    appealHistory: [],
    createdBy: 'admin@university.edu',
    createdDate: '2023-11-05',
    lastModifiedBy: 'admin@university.edu',
    lastModifiedDate: '2024-02-28'
  })

  // Utility Model sample
  records.push({
    id: 'u-001',
    type: 'Utility Model',
    applicationCode: 'U-2024-001',
    title: 'Modular Rainwater Harvesting System for Urban Areas',
    projectTitle: 'Sustainable Water Management Project',
    source: 'Student Initiative',
    creators: [
      { id: 'c7', name: 'John Paul Mendoza', type: 'Internal', affiliation: 'Civil Engineering - 4th Year', role: 'Student Researcher' },
      { id: 'c8', name: 'Dr. Rafael Torres', type: 'Internal', affiliation: 'Civil Engineering Dept', role: 'Faculty Adviser' }
    ],
    documents: [],
    dateOfApplication: '2024-01-20',
    applicationNumber: 'UM-2024-003421',
    status: 'Ongoing',
    remarks: 'Under formality examination',
    notes: ['Waiting for examination report', 'Expected response by end of April'],
    corrections: [],
    fundingSource: 'University Funds',
    fundingAmount: 25000,
    reimbursementStatus: 'Pending',
    mailingRecords: [
      {
        id: 'm9',
        date: '2024-01-20',
        type: 'Application Sent',
        description: 'Utility model application submitted',
        documents: [],
        completed: true
      }
    ],
    lastUpdated: '2024-01-20',
    nextDeadline: '2024-04-30',
    alertEnabled: true,
    expectedProcessingTime: '2-3 months',
    daysInProcess: 75,
    ipophlEmails: [],
    appealHistory: [],
    createdBy: 'admin@university.edu',
    createdDate: '2024-01-15',
    lastModifiedBy: 'admin@university.edu',
    lastModifiedDate: '2024-01-20'
  })

  // More samples with various statuses
  records.push({
    id: 'c-002',
    type: 'Copyright',
    applicationCode: 'C-2024-002',
    title: 'Instructional Video Series: Advanced Mathematics for Engineers',
    source: 'Faculty',
    creators: [
      { id: 'c9', name: 'Prof. Linda Perez', type: 'Internal', affiliation: 'Mathematics Dept', role: 'Content Creator' }
    ],
    documents: [],
    dateOfApplication: '2024-03-10',
    status: 'For Filing',
    remarks: 'Awaiting final document requirements',
    notes: ['Need to complete affidavit of authorship', 'Video files ready for submission'],
    corrections: [],
    fundingSource: 'IPTBM Funds',
    fundingAmount: 3000,
    reimbursementStatus: 'Not Applicable',
    mailingRecords: [],
    lastUpdated: '2024-03-10',
    nextDeadline: '2024-04-10',
    alertEnabled: true,
    expectedProcessingTime: '2-3 weeks',
    daysInProcess: 5,
    ipophlEmails: [],
    appealHistory: [],
    createdBy: 'admin@university.edu',
    createdDate: '2024-03-10',
    lastModifiedBy: 'admin@university.edu',
    lastModifiedDate: '2024-03-10'
  })

  return records
}

// Utility functions
export const generateApplicationCode = (type, year, sequence) => {
  const prefix = {
    'Patent': 'P',
    'Copyright': 'C',
    'Trademark': 'T',
    'Utility Model': 'U'
  }[type]
  
  return `${prefix}-${year}-${String(sequence).padStart(3, '0')}`
}

export const calculateDaysInProcess = (dateOfApplication) => {
  const appDate = new Date(dateOfApplication)
  const today = new Date()
  const diff = today.getTime() - appDate.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export const isDeadlineApproaching = (deadline, daysThreshold = 30) => {
  if (!deadline) return false
  
  const deadlineDate = new Date(deadline)
  const today = new Date()
  const diff = deadlineDate.getTime() - today.getTime()
  const daysRemaining = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  return daysRemaining <= daysThreshold && daysRemaining >= 0
}

export const isDeadlineOverdue = (deadline) => {
  if (!deadline) return false
  
  const deadlineDate = new Date(deadline)
  const today = new Date()
  
  return today > deadlineDate
}

export const getStatusColor = (status) => {
  const colors = {
    'Lacking Requirements': 'bg-red-100 text-red-700',
    'Under Development': 'bg-yellow-100 text-yellow-700',
    'For Filing': 'bg-blue-100 text-blue-700',
    'Ongoing': 'bg-purple-100 text-purple-700',
    'Published': 'bg-indigo-100 text-indigo-700',
    'Granted': 'bg-green-100 text-green-700',
    'Declined': 'bg-gray-100 text-gray-700'
  }
  
  return colors[status] || 'bg-gray-100 text-gray-700'
}

export const getIPTypeColor = (type) => {
  const colors = {
    'Patent': 'bg-blue-600 text-white',
    'Copyright': 'bg-green-600 text-white',
    'Trademark': 'bg-purple-600 text-white',
    'Utility Model': 'bg-orange-600 text-white'
  }
  
  return colors[type]
}
