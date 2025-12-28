import { ArrowLeft, Calendar, User, FileText, Award } from 'lucide-react';

interface IPDetailsProps {
  ipId: number | null;
  onBack: () => void;
}

// Mock data for IP details
const mockIPData: Record<number, any> = {
  1: {
    title: 'AI-Powered Image Recognition System',
    type: 'Patent',
    description: 'An advanced AI system that uses deep learning to recognize and classify images with 99% accuracy for medical diagnosis applications. The system employs convolutional neural networks (CNN) and transfer learning techniques to achieve superior performance in identifying medical conditions from X-rays, CT scans, and MRI images.',
    dateApproved: '2024-12-05',
    inventor: 'Dr. John Doe',
    inventorAffiliation: 'Department of Computer Science',
    category: 'Software & Artificial Intelligence',
    technicalDetails: 'The system utilizes a multi-layer deep learning architecture with over 50 million parameters, trained on a dataset of 1.5 million medical images. It includes preprocessing modules for image enhancement, feature extraction layers, and a classification system with real-time inference capabilities.',
    applications: 'Medical diagnosis, radiology assistance, automated screening systems, telemedicine platforms',
    benefits: 'Reduces diagnostic time by 70%, improves accuracy in early disease detection, assists medical professionals in making informed decisions',
  },
  2: {
    title: 'University Logo and Brand Identity',
    type: 'Trademark',
    description: 'Official trademark registration for the university logo, symbols, and brand identity elements including color schemes, typography, and visual design standards.',
    dateApproved: '2024-11-28',
    inventor: 'University Branding Team',
    inventorAffiliation: 'Marketing and Communications Department',
    category: 'Brand Identity',
    technicalDetails: 'Comprehensive brand guidelines including logo variations, color palette (primary: Pantone 286C, secondary: Pantone 7488C), typography (primary: Helvetica Neue, secondary: Georgia), and usage specifications.',
    applications: 'Official university communications, merchandise, digital media, print materials',
    benefits: 'Establishes consistent brand identity, protects university intellectual property, prevents unauthorized use',
  },
  3: {
    title: 'Research Paper: Blockchain in Education',
    type: 'Copyright',
    description: 'Comprehensive research paper on implementing blockchain technology in educational record management systems. The paper explores decentralized credential verification, secure transcript management, and lifetime learning records.',
    dateApproved: '2024-11-20',
    inventor: 'Dr. Jane Smith',
    inventorAffiliation: 'Department of Information Technology',
    category: 'Academic Publication',
    technicalDetails: '50-page peer-reviewed research paper with extensive references, case studies from 10 universities, and a proposed implementation framework for blockchain-based educational records.',
    applications: 'Academic credential verification, digital certificates, student records management, cross-institutional data sharing',
    benefits: 'Prevents credential fraud, enables instant verification, provides students with lifetime access to their records',
  },
  4: {
    title: 'IoT Security Protocol Enhancement',
    type: 'Patent',
    description: 'A novel security protocol for IoT devices to prevent unauthorized access while maintaining low power consumption. Implements lightweight cryptography and adaptive authentication mechanisms.',
    dateApproved: '2024-11-15',
    inventor: 'Prof. Mike Johnson',
    inventorAffiliation: 'Department of Electrical Engineering',
    category: 'IoT & Security',
    technicalDetails: 'The protocol uses elliptic curve cryptography (ECC) with 256-bit keys, implements a three-tier authentication system, and includes anomaly detection algorithms for identifying security threats.',
    applications: 'Smart home devices, industrial IoT, wearable technology, connected sensors',
    benefits: 'Reduces IoT vulnerabilities by 85%, maintains battery life, scalable to billions of devices',
  },
  5: {
    title: 'Eco-Friendly Water Filtration Device',
    type: 'Utility Model',
    description: 'A compact, sustainable water filtration system designed for rural communities with limited access to clean water. Uses natural materials and requires no electricity.',
    dateApproved: '2024-11-10',
    inventor: 'Engineering Department',
    inventorAffiliation: 'Department of Environmental Engineering',
    category: 'Environmental Technology',
    technicalDetails: 'Multi-stage filtration using activated carbon from coconut shells, ceramic filters, and UV-resistant materials. Processes 20 liters per hour with 99.9% bacteria removal rate.',
    applications: 'Rural water supply, disaster relief, camping and outdoor activities, developing regions',
    benefits: 'Low cost (under $50), no electricity required, easy maintenance, sustainable materials',
  },
  6: {
    title: 'Educational Software Platform',
    type: 'Copyright',
    description: 'Interactive learning management system with AI-powered personalized education paths for students. Includes adaptive assessments, progress tracking, and collaborative learning tools.',
    dateApproved: '2024-10-30',
    inventor: 'IT Development Team',
    inventorAffiliation: 'Information Technology Department',
    category: 'Educational Software',
    technicalDetails: 'Cloud-based platform built with React and Node.js, includes machine learning algorithms for personalization, supports 10,000+ concurrent users, integrates with major LMS systems.',
    applications: 'K-12 education, higher education, corporate training, professional development',
    benefits: 'Improves learning outcomes by 40%, reduces teacher workload, provides data-driven insights',
  },
};

export function IPDetails({ ipId, onBack }: IPDetailsProps) {
  if (!ipId || !mockIPData[ipId]) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-500">IP not found</p>
          <button onClick={onBack} className="mt-4 text-blue-600 hover:text-blue-700">
            Go back
          </button>
        </div>
      </div>
    );
  }

  const ip = mockIPData[ipId];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Patent':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Copyright':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Trademark':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Utility Model':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Approved IPs
        </button>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className={`inline-block px-4 py-2 rounded-full text-sm border ${getTypeColor(ip.type)}`}>
                  {ip.type}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Approved: {ip.dateApproved}</span>
              </div>
            </div>

            <h1 className="text-gray-900 mb-6">{ip.title}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Inventor/Author</p>
                  <p className="text-gray-900">{ip.inventor}</p>
                  <p className="text-sm text-gray-600">{ip.inventorAffiliation}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="text-gray-900">{ip.category}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-gray-900 mb-3">Description</h2>
                <p className="text-gray-700 leading-relaxed">{ip.description}</p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-gray-900 mb-3">Technical Details</h2>
                <p className="text-gray-700 leading-relaxed">{ip.technicalDetails}</p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-gray-900 mb-3">Applications</h2>
                <p className="text-gray-700 leading-relaxed">{ip.applications}</p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-gray-900 mb-3">Benefits & Impact</h2>
                <p className="text-gray-700 leading-relaxed">{ip.benefits}</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <h3 className="text-gray-900 mb-2">Interested in this IP?</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      For licensing inquiries or more information about this intellectual property, please contact the IPTBM office.
                    </p>
                    <a
                      href="mailto:iptbm@university.edu"
                      className="inline-block px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Contact IPTBM
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
