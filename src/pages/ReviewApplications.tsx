import { useState } from 'react';
import { Search, Eye, FileText, Download } from 'lucide-react';
import { Modal } from '../components/Modal';
import { StatusTimeline } from '../components/StatusTimeline';
import { DocumentPreview } from '../components/DocumentPreview';
import { EmailNotification } from '../components/EmailNotification';
import { generateTrackingCode } from '../utils/trackingCode';

interface Application {
  id: number;
  applicant: string;
  applicantEmail: string;
  title: string;
  dateSubmitted: string;
  status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected';
  category: string;
  description: string;
  benefit: string;
  trackingCode: string;
}

const mockApplications: Application[] = [
  {
    id: 1,
    applicant: 'John Doe',
    applicantEmail: 'john.doe@example.com',
    title: 'AI-Powered Image Recognition System',
    dateSubmitted: '2024-12-08',
    status: 'Pending',
    category: 'Software & Applications',
    description: 'An advanced AI system that uses deep learning to recognize and classify images with 99% accuracy.',
    benefit: 'Significantly reduces manual image classification time and improves accuracy in medical diagnosis.',
    trackingCode: generateTrackingCode(),
  },
  {
    id: 2,
    applicant: 'Jane Smith',
    applicantEmail: 'jane.smith@example.com',
    title: 'Blockchain-Based Data Storage Solution',
    dateSubmitted: '2024-12-07',
    status: 'Under Review',
    category: 'Software & Applications',
    description: 'A decentralized storage system leveraging blockchain technology for secure data management.',
    benefit: 'Provides tamper-proof data storage with enhanced security and transparency.',
    trackingCode: generateTrackingCode(),
  },
  {
    id: 3,
    applicant: 'Mike Johnson',
    applicantEmail: 'mike.johnson@example.com',
    title: 'IoT Security Protocol Enhancement',
    dateSubmitted: '2024-12-06',
    status: 'Approved',
    category: 'Hardware & Electronics',
    description: 'A novel security protocol for IoT devices to prevent unauthorized access.',
    benefit: 'Reduces IoT device vulnerabilities by 85% while maintaining low power consumption.',
    trackingCode: generateTrackingCode(),
  },
  {
    id: 4,
    applicant: 'Sarah Williams',
    applicantEmail: 'sarah.williams@example.com',
    title: 'Biodegradable Packaging Material',
    dateSubmitted: '2024-12-05',
    status: 'Rejected',
    category: 'Chemical Process',
    description: 'An eco-friendly packaging material made from organic waste products.',
    benefit: 'Reduces plastic waste and environmental impact while maintaining product protection.',
    trackingCode: generateTrackingCode(),
  },
];

