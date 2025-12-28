import { useState } from 'react';
import { CheckCircle, Circle, Clock, XCircle, Search, User, Mail, Phone, Calendar, Hash, FileText, Filter, AlertCircle } from 'lucide-react';

interface Application {
  id: string;
  trackingCode: string;
  title: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  submissionDate: string;
  type: 'Patent' | 'Copyright' | 'Trademark' | 'Utility Model';
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected' | 'Revision Required';
  assignedTo: string;
  lastUpdated: string;
  notes: string;
  timeline: {
    step: string;
    date: string;
    completed: boolean;
    assignedTo?: string;
  }[];
}

const mockAllApplications: Application[] = [
  {
    id: '1',
    trackingCode: 'IPTM-2024-001',
    title: 'AI-Powered Image Recognition System',
    applicantName: 'Maria Santos',
    applicantEmail: 'maria.santos@example.com',
    applicantPhone: '+63 912 345 6789',
    submissionDate: '2024-12-08',
    type: 'Patent',
    status: 'Under Review',
    assignedTo: 'Dr. Juan Cruz',
    lastUpdated: '2024-12-09',
    notes: 'Technical review in progress. Initial assessment shows promising innovation.',
    timeline: [
      { step: 'Submitted', date: '2024-12-08', completed: true },
      { step: 'Initial Review', date: '2024-12-08', completed: true, assignedTo: 'Admin Team' },
      { step: 'Technical Evaluation', date: '2024-12-09', completed: true, assignedTo: 'Dr. Juan Cruz' },
      { step: 'Final Decision', date: 'Pending', completed: false },
      { step: 'Completed', date: 'Pending', completed: false },
    ],
  },
  {
    id: '2',
    trackingCode: 'IPTM-2024-002',
    title: 'Smart Home Automation Protocol',
    applicantName: 'Pedro Reyes',
    applicantEmail: 'pedro.reyes@example.com',
    applicantPhone: '+63 923 456 7890',
    submissionDate: '2024-11-25',
    type: 'Patent',
    status: 'Approved',
    assignedTo: 'Dr. Maria Lopez',
    lastUpdated: '2024-12-06',
    notes: 'Application approved. All requirements met. Ready for filing.',
    timeline: [
      { step: 'Submitted', date: '2024-11-25', completed: true },
      { step: 'Initial Review', date: '2024-11-25', completed: true, assignedTo: 'Admin Team' },
      { step: 'Technical Evaluation', date: '2024-11-26', completed: true, assignedTo: 'Dr. Maria Lopez' },
      { step: 'Final Decision', date: '2024-12-05', completed: true, assignedTo: 'Director' },
      { step: 'Completed', date: '2024-12-06', completed: true },
    ],
  },
  {
    id: '3',
    trackingCode: 'IPTM-2024-003',
    title: 'Renewable Energy Storage System',
    applicantName: 'Ana Garcia',
    applicantEmail: 'ana.garcia@example.com',
    applicantPhone: '+63 934 567 8901',
    submissionDate: '2024-11-15',
    type: 'Utility Model',
    status: 'Revision Required',
    assignedTo: 'Eng. Roberto Tan',
    lastUpdated: '2024-11-20',
    notes: 'Technical specifications need revision. Applicant has been notified.',
    timeline: [
      { step: 'Submitted', date: '2024-11-15', completed: true },
      { step: 'Initial Review', date: '2024-11-15', completed: true, assignedTo: 'Admin Team' },
      { step: 'Technical Evaluation', date: '2024-11-16', completed: true, assignedTo: 'Eng. Roberto Tan' },
      { step: 'Final Decision', date: '2024-11-20', completed: false },
      { step: 'Completed', date: 'Pending', completed: false },
    ],
  },
  {
    id: '4',
    trackingCode: 'IPTM-2024-004',
    title: 'Educational Software Platform',
    applicantName: 'Carlos Mendoza',
    applicantEmail: 'carlos.mendoza@example.com',
    applicantPhone: '+63 945 678 9012',
    submissionDate: '2024-12-10',
    type: 'Copyright',
    status: 'Submitted',
    assignedTo: 'Pending Assignment',
    lastUpdated: '2024-12-10',
    notes: 'Newly submitted. Awaiting initial review assignment.',
    timeline: [
      { step: 'Submitted', date: '2024-12-10', completed: true },
      { step: 'Initial Review', date: 'Pending', completed: false },
      { step: 'Technical Evaluation', date: 'Pending', completed: false },
      { step: 'Final Decision', date: 'Pending', completed: false },
      { step: 'Completed', date: 'Pending', completed: false },
    ],
  },
  {
    id: '5',
    trackingCode: 'IPTM-2024-005',
    title: 'Mobile Health Monitoring App',
    applicantName: 'Sofia Ramirez',
    applicantEmail: 'sofia.ramirez@example.com',
    applicantPhone: '+63 956 789 0123',
    submissionDate: '2024-12-05',
    type: 'Copyright',
    status: 'Under Review',
    assignedTo: 'Atty. Linda Santos',
    lastUpdated: '2024-12-07',
    notes: 'Copyright assessment in progress. Checking originality requirements.',
    timeline: [
      { step: 'Submitted', date: '2024-12-05', completed: true },
      { step: 'Initial Review', date: '2024-12-05', completed: true, assignedTo: 'Admin Team' },
      { step: 'Technical Evaluation', date: '2024-12-07', completed: true, assignedTo: 'Atty. Linda Santos' },
      { step: 'Final Decision', date: 'Pending', completed: false },
      { step: 'Completed', date: 'Pending', completed: false },
    ],
  },
];

