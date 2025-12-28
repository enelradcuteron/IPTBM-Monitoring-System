import { useEffect, useState } from 'react';
import { Mail, CheckCircle, X } from 'lucide-react';

interface EmailNotificationProps {
  type: 'submitted' | 'approved' | 'revision' | 'rejected' | 'under-review';
  applicationType: string;
  trackingCode?: string;
  show: boolean;
  onClose: () => void;
}

export function EmailNotification({ type, applicationType, trackingCode, show, onClose }: EmailNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        handleClose();
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [show]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  if (!show && !isVisible) return null;

  const getNotificationContent = () => {
    switch (type) {
      case 'submitted':
        return {
          title: 'Application Received',
          message: `Your ${applicationType} Application has been successfully submitted and is now pending review.`,
          email: `A confirmation email has been sent to your registered email address with tracking code: ${trackingCode}`,
          color: 'blue',
        };
      case 'approved':
        return {
          title: 'Application Approved',
          message: `Congratulations! Your ${applicationType} Application has been approved.`,
          email: `An approval notification has been sent to your email with further instructions.`,
          color: 'green',
        };
      case 'revision':
        return {
          title: 'Revision Required',
          message: `Your ${applicationType} Application needs some revisions before it can be approved.`,
          email: `Please check your email for detailed feedback and requirements.`,
          color: 'yellow',
        };
      case 'rejected':
        return {
          title: 'Application Rejected',
          message: `Unfortunately, your ${applicationType} Application has been rejected.`,
          email: `An email with the reasons and next steps has been sent to you.`,
          color: 'red',
        };
      case 'under-review':
        return {
          title: 'Under Review',
          message: `Your ${applicationType} Application is now under review by our team.`,
          email: `You will receive updates via email as the review progresses.`,
          color: 'blue',
        };
    }
  };

  const content = getNotificationContent();

  const getColorClasses = () => {
    switch (content.color) {
      case 'green':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          icon: 'text-green-600',
          title: 'text-green-900',
        };
      case 'yellow':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          icon: 'text-yellow-600',
          title: 'text-yellow-900',
        };
      case 'red':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          icon: 'text-red-600',
          title: 'text-red-900',
        };
      default:
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          icon: 'text-blue-600',
          title: 'text-blue-900',
        };
    }
  };

  const colors = getColorClasses();

  return (
    <div
      className={`fixed top-6 right-6 w-96 ${colors.bg} border ${colors.border} rounded-xl shadow-lg z-50 transition-all duration-300 transform ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className={`flex-shrink-0 ${colors.icon}`}>
            {type === 'approved' ? (
              <CheckCircle className="w-6 h-6" />
            ) : (
              <Mail className="w-6 h-6" />
            )}
          </div>
          <div className="flex-1">
            <h4 className={`${colors.title} mb-1`}>{content.title}</h4>
            <p className="text-sm text-gray-700 mb-2">{content.message}</p>
            <p className="text-xs text-gray-600">{content.email}</p>
          </div>
          <button
            onClick={handleClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