export function ReviewApplications() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [isCredentialsModalOpen, setIsCredentialsModalOpen] = useState(false);
  const [generatedCredentials, setGeneratedCredentials] = useState<{ username: string; password: string } | null>(null);

  const filteredApplications = mockApplications.filter(app =>
    app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.applicant.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewDetails = (app: Application) => {
    setSelectedApp(app);
    setIsDetailModalOpen(true);
    setComment('');
  };

  const generateUsername = (fullName: string): string => {
    const nameParts = fullName.toLowerCase().split(' ');
    if (nameParts.length >= 2) {
      return `${nameParts[0]}.${nameParts[nameParts.length - 1]}`;
    }
    return nameParts[0];
  };

  const generatePassword = (fullName: string): string => {
    const nameParts = fullName.trim().split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts[nameParts.length - 1] || '';
    
    // Get first 2 letters of first name
    const firstPart = firstName.substring(0, 2).toUpperCase();
    
    // Generate random system code (6 digits)
    const systemCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Get last 2 letters of last name
    const lastPart = lastName.substring(Math.max(0, lastName.length - 2)).toUpperCase();
    
    return `${firstPart}${systemCode}${lastPart}`;
  };

  const handleAction = (action: 'approve' | 'reject' | 'revision') => {
    if (action === 'approve' && selectedApp) {
      // Generate account credentials
      const username = generateUsername(selectedApp.applicant);
      const password = generatePassword(selectedApp.applicant);
      
      setGeneratedCredentials({ username, password });
      setIsDetailModalOpen(false);
      setIsCredentialsModalOpen(true);
    } else {
      console.log(`Action: ${action}, Comment: ${comment}`);
      setIsDetailModalOpen(false);
      setSelectedApp(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-700';
      case 'Rejected':
        return 'bg-red-100 text-red-700';
      case 'Under Review':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <div className="p-8 relative">
      <div className={isDetailModalOpen || isCredentialsModalOpen ? 'blur-sm pointer-events-none' : ''}>
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Review Application Forms</h1>
          <p className="text-gray-500">Review and process intellectual property applications</p>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search by title or applicant name..."
            />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Applicant Name</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Title</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Date Submitted</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Status</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredApplications.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-gray-900">{app.applicant}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-900">{app.title}</p>
                      <p className="text-sm text-gray-500">{app.category}</p>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {app.dateSubmitted}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleViewDetails(app)}
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Application Details Modal */}
      {isDetailModalOpen && selectedApp && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-gray-900">Application Details</h2>
                <button
                  onClick={() => setIsDetailModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Applicant</p>
                <p className="text-gray-900">{selectedApp.applicant}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Title</p>
                <p className="text-gray-900">{selectedApp.title}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Category</p>
                <p className="text-gray-900">{selectedApp.category}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Description</p>
                <p className="text-gray-700">{selectedApp.description}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Problem Solved / Technical Benefit</p>
                <p className="text-gray-700">{selectedApp.benefit}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Uploaded Files</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <span className="text-sm text-gray-700 flex-1">application-document.pdf</span>
                    <button className="text-blue-600 hover:text-blue-700">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Comment / Feedback</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-24"
                  placeholder="Add your comments or feedback..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleAction('approve')}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleAction('revision')}
                  className="flex-1 bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Return for Revision
                </button>
                <button
                  onClick={() => handleAction('reject')}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Credentials Modal */}
      {isCredentialsModalOpen && generatedCredentials && selectedApp && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-gray-900">Application Approved - Account Created</h2>
                <button
                  onClick={() => {
                    setIsCredentialsModalOpen(false);
                    setSelectedApp(null);
                    setGeneratedCredentials(null);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Success Message */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800">
                  <strong>Application Approved!</strong> An applicant account has been automatically generated.
                </p>
              </div>

              {/* Applicant Information */}
              <div>
                <p className="text-sm text-gray-500 mb-1">Applicant Name</p>
                <p className="text-gray-900">{selectedApp.applicant}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Applicant Email</p>
                <p className="text-gray-900">{selectedApp.applicantEmail}</p>
              </div>

              {/* Generated Credentials */}
              <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-5">
                <h3 className="text-gray-900 mb-4">Generated Login Credentials</h3>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 border border-blue-200">
                    <p className="text-sm text-gray-600 mb-2">Username</p>
                    <p className="text-lg text-gray-900 font-mono">{generatedCredentials.username}</p>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-blue-200">
                    <p className="text-sm text-gray-600 mb-2">Password</p>
                    <p className="text-lg text-gray-900 font-mono">{generatedCredentials.password}</p>
                  </div>
                </div>

                <div className="mt-4 bg-white rounded-lg p-3 border border-blue-200">
                  <p className="text-xs text-gray-700">
                    <strong>Password Format:</strong> {generatedCredentials.password.substring(0, 2)} (first 2 letters of first name) + 
                    {generatedCredentials.password.substring(2, 8)} (system code) + 
                    {generatedCredentials.password.substring(8)} (last 2 letters of last name)
                  </p>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-900">
                  <strong>Next Steps:</strong> Please provide these credentials to the applicant manually. 
                  The applicant can use these credentials to log in to the Applicant Portal and track their application.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    // Copy credentials to clipboard
                    const credentialsText = `Username: ${generatedCredentials.username}\nPassword: ${generatedCredentials.password}`;
                    navigator.clipboard.writeText(credentialsText);
                    alert('Credentials copied to clipboard!');
                  }}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Copy Credentials
                </button>
                <button
                  onClick={() => {
                    setIsCredentialsModalOpen(false);
                    setSelectedApp(null);
                    setGeneratedCredentials(null);
                  }}
                  className="flex-1 bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}