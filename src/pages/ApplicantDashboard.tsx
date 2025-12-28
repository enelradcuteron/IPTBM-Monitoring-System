import { useState } from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Search, 
  Download,
  Eye,
  User,
  Mail,
  Phone,
  Calendar,
  Hash,
  Bell,
  AlertCircle
} from 'lucide-react';
import { StatusTimeline } from '../components/StatusTimeline';

interface Application {
  id: string;
  trackingCode: string;
  type: 'Patent' | 'Copyright' | 'Trademark' | 'Utility Model';
  title: string;
  status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected';
  submissionDate: string;
  queuePosition?: number;
  documents: string[];
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
}

interface ApplicantDashboardProps {
  applicantName: string;
  applicantEmail: string;
  onLogout: () => void;
  onApplyNew: () => void;
}

// Mock data for demonstration
const mockApplications: Application[] = [
  {
    id: '1',
    trackingCode: 'IPTM-2025-000123',
    type: 'Patent',
    title: 'Smart IoT Water Management System',
    status: 'Under Review',
    submissionDate: '2025-01-05',
    queuePosition: 3,
    documents: ['application_form.pdf', 'technical_specs.docx', 'diagrams.pdf'],
    applicantName: 'John Applicant',
    applicantEmail: 'john@example.com',
    applicantPhone: '+1234567890'
  },
  {
    id: '2',
    trackingCode: 'IPTM-2025-000098',
    type: 'Copyright',
    title: 'Educational Software Platform',
    status: 'Approved',
    submissionDate: '2024-12-20',
    documents: ['software_documentation.pdf', 'source_code.zip'],
    applicantName: 'John Applicant',
    applicantEmail: 'john@example.com',
    applicantPhone: '+1234567890'
  },
  {
    id: '3',
    trackingCode: 'IPTM-2025-000156',
    type: 'Trademark',
    title: 'TechBrand Logo and Identity',
    status: 'Pending',
    submissionDate: '2025-01-10',
    queuePosition: 15,
    documents: ['logo_files.zip', 'brand_guidelines.pdf'],
    applicantName: 'John Applicant',
    applicantEmail: 'john@example.com',
    applicantPhone: '+1234567890'
  }
];

