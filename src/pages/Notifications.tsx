import { Bell, CheckCircle, Clock, AlertCircle, XCircle, AlertTriangle, Calendar, FileText, Users } from 'lucide-react';
import { useState } from 'react';

interface Notification {
  id: number;
  title: string;
  message: string;
  timestamp: string;
  type: 'success' | 'pending' | 'warning' | 'error' | 'info';
  read: boolean;
  category: 'deadline' | 'submission' | 'alert' | 'system';
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    title: 'New Application Submitted',
    message: 'A new patent application "Solar-Powered Agricultural Irrigation System" has been submitted by Maria Santos and requires initial review.',
    timestamp: '2024-12-15 09:45 AM',
    type: 'info',
    read: false,
    category: 'submission',
  },
  {
    id: 2,
    title: 'Upcoming Deadline: Patent Examination',
    message: 'Patent application P-2023-001 "Coconut Dehusking Machine" substantive examination response is due in 3 days (Dec 19, 2024).',
    timestamp: '2024-12-15 08:00 AM',
    type: 'warning',
    read: false,
    category: 'deadline',
  },
  {
    id: 3,
    title: 'Alert: Application Pending Review',
    message: 'Application C-2024-002 has been in "For Filing" status for 36 days. Processing time exceeded - review needed.',
    timestamp: '2024-12-14 02:30 PM',
    type: 'warning',
    read: true,
    category: 'alert',
  },
  {
    id: 4,
    title: 'Multiple Applications Submitted',
    message: '5 new applications were submitted today. Total pending review: 12 applications.',
    timestamp: '2024-12-14 11:00 AM',
    type: 'info',
    read: true,
    category: 'submission',
  },
  {
    id: 5,
    title: 'Critical: IPOPHL Response Deadline',
    message: 'Patent P-2024-002 requires response to IPOPHL formality examination by December 20, 2024. Action required urgently.',
    timestamp: '2024-12-13 03:15 PM',
    type: 'error',
    read: true,
    category: 'deadline',
  },
  {
    id: 6,
    title: 'System Update: Archive Maintenance',
    message: 'IP Archive database will undergo scheduled maintenance on December 18, 2024 from 2:00 AM - 4:00 AM.',
    timestamp: '2024-12-12 10:00 AM',
    type: 'info',
    read: true,
    category: 'system',
  },
  {
    id: 7,
    title: 'Alert: Missing Documents',
    message: 'Utility Model application U-2024-002 has been lacking requirements for 65 days. Follow-up with applicant needed.',
    timestamp: '2024-12-11 04:20 PM',
    type: 'error',
    read: true,
    category: 'alert',
  },
  {
    id: 8,
    title: 'New Applications Requiring Review',
    message: '3 applications have been waiting in the review queue for over 7 days. Prioritization recommended.',
    timestamp: '2024-12-10 01:45 PM',
    type: 'warning',
    read: true,
    category: 'submission',
  },
];

export function Notifications() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'info':
        return <Bell className="w-5 h-5 text-blue-600" />;
      default:
        return <Bell className="w-5 h-5 text-blue-600" />;
    }
  };

  const getBackgroundColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50';
      case 'pending':
        return 'bg-yellow-50';
      case 'warning':
        return 'bg-orange-50';
      case 'error':
        return 'bg-red-50';
      case 'info':
        return 'bg-blue-50';
      default:
        return 'bg-blue-50';
    }
  };

  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Notifications</h1>
          <p className="text-gray-500">System alerts, deadlines, and new application submissions</p>
        </div>
        {unreadCount > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full">
            <Bell className="w-4 h-4" />
            <span className="text-sm">{unreadCount} unread</span>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-white rounded-xl border-2 p-6 transition-all ${
              !notification.read
                ? 'border-blue-200 shadow-sm'
                : 'border-gray-200'
            }`}
          >
            <div className="flex gap-4">
              <div className={`p-3 rounded-lg h-fit ${getBackgroundColor(notification.type)}`}>
                {getIcon(notification.type)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-gray-900">{notification.title}</h3>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  )}
                </div>
                
                <p className="text-gray-700 mb-3">{notification.message}</p>
                
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">{notification.timestamp}</p>
                  {!notification.read && (
                    <button className="text-sm text-blue-600 hover:text-blue-700" onClick={() => markAsRead(notification.id)}>
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {notifications.length === 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No notifications yet</p>
        </div>
      )}
    </div>
  );
}