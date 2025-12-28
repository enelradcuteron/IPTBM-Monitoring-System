// Project Tracking Data - Pre-filing IP projects

export const sampleProjects = [
  {
    id: 'proj-001',
    projectCode: 'PROJ-2024-001',
    title: 'Smart Irrigation Control System for Rice Farms',
    description: 'IoT-based automated irrigation system with soil moisture sensors and weather integration for optimized water usage in rice cultivation',
    proponents: [
      {
        name: 'Dr. Benjamin Cruz',
        email: 'bcruz@university.edu.ph',
        phone: '+63-917-123-4567',
        role: 'Principal Investigator',
        department: 'Agricultural Engineering'
      },
      {
        name: 'Eng. Rachel Tan',
        email: 'rtan@university.edu.ph',
        phone: '+63-917-234-5678',
        role: 'Co-Investigator',
        department: 'Electronics Engineering'
      }
    ],
    department: 'Agricultural Engineering',
    stage: 'Testing',
    readinessPercentage: 65,
    targetIPType: 'Patent',
    willingnessToFile: 'Very Willing',
    startDate: '2024-03-15',
    expectedFilingDate: '2025-02-01',
    lastContactDate: '2024-12-01',
    priority: 'High',
    requiresFollowUp: true,
    followUpNotes: [
      'Field testing ongoing in Laguna rice farms',
      'Need to complete prior art search by January 2025',
      'Budget approval pending from DOST-PCARRD',
      'Proponents very enthusiastic, committed to filing'
    ],
    requirements: {
      technicalDocumentation: true,
      priorArtSearch: false,
      budgetApproval: false,
      proponentConsent: true,
      idCopies: true
    },
    estimatedFilingCost: 45000,
    fundingSecured: false
  },
  {
    id: 'proj-002',
    projectCode: 'PROJ-2024-002',
    title: 'Farmers\' Market Mobile Application Platform',
    description: 'Mobile app connecting farmers directly to consumers with real-time inventory, pricing, and delivery tracking',
    proponents: [
      {
        name: 'Prof. Elena Villanueva',
        email: 'evillanueva@university.edu.ph',
        phone: '+63-917-345-6789',
        role: 'Project Lead',
        department: 'Computer Science'
      },
      {
        name: 'Student Development Team',
        email: 'devteam@university.edu.ph',
        phone: '+63-917-456-7890',
        role: 'Developers',
        department: 'Computer Science'
      }
    ],
    department: 'Computer Science',
    stage: 'Ready for Filing',
    readinessPercentage: 95,
    targetIPType: 'Copyright',
    willingnessToFile: 'Very Willing',
    startDate: '2024-01-10',
    expectedFilingDate: '2024-12-20',
    lastContactDate: '2024-12-10',
    priority: 'High',
    requiresFollowUp: false,
    followUpNotes: [
      'App fully developed and tested',
      'Currently in beta with 50 farmers and 200 consumers',
      'Source code documentation complete',
      'Ready to file copyright application',
      'Team already prepared all requirements'
    ],
    requirements: {
      technicalDocumentation: true,
      priorArtSearch: true,
      budgetApproval: true,
      proponentConsent: true,
      idCopies: true
    },
    estimatedFilingCost: 5000,
    fundingSecured: true
  },
  {
    id: 'proj-003',
    projectCode: 'PROJ-2024-003',
    title: 'Biodegradable Food Packaging from Coconut Husks',
    description: 'Sustainable packaging material derived from coconut waste, biodegradable within 90 days',
    proponents: [
      {
        name: 'Dr. Carmen Lopez',
        email: 'clopez@university.edu.ph',
        phone: '+63-917-567-8901',
        role: 'Principal Researcher',
        department: 'Materials Science'
      }
    ],
    department: 'Materials Science',
    stage: 'Development',
    readinessPercentage: 40,
    targetIPType: 'Patent',
    willingnessToFile: 'Willing',
    startDate: '2024-06-01',
    expectedFilingDate: '2025-08-01',
    lastContactDate: '2024-11-20',
    priority: 'Medium',
    requiresFollowUp: true,
    followUpNotes: [
      'Material formulation still being optimized',
      'Durability tests in progress',
      'Need to establish manufacturing process before filing',
      'Researcher willing but cautious about timing'
    ],
    requirements: {
      technicalDocumentation: false,
      priorArtSearch: false,
      budgetApproval: false,
      proponentConsent: true,
      idCopies: true
    },
    estimatedFilingCost: 50000,
    fundingSecured: false
  },
  {
    id: 'proj-004',
    projectCode: 'PROJ-2024-004',
    title: 'Green Campus Initiative Branding and Logo System',
    description: 'Comprehensive branding system for university sustainability programs including logo, tagline, and visual identity',
    proponents: [
      {
        name: 'Dir. Alfonso Reyes',
        email: 'areyes@university.edu.ph',
        phone: '+63-917-678-9012',
        role: 'Director',
        department: 'Sustainability Office'
      }
    ],
    department: 'Sustainability Office',
    stage: 'Ready for Filing',
    readinessPercentage: 100,
    targetIPType: 'Trademark',
    willingnessToFile: 'Very Willing',
    startDate: '2024-04-01',
    expectedFilingDate: '2024-12-15',
    lastContactDate: '2024-12-08',
    priority: 'Medium',
    requiresFollowUp: false,
    followUpNotes: [
      'Logo design finalized and approved by university board',
      'Already in use across campus since August',
      'All documentation ready',
      'Funding approved from university marketing budget'
    ],
    requirements: {
      technicalDocumentation: true,
      priorArtSearch: true,
      budgetApproval: true,
      proponentConsent: true,
      idCopies: true
    },
    estimatedFilingCost: 8000,
    fundingSecured: true
  },
  {
    id: 'proj-005',
    projectCode: 'PROJ-2024-005',
    title: 'Philippine Medicinal Plants Database and Mobile Guide',
    description: 'Comprehensive digital database of Philippine medicinal plants with identification guides, usage information, and conservation status',
    proponents: [
      {
        name: 'Dr. Teresa Aquino',
        email: 'taquino@university.edu.ph',
        phone: '+63-917-789-0123',
        role: 'Lead Researcher',
        department: 'Biology Department'
      }
    ],
    department: 'Biology Department',
    stage: 'Documentation',
    readinessPercentage: 75,
    targetIPType: 'Copyright',
    willingnessToFile: 'Very Willing',
    startDate: '2024-02-01',
    expectedFilingDate: '2025-01-15',
    lastContactDate: '2024-12-05',
    priority: 'High',
    requiresFollowUp: true,
    followUpNotes: [
      'Database contains 350+ plant species',
      'Mobile app in final development stage',
      'Need to finalize user manual and documentation',
      'High cultural and scientific value',
      'Proponent very committed to filing'
    ],
    requirements: {
      technicalDocumentation: false,
      priorArtSearch: true,
      budgetApproval: true,
      proponentConsent: true,
      idCopies: true
    },
    estimatedFilingCost: 5000,
    fundingSecured: true
  },
  {
    id: 'proj-006',
    projectCode: 'PROJ-2023-001',
    title: 'Automated Tilapia Feeding System with Growth Monitoring',
    description: 'Automated aquaculture feeding system with camera-based growth tracking and water quality sensors',
    proponents: [
      {
        name: 'Eng. Roberto Flores',
        email: 'rflores@university.edu.ph',
        phone: '+63-917-890-1234',
        role: 'Inventor',
        department: 'Mechanical Engineering'
      }
    ],
    department: 'Mechanical Engineering',
    stage: 'Development',
    readinessPercentage: 55,
    targetIPType: 'Utility Model',
    willingnessToFile: 'Uncertain',
    startDate: '2023-09-01',
    expectedFilingDate: '2025-03-01',
    lastContactDate: '2024-10-15',
    priority: 'Medium',
    requiresFollowUp: true,
    followUpNotes: [
      'Prototype functional but needs refinement',
      'Proponent concerned about costs and time commitment',
      'May need more encouragement and support',
      'Last contact 2 months ago - need follow-up call'
    ],
    requirements: {
      technicalDocumentation: false,
      priorArtSearch: false,
      budgetApproval: false,
      proponentConsent: false,
      idCopies: false
    },
    estimatedFilingCost: 15000,
    fundingSecured: false
  },
  {
    id: 'proj-007',
    projectCode: 'PROJ-2024-006',
    title: 'E-Learning Modules for Climate Change Education',
    description: 'Interactive digital learning modules for K-12 students on climate change adaptation and mitigation',
    proponents: [
      {
        name: 'Prof. Nina Castillo',
        email: 'ncastillo@university.edu.ph',
        phone: '+63-917-901-2345',
        role: 'Module Developer',
        department: 'Education Department'
      }
    ],
    department: 'Education Department',
    stage: 'Ready for Filing',
    readinessPercentage: 90,
    targetIPType: 'Copyright',
    willingnessToFile: 'Very Willing',
    startDate: '2024-05-01',
    expectedFilingDate: '2024-12-30',
    lastContactDate: '2024-12-12',
    priority: 'High',
    requiresFollowUp: false,
    followUpNotes: [
      ' 12 modules complete and tested in 5 schools',
      'Positive feedback from teachers and students',
      'DepEd expressed interest in nationwide deployment',
      'Final review scheduled for this week'
    ],
    requirements: {
      technicalDocumentation: true,
      priorArtSearch: true,
      budgetApproval: true,
      proponentConsent: true,
      idCopies: true
    },
    estimatedFilingCost: 4000,
    fundingSecured: true
  },
  {
    id: 'proj-008',
    projectCode: 'PROJ-2024-007',
    title: 'Low-Cost Water Quality Testing Kit for Communities',
    description: 'Affordable, portable water testing kit for detecting common contaminants in rural water sources',
    proponents: [
      {
        name: 'Dr. Samuel Domingo',
        email: 'sdomingo@university.edu.ph',
        phone: '+63-917-012-3456',
        role: 'Principal Investigator',
        department: 'Chemistry Department'
      }
    ],
    department: 'Chemistry Department',
    stage: 'Testing',
    readinessPercentage: 70,
    targetIPType: 'Utility Model',
    willingnessToFile: 'Willing',
    startDate: '2024-07-01',
    expectedFilingDate: '2025-04-01',
    lastContactDate: '2024-12-03',
    priority: 'High',
    requiresFollowUp: true,
    followUpNotes: [
      'Field testing in 10 barangays ongoing',
      'Results promising - 95% accuracy vs lab tests',
      'Need to finalize manufacturing specs',
      'LGU partnerships in discussion'
    ],
    requirements: {
      technicalDocumentation: false,
      priorArtSearch: true,
      budgetApproval: true,
      proponentConsent: true,
      idCopies: true
    },
    estimatedFilingCost: 12000,
    fundingSecured: true
  },
  {
    id: 'proj-009',
    projectCode: 'PROJ-2024-008',
    title: 'Traditional Filipino Games Digital Archive',
    description: 'Multimedia database documenting traditional Filipino games with video demonstrations, rules, and cultural context',
    proponents: [
      {
        name: 'Prof. Maria Bautista',
        email: 'mbautista@university.edu.ph',
        phone: '+63-917-123-4567',
        role: 'Cultural Researcher',
        department: 'Philippine Studies'
      }
    ],
    department: 'Philippine Studies',
    stage: 'Development',
    readinessPercentage: 50,
    targetIPType: 'Copyright',
    willingnessToFile: 'Willing',
    startDate: '2024-08-01',
    expectedFilingDate: '2025-05-01',
    lastContactDate: '2024-11-25',
    priority: 'Low',
    requiresFollowUp: true,
    followUpNotes: [
      'Documented 25 games so far, target is 50',
      'Video production slow due to weather and scheduling',
      'Cultural preservation priority',
      'May need timeline extension'
    ],
    requirements: {
      technicalDocumentation: false,
      priorArtSearch: false,
      budgetApproval: false,
      proponentConsent: true,
      idCopies: true
    },
    estimatedFilingCost: 3000,
    fundingSecured: false
  },
  {
    id: 'proj-010',
    projectCode: 'PROJ-2024-009',
    title: 'Modular Greenhouse Design for Urban Farming',
    description: 'Space-efficient modular greenhouse system designed for rooftops and small urban spaces',
    proponents: [
      {
        name: 'Arch. Luis Fernando',
        email: 'lfernando@university.edu.ph',
        phone: '+63-917-234-5678',
        role: 'Designer',
        department: 'Architecture'
      }
    ],
    department: 'Architecture',
    stage: 'Testing',
    readinessPercentage: 60,
    targetIPType: 'Utility Model',
    willingnessToFile: 'Very Willing',
    startDate: '2024-04-15',
    expectedFilingDate: '2025-02-15',
    lastContactDate: '2024-12-07',
    priority: 'Medium',
    requiresFollowUp: true,
    followUpNotes: [
      '3 prototypes installed on campus buildings',
      'Monitoring crop yields and structural integrity',
      'Positive initial results',
      'Need 6 more months of data before filing'
    ],
    requirements: {
      technicalDocumentation: false,
      priorArtSearch: false,
      budgetApproval: true,
      proponentConsent: true,
      idCopies: true
    },
    estimatedFilingCost: 15000,
    fundingSecured: true
  }
];