export function ApplicantDashboard({ applicantName, applicantEmail, onLogout, onApplyNew }: ApplicantDashboardProps) {
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [trackingCodeInput, setTrackingCodeInput] = useState('');
  const [trackedApplication, setTrackedApplication] = useState<Application | null>(null);
  const [trackingError, setTrackingError] = useState('');

  // Filter applications to only show those belonging to the logged-in applicant
  const applicantApplications = mockApplications.filter(app => 
    app.applicantEmail === applicantEmail
  );

  const filteredApplications = applicantApplications.filter(app => {
    const matchesSearch = app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.trackingCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || app.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleTrackApplication = () => {
    setTrackingError('');
    setTrackedApplication(null);
    
    if (!trackingCodeInput.trim()) {
      setTrackingError('Please enter a tracking code');
      return;
    }

    // First, check if the tracking code matches an existing application
    const found = applicantApplications.find(
      app => app.trackingCode.toLowerCase() === trackingCodeInput.trim().toLowerCase()
    );

    if (found) {
      setTrackedApplication(found);
    } else {
      // For prototyping: Generate a mock application for any tracking code
      const statuses: Array<'Pending' | 'Under Review' | 'Approved' | 'Rejected'> = ['Pending', 'Under Review', 'Approved', 'Rejected'];
      const types: Array<'Patent' | 'Copyright' | 'Trademark' | 'Utility Model'> = ['Patent', 'Copyright', 'Trademark', 'Utility Model'];
      const titles = [
        'AI-Powered Research Tool',
        'Sustainable Energy Solution',
        'Mobile Health Monitoring App',
        'Advanced Manufacturing Process',
        'Educational Platform System',
        'Smart Agriculture Device',
        'Cybersecurity Framework',
        'Data Analytics Software'
      ];
      
      // Use tracking code to generate consistent random values
      const codeHash = trackingCodeInput.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const randomStatus = statuses[codeHash % statuses.length];
      const randomType = types[codeHash % types.length];
      const randomTitle = titles[codeHash % titles.length];
      const randomQueue = randomStatus === 'Pending' || randomStatus === 'Under Review' ? (codeHash % 20) + 1 : undefined;
      
      const mockApp: Application = {
        id: 'mock-' + trackingCodeInput,
        trackingCode: trackingCodeInput.trim(),
        type: randomType,
        title: randomTitle,
        status: randomStatus,
        submissionDate: '2025-01-' + String((codeHash % 28) + 1).padStart(2, '0'),
        queuePosition: randomQueue,
        documents: ['application_form.pdf', 'supporting_docs.pdf'],
        applicantName: applicantName,
        applicantEmail: applicantEmail,
        applicantPhone: '+1234567890'
      };
      
      setTrackedApplication(mockApp);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Under Review':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Rejected':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
        return <CheckCircle className="w-5 h-5" />;
      case 'Under Review':
        return <Clock className="w-5 h-5" />;
      case 'Pending':
        return <Clock className="w-5 h-5" />;
      case 'Rejected':
        return <XCircle className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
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

  const getTimelineStages = (status: string, submissionDate: string) => {
    const stages = [
      {
        stage: 'Application Submitted',
        status: 'completed' as const,
        date: submissionDate,
        description: 'Your application has been received'
      },
      {
        stage: 'Initial Review',
        status: status === 'Pending' ? 'current' as const : 
                status === 'Rejected' ? 'pending' as const : 'completed' as const,
        description: 'Application is being reviewed for completeness'
      },
      {
        stage: 'Technical Evaluation',
        status: status === 'Under Review' ? 'current' as const : 
                status === 'Approved' ? 'completed' as const :
                status === 'Rejected' ? 'rejected' as const : 'pending' as const,
        description: 'Technical team is evaluating the submission'
      },
      {
        stage: 'Final Decision',
        status: status === 'Approved' ? 'completed' as const :
                status === 'Rejected' ? 'rejected' as const : 'pending' as const,
        description: status === 'Approved' ? 'Application approved' :
                    status === 'Rejected' ? 'Application rejected' :
                    'Awaiting final decision'
      }
    ];
    return stages;
  };

  return (
    <div className="p-6 relative">
      <div className={selectedApplication ? 'blur-sm pointer-events-none' : ''}>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-gray-900 mb-1">Welcome, {applicantName}</h1>
              <p className="text-gray-600">Track your applications and monitor their progress</p>
            </div>
            <button
              onClick={onLogout}
              className="px-4 py-2 text-sm text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900">Recent Notifications</h2>
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
              <Bell className="w-4 h-4" />
              <span className="text-sm">2 unread</span>
            </div>
          </div>
          
          <div className="space-y-3">
            {/* Notification 1 - Under Review */}
            <div className="border-2 border-blue-200 bg-blue-50 rounded-lg p-4">
              <div className="flex gap-3">
                <div className="bg-yellow-50 p-2 rounded-lg h-fit">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="text-gray-900">Application Under Review</h4>
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-1" />
                  </div>
                  <p className="text-sm text-gray-700 mb-2">
                    Your application "Smart IoT Water Management System" is now under review by our technical team.
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">2024-12-09 10:30 AM</p>
                    <button className="text-xs text-blue-600 hover:text-blue-700">Mark as read</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Notification 2 - Approved */}
            <div className="border-2 border-blue-200 bg-blue-50 rounded-lg p-4">
              <div className="flex gap-3">
                <div className="bg-green-50 p-2 rounded-lg h-fit">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="text-gray-900">Application Approved</h4>
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-1" />
                  </div>
                  <p className="text-sm text-gray-700 mb-2">
                    Congratulations! Your application "Educational Software Platform" has been approved.
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">2024-12-06 02:15 PM</p>
                    <button className="text-xs text-blue-600 hover:text-blue-700">Mark as read</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Notification 3 - Received */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex gap-3">
                <div className="bg-green-50 p-2 rounded-lg h-fit">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">Application Received</h4>
                  <p className="text-sm text-gray-700 mb-2">
                    We have received your application "TechBrand Logo and Identity". You will be notified once the review process begins.
                  </p>
                  <p className="text-xs text-gray-500">2024-12-08 03:20 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Track Application Status */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-gray-900 mb-4">Track Application Status</h2>
          <p className="text-sm text-gray-600 mb-4">
            Enter your tracking code to view the current status and queue position of your application
          </p>
          
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={trackingCodeInput}
                onChange={(e) => {
                  setTrackingCodeInput(e.target.value);
                  setTrackingError('');
                  setTrackedApplication(null);
                }}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleTrackApplication();
                  }
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter tracking code (e.g., IPTM-2025-000123)"
              />
            </div>
            <button
              onClick={handleTrackApplication}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Search className="w-5 h-5" />
              Track
            </button>
          </div>

          {trackingError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <p className="text-red-700">{trackingError}</p>
            </div>
          )}

          {trackedApplication && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-3 py-1 rounded-lg text-sm border ${getTypeColor(trackedApplication.type)}`}>
                      {trackedApplication.type}
                    </span>
                    <span className={`px-3 py-1 rounded-lg text-sm border flex items-center gap-1 ${getStatusColor(trackedApplication.status)}`}>
                      {getStatusIcon(trackedApplication.status)}
                      {trackedApplication.status}
                    </span>
                  </div>
                  <h3 className="text-gray-900 mb-2">{trackedApplication.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <Hash className="w-4 h-4" />
                    {trackedApplication.trackingCode}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    Submitted: {trackedApplication.submissionDate}
                  </div>
                </div>
              </div>

              {trackedApplication.queuePosition && (
                <div className="bg-white border-2 border-blue-400 rounded-lg p-6 mb-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Current Queue Position</p>
                    <p className="text-5xl text-blue-600 mb-2">#{trackedApplication.queuePosition}</p>
                    <p className="text-sm text-gray-700">
                      You are <strong>#{trackedApplication.queuePosition}</strong> in the application processing queue
                    </p>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-lg p-4">
                <h4 className="text-gray-900 mb-3">Application Progress</h4>
                <StatusTimeline stages={getTimelineStages(trackedApplication.status, trackedApplication.submissionDate)} />
              </div>

              <button
                onClick={() => setSelectedApplication(trackedApplication)}
                className="w-full mt-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <Eye className="w-5 h-5" />
                View Full Application Details
              </button>
            </div>
          )}
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Search by title or tracking code..."
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="all">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Applications List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredApplications.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-lg text-xs border ${getTypeColor(app.type)}`}>
                        {app.type}
                      </span>
                      <span className={`px-3 py-1 rounded-lg text-xs border flex items-center gap-1 ${getStatusColor(app.status)}`}>
                        {getStatusIcon(app.status)}
                        {app.status}
                      </span>
                    </div>
                    <h3 className="text-gray-900 mb-1">{app.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Hash className="w-4 h-4" />
                      {app.trackingCode}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    Submitted: {app.submissionDate}
                  </div>
                  {app.queuePosition && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
                      <p className="text-sm text-blue-800">
                        <strong>Queue Position:</strong> #{app.queuePosition} in the processing queue
                      </p>
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-2">Documents ({app.documents.length}):</p>
                  <div className="space-y-1">
                    {app.documents.map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <FileText className="w-4 h-4" />
                        {doc}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedApplication(app)}
                  className="w-full py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  View Details & Status Timeline
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredApplications.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No applications found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-gray-900">Application Details</h2>
                <button
                  onClick={() => setSelectedApplication(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-gray-900 mb-4">{selectedApplication.title}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Tracking Code</p>
                    <p className="text-gray-900">{selectedApplication.trackingCode}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Type</p>
                    <span className={`inline-block px-3 py-1 rounded-lg text-sm border ${getTypeColor(selectedApplication.type)}`}>
                      {selectedApplication.type}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Status</p>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-sm border ${getStatusColor(selectedApplication.status)}`}>
                      {getStatusIcon(selectedApplication.status)}
                      {selectedApplication.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Submission Date</p>
                    <p className="text-gray-900">{selectedApplication.submissionDate}</p>
                  </div>
                </div>
              </div>

              {selectedApplication.queuePosition && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-800">
                    <strong>Current Queue Position:</strong> You are #{selectedApplication.queuePosition} in the application processing queue
                  </p>
                </div>
              )}

              <div>
                <h3 className="text-gray-900 mb-3">Applicant Information</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-700">
                    <User className="w-4 h-4" />
                    {selectedApplication.applicantName}
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Mail className="w-4 h-4" />
                    {selectedApplication.applicantEmail}
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Phone className="w-4 h-4" />
                    {selectedApplication.applicantPhone}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-gray-900 mb-3">Submitted Documents</h3>
                <div className="space-y-2">
                  {selectedApplication.documents.map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-gray-600" />
                        <span className="text-gray-900">{doc}</span>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-gray-900 mb-4">Application Status Timeline</h3>
                <StatusTimeline stages={getTimelineStages(selectedApplication.status, selectedApplication.submissionDate)} />
              </div>
            </div>

            <div className="p-6 border-t border-gray-200">
              <button
                onClick={() => setSelectedApplication(null)}
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}