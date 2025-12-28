import { useState } from 'react';
import { Tag, FileText, Plus, Edit2, Trash2 } from 'lucide-react';

type SettingsTab = 'categories' | 'logs';

interface Category {
  id: number;
  name: string;
  applicationsCount: number;
}

interface Log {
  id: number;
  action: string;
  user: string;
  timestamp: string;
  details: string;
}

const mockCategories: Category[] = [
  { id: 1, name: 'Software & Applications', applicationsCount: 12 },
  { id: 2, name: 'Hardware & Electronics', applicationsCount: 8 },
  { id: 3, name: 'Biotechnology', applicationsCount: 5 },
  { id: 4, name: 'Mechanical Engineering', applicationsCount: 7 },
  { id: 5, name: 'Chemical Process', applicationsCount: 4 },
];

const mockLogs: Log[] = [
  { id: 1, action: 'Application Approved', user: 'admin@iptbm.edu', timestamp: '2024-12-09 10:30 AM', details: 'Application ID: 1234' },
  { id: 2, action: 'User Created', user: 'admin@iptbm.edu', timestamp: '2024-12-08 03:15 PM', details: 'New user: john.staff@iptbm.edu' },
  { id: 3, action: 'Category Added', user: 'admin@iptbm.edu', timestamp: '2024-12-07 11:20 AM', details: 'Category: Biotechnology' },
  { id: 4, action: 'Application Rejected', user: 'john.staff@iptbm.edu', timestamp: '2024-12-06 09:45 AM', details: 'Application ID: 1235' },
];

export function AdminSettings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('categories');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = [
    { id: 'categories' as SettingsTab, label: 'Edit Categories', icon: Tag },
    { id: 'logs' as SettingsTab, label: 'System Logs', icon: FileText },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'categories':
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">Manage application categories</p>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4" />
                Add Category
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockCategories.map((category) => (
                <div key={category.id} className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-gray-900 mb-1">{category.name}</h3>
                      <p className="text-sm text-gray-500">{category.applicationsCount} applications</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'logs':
        return (
          <div>
            <div className="mb-6">
              <p className="text-gray-600">View system activity and audit logs</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm text-gray-600">Action</th>
                    <th className="px-6 py-4 text-left text-sm text-gray-600">User</th>
                    <th className="px-6 py-4 text-left text-sm text-gray-600">Timestamp</th>
                    <th className="px-6 py-4 text-left text-sm text-gray-600">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{log.action}</td>
                      <td className="px-6 py-4 text-gray-600">{log.user}</td>
                      <td className="px-6 py-4 text-gray-600">{log.timestamp}</td>
                      <td className="px-6 py-4 text-gray-500 text-sm">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Admin Settings</h1>
        <p className="text-gray-500">Manage system configuration and settings</p>
      </div>

      <div className="mb-6">
        <div className="flex gap-2 border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>{renderTabContent()}</div>
    </div>
  );
}