// Helper functions
export const getProjectsByStage = (stage) => {
  return sampleProjects.filter(project => project.stage === stage);
};

export const getProjectsByPriority = (priority) => {
  return sampleProjects.filter(project => project.priority === priority);
};

export const getReadyForFilingProjects = () => {
  return sampleProjects.filter(project => project.readinessPercentage >= 80);
};

export const getProjectsRequiringFollowUp = () => {
  return sampleProjects.filter(project => project.requiresFollowUp);
};

export const searchProjects = (query) => {
  const lowerQuery = query.toLowerCase();
  return sampleProjects.filter(project => 
    project.projectCode.toLowerCase().includes(lowerQuery) ||
    project.title.toLowerCase().includes(lowerQuery) ||
    project.proponents.some(p => p.name.toLowerCase().includes(lowerQuery)) ||
    project.department.toLowerCase().includes(lowerQuery)
  );
};

export const getProjectStatistics = () => {
  return {
    total: sampleProjects.length,
    byStage: {
      ideation: sampleProjects.filter(p => p.stage === 'Ideation').length,
      development: sampleProjects.filter(p => p.stage === 'Development').length,
      testing: sampleProjects.filter(p => p.stage === 'Testing').length,
      documentation: sampleProjects.filter(p => p.stage === 'Documentation').length,
      readyForFiling: sampleProjects.filter(p => p.stage === 'Ready for Filing').length
    },
    byPriority: {
      critical: sampleProjects.filter(p => p.priority === 'Critical').length,
      high: sampleProjects.filter(p => p.priority === 'High').length,
      medium: sampleProjects.filter(p => p.priority === 'Medium').length,
      low: sampleProjects.filter(p => p.priority === 'Low').length
    },
    readyForFiling: sampleProjects.filter(p => p.readinessPercentage >= 80).length,
    requiresFollowUp: sampleProjects.filter(p => p.requiresFollowUp).length,
    totalEstimatedCost: sampleProjects.reduce((sum, p) => sum + (p.estimatedFilingCost || 0), 0)
  };
};
