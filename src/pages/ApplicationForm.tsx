import { useState } from 'react';
import { Upload, CheckCircle, ArrowLeft, Download, X } from 'lucide-react';
import { Modal } from '../components/Modal';
import { FileUploadWithProgress } from '../components/FileUploadWithProgress';
import { StatusTimeline } from '../components/StatusTimeline';
import { EmailNotification } from '../components/EmailNotification';
import { generateTrackingCode } from '../utils/trackingCode';

interface ApplicationFormProps {
  applicationType: 'patent' | 'copyright' | 'trademark' | 'utility-model';
  onBack: () => void;
}

export function ApplicationForm({ applicationType, onBack }: ApplicationFormProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [queuePosition, setQueuePosition] = useState(0);
  const [formData, setFormData] = useState({
    title: '',
    applicantName: '',
    applicantEmail: '',
    category: '',
    description: '',
    additionalInfo: '',
  });

  const getFormTitle = () => {
    switch (applicationType) {
      case 'patent':
        return 'Patent Application';
      case 'copyright':
        return 'Copyright Application';
      case 'trademark':
        return 'Trademark Application';
      case 'utility-model':
        return 'Utility Model Application';
    }
  };

  const getServiceDescription = () => {
    switch (applicationType) {
      case 'patent':
        return 'A patent protects inventions and provides exclusive rights to make, use, and sell the invention for a specified period. Patents are granted for new, useful, and non-obvious inventions including processes, machines, manufactures, and compositions of matter.';
      case 'copyright':
        return 'Copyright protects original works of authorship including literary, dramatic, musical, artistic, and certain other intellectual works. Copyright protection exists from the moment the work is created and fixed in a tangible form.';
      case 'trademark':
        return 'A trademark protects words, phrases, symbols, or designs that identify and distinguish the source of goods or services. Trademarks help consumers identify the origin of products and maintain brand reputation.';
      case 'utility-model':
        return 'A utility model protects technical inventions with a shorter protection period than patents. It is ideal for incremental improvements and functional innovations that may not meet the inventive step required for patent protection.';
    }
  };

  const getDocumentRequirements = () => {
    switch (applicationType) {
      case 'patent':
        return [
          'Detailed description of the invention',
          'Technical drawings or diagrams (if applicable)',
          'Claims defining the scope of protection',
          'Abstract summarizing the invention',
          'Prior art search results (recommended)',
          'Inventor identification documents',
        ];
      case 'copyright':
        return [
          'Complete copy of the work to be registered',
          'Author/creator identification',
          'Date of creation/publication',
          'Description of the work',
          'Transfer of rights documentation (if applicable)',
          'Previous registration details (if any)',
        ];
      case 'trademark':
        return [
          'Clear representation of the trademark',
          'List of goods/services covered',
          'Proof of use in commerce (if applicable)',
          'Applicant identification documents',
          'Priority claim documents (if claiming priority)',
          'Power of attorney (if using representative)',
        ];
      case 'utility-model':
        return [
          'Technical description of the innovation',
          'Drawings showing the utility model',
          'Claims defining protection scope',
          'Explanation of practical application',
          'Inventor identification documents',
          'Declaration of novelty',
        ];
    }
  };

  const getHardCopyRequirements = () => {
    switch (applicationType) {
      case 'copyright':
        return [
          { text: 'Accomplished IPOPHL BCRR Form', downloadable: true, filename: 'IPOPHL_BCRR_Form.pdf' },
          { text: 'Supplemental BCRR Form (if there is more than one author)', downloadable: true, filename: 'Supplemental_BCRR_Form.pdf' },
          { text: 'Notarized Deed of Assignment', downloadable: true, filename: 'Deed_of_Assignment_Template.pdf' },
          { text: 'Copy of the work or output to be protected', downloadable: false },
          { text: 'Photocopies of valid identification cards of all authors', downloadable: false },
        ];
      case 'trademark':
        return [
          { text: 'Accomplished Trademark Application Form', downloadable: true, filename: 'Trademark_Application_Form.pdf' },
          { text: 'Notarized Deed of Assignment', downloadable: true, filename: 'Deed_of_Assignment_Template.pdf' },
          { text: 'Clear sample or representation of the trademark', downloadable: false },
          { text: 'Photocopies of valid identification cards of the applicant or author', downloadable: false },
        ];
      case 'utility-model':
        return [
          { text: 'Notarized Deed of Assignment', downloadable: true, filename: 'Deed_of_Assignment_Template.pdf' },
          { text: 'Invention Disclosure', downloadable: true, filename: 'Invention_Disclosure_Form.pdf' },
          { text: 'Prior Art Search Report', downloadable: true, filename: 'Prior_Art_Search_Template.pdf' },
          { text: 'Photocopies of valid identification cards of the inventors', downloadable: false },
        ];
      case 'patent':
        return [
          { text: 'Notarized Deed of Assignment', downloadable: true, filename: 'Deed_of_Assignment_Template.pdf' },
          { text: 'Invention Disclosure', downloadable: true, filename: 'Invention_Disclosure_Form.pdf' },
          { text: 'Prior Art Search Report', downloadable: true, filename: 'Prior_Art_Search_Template.pdf' },
          { text: 'Photocopies of valid identification cards of the inventors', downloadable: false },
        ];
    }
  };

  const getApplicationIcon = () => {
    switch (applicationType) {
      case 'copyright':
        return '📘';
      case 'trademark':
        return '™';
      case 'utility-model':
        return '⚙';
      case 'patent':
        return '🧪';
    }
  };

  const getFormFields = () => {
    switch (applicationType) {
      case 'patent':
        return {
          titleLabel: 'Invention Title',
          categoryOptions: ['Mechanical', 'Electrical', 'Chemical', 'Biotechnology', 'Software', 'Other'],
          additionalLabel: 'Technical Benefits / Problem Solved',
        };
      case 'copyright':
        return {
          titleLabel: 'Work Title',
          categoryOptions: ['Literary Work', 'Artistic Work', 'Musical Work', 'Software', 'Educational Material', 'Other'],
          additionalLabel: 'Type of Original Work',
        };
      case 'trademark':
        return {
          titleLabel: 'Trademark Name/Logo',
          categoryOptions: ['Brand Name', 'Logo', 'Slogan', 'Symbol', 'Other'],
          additionalLabel: 'Intended Use / Industry',
        };
      case 'utility-model':
        return {
          titleLabel: 'Innovation Title',
          categoryOptions: ['Device', 'Tool', 'Apparatus', 'System', 'Other'],
          additionalLabel: 'Functional Improvement Description',
        };
    }
  };

  const fields = getFormFields();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTrackingCode = generateTrackingCode();
    setTrackingCode(newTrackingCode);
    // Simulate random queue position between 1-50
    setQueuePosition(Math.floor(Math.random() * 50) + 1);
    setIsModalOpen(true);
    setShowNotification(true);
    
    // Reset form
    setFormData({
      title: '',
      applicantName: '',
      applicantEmail: '',
      category: '',
      description: '',
      additionalInfo: '',
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen py-12 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className={isModalOpen ? 'blur-sm pointer-events-none' : ''}>
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <div className="mb-8">
            <h1 className="text-gray-900 mb-4">{getFormTitle()}</h1>
            
            {/* Service Description */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="text-gray-900 mb-2">About This Service</h3>
              <p className="text-gray-700">{getServiceDescription()}</p>
            </div>

            {/* Document Requirements */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h3 className="text-gray-900 mb-3">Required Documents</h3>
              <ul className="space-y-2">
                {getDocumentRequirements().map((req, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hard Copy Requirements */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h3 className="text-gray-900 mb-3">Hard Copy Requirements</h3>
              <p className="text-sm text-gray-600 mb-4">
                Download the templates below, print and fill them out, then submit to the IPTBM Office
              </p>
              <ul className="space-y-3">
                {getHardCopyRequirements().map((req, index) => (
                  <li key={index} className="flex items-start justify-between gap-3 text-gray-700">
                    <div className="flex items-start gap-2 flex-1">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{req.text}</span>
                    </div>
                    {req.downloadable && (
                      <button
                        onClick={() => {
                          // Simulate download
                          alert(`Downloading ${req.filename}...`);
                        }}
                        className="flex items-center gap-1 px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3 h-3" />
                        Download
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Applicant Name *</label>
                <input
                  type="text"
                  value={formData.applicantName}
                  onChange={(e) => handleChange('applicantName', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  value={formData.applicantEmail}
                  onChange={(e) => handleChange('applicantEmail', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">{fields.titleLabel} *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={`Enter the ${fields.titleLabel.toLowerCase()}`}
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Category *</label>
              <select
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select a category</option>
                {fields.categoryOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Detailed Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-32"
                placeholder="Provide a comprehensive description"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">{fields.additionalLabel} *</label>
              <textarea
                value={formData.additionalInfo}
                onChange={(e) => handleChange('additionalInfo', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-32"
                placeholder={`Describe the ${fields.additionalLabel.toLowerCase()}`}
                required
              />
            </div>

            <div>
              <FileUploadWithProgress />
              <p className="text-xs text-gray-500 mt-2">
                Required: Application form, identification, supporting documentation
              </p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <strong>Important:</strong> By submitting this application, you confirm that all information provided is accurate and that you have the legal right to apply for this intellectual property protection.
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Submit Application
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Modal positioned absolutely over blurred content */}
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full my-8 max-h-[calc(100vh-4rem)]">
              <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white rounded-t-xl z-10">
                <h2 className="text-gray-900">Application Submitted Successfully</h2>
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    onBack();
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto max-h-[calc(100vh-12rem)]">
                <div className="py-4">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  
                  {/* Success Message */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                    <p className="text-center text-gray-900 mb-2">
                      <strong>Your online application has been successfully submitted.</strong>
                    </p>
                    <p className="text-sm text-gray-700 text-center">
                      To continue the processing of your application, please submit the following requirements in hard copy to the IPTBM Office.
                    </p>
                  </div>

                  {/* Hard Copy Requirements Notice */}
                  <div className="bg-white border-2 border-blue-400 rounded-lg p-5 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{getApplicationIcon()}</span>
                      <h4 className="text-gray-900">
                        {applicationType === 'copyright' && 'Copyright Application'}
                        {applicationType === 'trademark' && 'Trademark Application'}
                        {applicationType === 'utility-model' && 'Utility Model Application'}
                        {applicationType === 'patent' && 'Patent Application'}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">
                      <strong>Please submit the following requirements in hard copy to the IPTBM Office:</strong>
                    </p>
                    <ul className="space-y-2">
                      {getHardCopyRequirements().map((req, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="text-blue-600 mt-0.5">✓</span>
                          <span>{req.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Tracking Code Display */}
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-gray-600 mb-2 text-center">Your Tracking Code</p>
                    <p className="text-2xl text-blue-600 text-center mb-2 tracking-wider">{trackingCode}</p>
                    <p className="text-xs text-gray-500 text-center">
                      Please save this code to track your application status
                    </p>
                  </div>

                  {/* Queue Position Banner */}
                  {queuePosition > 0 && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                      <p className="text-center text-green-800">
                        <strong className="text-lg">Queue Position: #{queuePosition}</strong>
                      </p>
                      <p className="text-sm text-green-700 text-center mt-1">
                        You are #{queuePosition} in the application processing queue. This is for informational purposes and helps you understand the current workload.
                      </p>
                    </div>
                  )}
                  
                  {/* Status Timeline */}
                  <div className="my-6">
                    <StatusTimeline
                      stages={[
                        {
                          stage: 'Submitted',
                          status: 'completed',
                          date: new Date().toLocaleDateString(),
                          description: 'Application received and queued for review',
                        },
                        {
                          stage: 'Under Review',
                          status: 'pending',
                          description: 'Application will be reviewed by our team',
                        },
                        {
                          stage: 'Awaiting Requirements',
                          status: 'pending',
                          description: 'Additional documents may be requested',
                        },
                        {
                          stage: 'Decision',
                          status: 'pending',
                          description: 'Application will be approved or require revision',
                        },
                      ]}
                    />
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                    <h4 className="text-gray-900 mb-2">What happens next?</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>You will receive a confirmation email with your tracking code</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>Submit the required hard copy documents to the IPTBM Office</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>Our team will review your application within 2-4 weeks</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>You'll receive email notifications for any status updates</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>Use your tracking code to check the application status anytime</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        // Simulate PDF download
                        alert('PDF Summary downloaded! (In production, this would download a PDF with all application details)');
                      }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF Summary
                    </button>
                    <button
                      onClick={() => {
                        setIsModalOpen(false);
                        onBack();
                      }}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Email Notification */}
        <EmailNotification
          type="submitted"
          applicationType={getFormTitle()}
          trackingCode={trackingCode}
          show={showNotification}
          onClose={() => setShowNotification(false)}
        />
      </div>
    </div>
  );
}