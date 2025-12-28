import { 
  LayoutDashboard, 
  Upload, 
  ClipboardList, 
  Clock, 
  Bell, 
  Settings,
  LogOut,
  Newspaper,
  Archive,
  Database,
  FolderKanban,
  AlertCircle,
  BarChart3
} from 'lucide-react';

type Page = 'dashboard' | 'submit' | 'review' | 'track' | 'notifications' | 'settings' | 'newsfeed' | 'archive' | 'projects' | 'alerts' | 'reports';

interface SidebarProps {
  currentPage: Page | 'login';
  onNavigate: (page: Page) => void;
  userRole: 'admin' | 'user';
  onLogout: () => void;
}

export function Sidebar({ currentPage, onNavigate, userRole, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard' as Page, label: 'Dashboard', icon: LayoutDashboard, roles: ['admin'] },
    { id: 'archive' as Page, label: 'IP Archive', icon: Database, roles: ['admin'] },
    { id: 'projects' as Page, label: 'Project Tracking', icon: FolderKanban, roles: ['admin'] },
    { id: 'alerts' as Page, label: 'Alerts & Deadlines', icon: AlertCircle, roles: ['admin'] },
    { id: 'reports' as Page, label: 'Reports & Analytics', icon: BarChart3, roles: ['admin'] },
    { id: 'review' as Page, label: 'Review Applications', icon: ClipboardList, roles: ['admin'] },
    { id: 'track' as Page, label: 'Track Status', icon: Clock, roles: ['admin'] },
    { id: 'notifications' as Page, label: 'Notifications', icon: Bell, roles: ['admin'] },
    { id: 'newsfeed' as Page, label: 'IP Showcase Management', icon: Newspaper, roles: ['admin'] },
    { id: 'settings' as Page, label: 'Settings', icon: Settings, roles: ['admin'] },
  ];

  const filteredMenuItems = menuItems.filter(item => item.roles.includes(userRole));

  return (
    <aside className="w-72 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-blue-600">IPTBM</h1>
        <p className="text-sm text-gray-500 mt-1">Monitoring System</p>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-start gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
}