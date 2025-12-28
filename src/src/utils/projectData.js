// Project Tracking Data - For ongoing university projects before formal IP filing

// Sample project data
export const generateSampleProjects = () => {
  const projects = []
  
  projects.push({
    id: 'proj-001',
    title: 'Smart Irrigation System with IoT Sensors',
    description: 'An automated irrigation system that uses soil moisture sensors and weather data to optimize water usage in agricultural fields',
    projectCode: 'AGRI-2024-001',
    stage: 'Development',
    intendedIPType: 'Patent',
    startDate: '2023-09-01',
    expectedCompletionDate: '2024-06-30',
    projectLeader: {
      id: 'pl1',
      name: 'Dr. Ricardo Fernandez',
      role: 'Project Lead / Associate Professor',
      affiliation: 'Agricultural Engineering Department',
      email: 'rfernandez@university.edu',
      phone: '+63 917 123 4567',
      willingnessForIP: 'Highly Interested',
      notes: 'Very enthusiastic about patent filing. Has prior experience with IP'
    },
    teamMembers: [
      {
        id: 'tm1',
        name: 'Engr. Michelle Santos',
        role: 'Hardware Developer',
        affiliation: 'Agricultural Engineering',
        email: 'msantos@university.edu',
        willingnessForIP: 'Interested'
      },
      {
        id: 'tm2',
        name: 'Mark Dela Cruz',
        role: 'Software Developer / Student',
        affiliation: 'Computer Science - MS Student',
        email: 'mdelacruz@student.university.edu',
        willingnessForIP: 'Highly Interested'
      }
    ],
    department: 'Agricultural Engineering',
    fundingSource: 'DOST-PCARRD Grant',
    fundingAmount: 250000,
    ipReadiness: 65,
    assessmentNotes: [
      'Prototype is functional and undergoing field testing',
      'Need to complete comparative analysis with existing systems',
      'Technical documentation 80% complete',
      'Patent search conducted - appears novel'
    ],
    barriersToFiling: [
      'Waiting for final field test results',
      'Need budget allocation for patent filing fees'
    ],
    supportNeeded: [
      'Patent attorney consultation',
      'Technical writing support for patent specification'
    ],
    lastContactDate: '2024-03-10',
    nextFollowUpDate: '2024-04-15',
    communicationLog: [
      {
        id: 'comm1',
        date: '2024-03-10',
        type: 'Meeting',
        summary: 'Discussed project progress and IP filing timeline',
        outcome: 'Team agreed to target June 2024 for filing',
        nextAction: 'Complete field testing by end of April'
      },
      {
        id: 'comm2',
        date: '2024-02-15',
        type: 'Email',
        summary: 'Sent IP protection orientation materials',
        outcome: 'Team reviewed and expressed interest'
      }
    ],
    documents: [],
    milestones: [
      {
        id: 'ms1',
        title: 'Prototype Development',
        description: 'Complete working prototype',
        targetDate: '2024-01-31',
        completedDate: '2024-01-28',
        completed: true
      },
      {
        id: 'ms2',
        title: 'Field Testing',
        description: 'Complete 3-month field testing',
        targetDate: '2024-04-30',
        completed: false
      },
      {
        id: 'ms3',
        title: 'Patent Filing',
        description: 'Submit patent application',
        targetDate: '2024-06-30',
        completed: false
      }
    ],
    priority: 'High',
    alertEnabled: true,
    createdBy: 'admin@university.edu',
    createdDate: '2023-09-01',
    lastModifiedBy: 'admin@university.edu',
    lastModifiedDate: '2024-03-10'
  })

  projects.push({
    id: 'proj-002',
    title: 'Mobile App for Farmers Market Direct Selling',
    description: 'A mobile application connecting local farmers directly with consumers for fresh produce sales',
    stage: 'Ready for Filing',
    intendedIPType: 'Copyright',
    startDate: '2023-11-15',
    expectedCompletionDate: '2024-03-31',
    projectLeader: {
      id: 'pl2',
      name: 'Prof. Sarah Villanueva',
      role: 'Project Lead',
      affiliation: 'Information Technology Department',
      email: 'svillanueva@university.edu',
      willingnessForIP: 'Highly Interested',
      notes: 'Ready to proceed with copyright filing. App is complete and tested.'
    },
    teamMembers: [
      {
        id: 'tm3',
        name: 'Angela Reyes',
        role: 'Lead Developer / Student',
        affiliation: 'IT - 4th Year',
        email: 'areyes@student.university.edu',
        willingnessForIP: 'Highly Interested'
      }
    ],
    department: 'Information Technology',
    fundingSource: 'University Innovation Fund',
    fundingAmount: 50000,
    ipReadiness: 95,
    assessmentNotes: [
      'Application fully developed and launched',
      'User testing completed with positive feedback',
      'Source code and documentation ready',
      'All requirements for copyright filing prepared'
    ],
    barriersToFiling: [
      'Waiting for final approval from Dean'
    ],
    supportNeeded: [
      'Filing fee budget confirmation'
    ],
    lastContactDate: '2024-03-12',
    nextFollowUpDate: '2024-03-20',
    communicationLog: [
      {
        id: 'comm3',
        date: '2024-03-12',
        type: 'Meeting',
        summary: 'Final review before copyright filing',
        outcome: 'All documents ready, waiting for budget release',
        nextAction: 'Follow up with Finance Office'
      }
    ],
    documents: [],
    milestones: [
      {
        id: 'ms4',
        title: 'App Development',
        description: 'Complete mobile app development',
        targetDate: '2024-02-28',
        completedDate: '2024-02-25',
        completed: true
      },
      {
        id: 'ms5',
        title: 'User Testing',
        description: 'Conduct user acceptance testing',
        targetDate: '2024-03-15',
        completedDate: '2024-03-10',
        completed: true
      },
      {
        id: 'ms6',
        title: 'Copyright Filing',
        description: 'Submit copyright application',
        targetDate: '2024-03-31',
        completed: false
      }
    ],
    priority: 'High',
    alertEnabled: true,
    createdBy: 'admin@university.edu',
    createdDate: '2023-11-15',
    lastModifiedBy: 'admin@university.edu',
    lastModifiedDate: '2024-03-12'
  })

  projects.push({
    id: 'proj-003',
    title: 'Biodegradable Food Packaging from Agricultural Waste',
    description: 'Development of eco-friendly food packaging materials using coconut husk and rice straw',
    stage: 'Testing',
    intendedIPType: 'Patent',
    startDate: '2024-01-10',
    expectedCompletionDate: '2024-12-31',
    projectLeader: {
      id: 'pl3',
      name: 'Dr. Teresa Aquino',
      role: 'Principal Investigator',
      affiliation: 'Chemistry Department',
      email: 'taquino@university.edu',
      willingnessForIP: 'Undecided',
      notes: 'Focused on research publication first. Need to discuss IP benefits.'
    },
    teamMembers: [
      {
        id: 'tm4',
        name: 'Dr. Ramon Cruz',
        role: 'Co-Researcher',
        affiliation: 'Materials Science',
        email: 'rcruz@university.edu',
        willingnessForIP: 'Interested'
      }
    ],
    department: 'Chemistry',
    fundingSource: 'DOST Research Grant',
    fundingAmount: 500000,
    ipReadiness: 40,
    assessmentNotes: [
      'Research in progress, showing promising results',
      'Laboratory testing ongoing',
      'Need to complete durability and biodegradability tests',
      'Novelty assessment pending'
    ],
    barriersToFiling: [
      'Team prefers to publish research paper first',
      'IP orientation needed for principal investigator',
      'Long timeline - not expected to be ready until late 2024'
    ],
    supportNeeded: [
      'IP awareness seminar for research team',
      'Guidance on publication vs patenting strategy'
    ],
    lastContactDate: '2024-02-20',
    nextFollowUpDate: '2024-05-01',
    communicationLog: [
      {
        id: 'comm4',
        date: '2024-02-20',
        type: 'Meeting',
        summary: 'Initial IP orientation and project assessment',
        outcome: 'Team interested but concerned about publication timeline',
        nextAction: 'Schedule follow-up meeting to discuss IP strategy'
      }
    ],
    documents: [],
    milestones: [
      {
        id: 'ms7',
        title: 'Laboratory Testing',
        description: 'Complete laboratory-scale testing',
        targetDate: '2024-06-30',
        completed: false
      },
      {
        id: 'ms8',
        title: 'Pilot Scale Production',
        description: 'Produce pilot batches for testing',
        targetDate: '2024-09-30',
        completed: false
      }
    ],
    priority: 'Medium',
    alertEnabled: true,
    createdBy: 'admin@university.edu',
    createdDate: '2024-01-10',
    lastModifiedBy: 'admin@university.edu',
    lastModifiedDate: '2024-02-20'
  })

  projects.push({
    id: 'proj-004',
    title: 'University Green Campus Initiative Logo and Brand',
    description: 'Branding materials for university sustainability program',
    stage: 'Ready for Filing',
    intendedIPType: 'Trademark',
    startDate: '2024-02-01',
    expectedCompletionDate: '2024-03-31',
    projectLeader: {
      id: 'pl4',
      name: 'Ms. Patricia Hernandez',
      role: 'Marketing Director',
      affiliation: 'University Relations Office',
      email: 'phernandez@university.edu',
      willingnessForIP: 'Highly Interested',
      notes: 'Brand is finalized and in use. Ready for trademark protection.'
    },
    teamMembers: [],
    department: 'University Relations',
    fundingSource: 'University Budget',
    fundingAmount: 15000,
    ipReadiness: 100,
    assessmentNotes: [
      'Logo design finalized and approved',
      'Brand guidelines completed',
      'Currently in use across campus',
      'Trademark search conducted - name available'
    ],
    barriersToFiling: [
      'None - ready to file'
    ],
    supportNeeded: [
      'Trademark filing assistance'
    ],
    lastContactDate: '2024-03-05',
    nextFollowUpDate: '2024-03-18',
    communicationLog: [
      {
        id: 'comm5',
        date: '2024-03-05',
        type: 'Email',
        summary: 'Confirmed readiness for trademark filing',
        outcome: 'All requirements prepared',
        nextAction: 'Schedule filing with IPOPHL'
      }
    ],
    documents: [],
    milestones: [
      {
        id: 'ms9',
        title: 'Trademark Filing',
        description: 'Submit trademark application',
        targetDate: '2024-03-20',
        completed: false
      }
    ],
    priority: 'Medium',
    alertEnabled: true,
    createdBy: 'admin@university.edu',
    createdDate: '2024-02-01',
    lastModifiedBy: 'admin@university.edu',
    lastModifiedDate: '2024-03-05'
  })

  return projects
}

// Utility functions
export const getProjectStageColor = (stage) => {
  const colors = {
    'Conceptual': 'bg-gray-100 text-gray-700',
    'Development': 'bg-blue-100 text-blue-700',
    'Testing': 'bg-yellow-100 text-yellow-700',
    'Ready for Filing': 'bg-green-100 text-green-700',
    'Filed': 'bg-purple-100 text-purple-700',
    'On Hold': 'bg-orange-100 text-orange-700',
    'Cancelled': 'bg-red-100 text-red-700'
  }
  
  return colors[stage]
}

export const getWillingnessColor = (willingness) => {
  const colors = {
    'Highly Interested': 'text-green-600',
    'Interested': 'text-blue-600',
    'Undecided': 'text-yellow-600',
    'Not Interested': 'text-red-600',
    'Not Contacted': 'text-gray-600'
  }
  
  return colors[willingness]
}

export const getPriorityColor = (priority) => {
  const colors = {
    'Low': 'bg-gray-100 text-gray-700',
    'Medium': 'bg-blue-100 text-blue-700',
    'High': 'bg-orange-100 text-orange-700',
    'Critical': 'bg-red-100 text-red-700'
  }
  
  return colors[priority]
}