export function TrackStatus() {
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredApplications = mockAllApplications.filter(app => {
    const matchesSearch = app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.trackingCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.applicantName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    const matchesType = filterType === 'all' || app.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'Rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'Under Review':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'Revision Required':
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      case 'Submitted':
        return <Circle className="w-5 h-5 text-yellow-600" />;
      default:
        return <Circle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Rejected':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Under Review':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Revision Required':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Submitted':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Patent':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Copyright':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Trademark':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'Utility Model':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const statusCounts = {
    total: mockAllApplications.length,
    submitted: mockAllApplications.filter(a => a.status === 'Submitted').length,
    underReview: mockAllApplications.filter(a => a.status === 'Under Review').length,
    approved: mockAllApplications.filter(a => a.status === 'Approved').length,
    revisionRequired: mockAllApplications.filter(a => a.status === 'Revision Required').length,
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Track Submissions</h1>
        <p className="text-gray-500">Monitor and manage all applications submitted by applicants</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Total Applications</p>
          <p className="text-gray-900">{statusCounts.total}</p>
        </div>
        <div className="bg-yellow-50 rounded-xl border border-yellow-200 p-4">
          <p className="text-sm text-yellow-700 mb-1">Newly Submitted</p>
          <p className="text-yellow-900">{statusCounts.submitted}</p>
        </div>
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
          <p className="text-sm text-blue-700 mb-1">Under Review</p>
          <p className="text-blue-900">{statusCounts.underReview}</p>
        </div>
        <div className="bg-orange-50 rounded-xl border border-orange-200 p-4">
          <p className="text-sm text-orange-700 mb-1">Needs Revision</p>
          <p className="text-orange-900">{statusCounts.revisionRequired}</p>
        </div>
        <div className="bg-green-50 rounded-xl border border-green-200 p-4">
          <p className="text-sm text-green-700 mb-1">Approved</p>
          <p className="text-green-900">{statusCounts.approved}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search by title, tracking code, or applicant name..."
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="all">All Statuses</option>
            <option value="Submitted">Submitted</option>
            <option value="Under Review">Under Review</option>
            <option value="Revision Required">Revision Required</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="all">All Types</option>
            <option value="Patent">Patent</option>
            <option value="Copyright">Copyright</option>
            <option value="Trademark">Trademark</option>
            <option value="Utility Model">Utility Model</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Applications List */}
        <div className="space-y-4">
          <h2 className="text-gray-900">Applications ({filteredApplications.length})</h2>
          
          {filteredApplications.length === 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No applications found matching your criteria</p>
            </div>
          )}

          {filteredApplications.map((app) => (
            <button
              key={app.id}
              onClick={() => setSelectedApp(app)}
              className={`w-full bg-white rounded-xl border-2 p-5 text-left hover:border-blue-300 transition-all ${
                selectedApp?.id === app.id ? 'border-blue-500 shadow-md' : 'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-1 rounded-lg text-xs border ${getTypeColor(app.type)}`}>
                      {app.type}
                    </span>
                    <span className={`px-2 py-1 rounded-lg text-xs border flex items-center gap-1 ${getStatusColor(app.status)}`}>
                      {getStatusIcon(app.status)}
                      {app.status}
                    </span>
                  </div>
                  <h3 className="text-gray-900 mb-1">{app.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <Hash className="w-4 h-4" />
                    {app.trackingCode}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <User className="w-4 h-4" />
                    {app.applicantName}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    Submitted: {app.submissionDate}
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-2 text-xs text-gray-600">
                Assigned to: <span className="text-gray-900">{app.assignedTo}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Application Details Timeline */}
        <div>
          {selectedApp ? (
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-8">
              <h2 className="text-gray-900 mb-4">Application Details</h2>
              
              <div className="mb-6">
                <h3 className="text-gray-900 mb-2">{selectedApp.title}</h3>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Tracking Code</p>
                    <p className="text-sm text-gray-900">{selectedApp.trackingCode}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Type</p>
                    <span className={`inline-block px-2 py-1 rounded-lg text-xs border ${getTypeColor(selectedApp.type)}`}>
                      {selectedApp.type}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Status</p>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border ${getStatusColor(selectedApp.status)}`}>
                      {getStatusIcon(selectedApp.status)}
                      {selectedApp.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Last Updated</p>
                    <p className="text-sm text-gray-900">{selectedApp.lastUpdated}</p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 mb-4">
                  <p className="text-xs text-gray-600 mb-2">Applicant Information</p>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <User className="w-4 h-4 text-gray-500" />
                      {selectedApp.applicantName}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Mail className="w-4 h-4 text-gray-500" />
                      {selectedApp.applicantEmail}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Phone className="w-4 h-4 text-gray-500" />
                      {selectedApp.applicantPhone}
                    </div>
                  </div>
                </div>
                
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg mb-4">
                  <p className="text-xs text-gray-600 mb-1">Review Notes</p>
                  <p className="text-sm text-gray-700">{selectedApp.notes}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-xs text-gray-600 mb-1">Assigned To</p>
                  <p className="text-sm text-gray-900">{selectedApp.assignedTo}</p>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-gray-900 mb-4">Review Timeline</h3>
                <div className="space-y-4">
                  {selectedApp.timeline.map((step, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            step.completed
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-200 text-gray-400'
                          }`}
                        >
                          {step.completed ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <Circle className="w-4 h-4" />
                          )}
                        </div>
                        {index < selectedApp.timeline.length - 1 && (
                          <div
                            className={`w-0.5 h-8 ${
                              step.completed ? 'bg-blue-600' : 'bg-gray-200'
                            }`}
                          />
                        )}
                      </div>
                      
                      <div className="flex-1 pb-2">
                        <p className={`text-sm mb-0.5 ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                          {step.step}
                        </p>
                        <p className="text-xs text-gray-500">{step.date}</p>
                        {step.assignedTo && (
                          <p className="text-xs text-gray-600 mt-1">
                            Assigned to: {step.assignedTo}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  Update Status
                </button>
                <button className="flex-1 border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                  View Full Details
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center sticky top-8">
              <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Select an application to view details and timeline</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
