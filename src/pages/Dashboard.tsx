import { 
  Database, FolderKanban, AlertCircle, ArrowRight, CheckCircle, 
  Clock, Bell, FileText, Copyright, Award, Lightbulb, 
  BarChart3, TrendingUp, DollarSign 
} from 'lucide-react';
import { sampleIPRecords, getIPStatistics } from '../utils/ipArchiveData';
import { sampleProjects, getProjectStatistics } from '../utils/projectData';

interface DashboardProps {
  userName: string;
  userRole: 'admin' | 'user';
  onNavigate: (page: string) => void;
}

export function Dashboard({ userName, userRole, onNavigate }: DashboardProps) {
  // Get statistics from actual data
  const ipStats = getIPStatistics();
  const projectStats = getProjectStatistics();
  
  const totalIPRecords = ipStats.total;
  const grantedCount = ipStats.byStatus.granted;
  const ongoingCount = ipStats.byStatus.ongoing;
  const activeAlertsCount = ipStats.activeAlerts;

  const patentCount = ipStats.byType.patent;
  const copyrightCount = ipStats.byType.copyright;
  const trademarkCount = ipStats.byType.trademark;
  const utilityModelCount = ipStats.byType.utilityModel;

  const avgProcessingDays = totalIPRecords > 0
    ? Math.round(sampleIPRecords.reduce((sum, r) => sum + r.daysInProcess, 0) / totalIPRecords)
    : 0;
  const totalFunding = ipStats.totalFunding;
  const successRate = totalIPRecords > 0 
    ? Math.round((grantedCount / totalIPRecords) * 100)
    : 0;

  const totalProjects = projectStats.total;
  const readyForFilingCount = projectStats.readyForFiling;

  const recentActivity = sampleIPRecords.slice(0, 3);
  const featuredProjects = sampleProjects.slice(0, 3);

  const getStatusBadgeClass = (status: string) => {
    const classes: Record<string, string> = {
      'Granted': 'bg-green-100 text-green-700',
      'Ongoing': 'bg-purple-100 text-purple-700',
      'For Filing': 'bg-blue-100 text-blue-700',
    };
    return classes[status] || 'bg-gray-100 text-gray-700';
  };

  const getTypeBadgeClass = (type: string) => {
    const classes: Record<string, string> = {
      'Patent': 'bg-blue-600 text-white',
      'Copyright': 'bg-green-600 text-white',
      'Trademark': 'bg-purple-600 text-white',
      'Utility Model': 'bg-orange-600 text-white'
    };
    return classes[type] || 'bg-gray-600 text-white';
  };

  const getPriorityBadgeClass = (priority: string) => {
    const classes: Record<string, string> = {
      'Critical': 'bg-red-100 text-red-700',
      'High': 'bg-orange-100 text-orange-700',
      'Medium': 'bg-blue-100 text-blue-700',
      'Low': 'bg-gray-100 text-gray-700'
    };
    return classes[priority] || 'bg-gray-100 text-gray-700';
  };

  const getReadinessColor = (readiness: number) => {
    if (readiness >= 80) return 'bg-green-500';
    if (readiness >= 50) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Welcome Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <h1 className="text-gray-900 mb-1">Welcome back, {userName}!</h1>
        <p className="text-gray-600 text-sm">Administrator Dashboard</p>
      </div>

      <div className="p-8">
        {/* Quick Action Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <button
            onClick={() => onNavigate('archive')}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow text-left group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <Database className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
            </div>
            <h3 className="text-gray-900 mb-2">IP Archive</h3>
            <p className="text-sm text-gray-600 mb-3">Central repository for all IP records</p>
            <div className="flex items-center text-blue-600 text-sm">
              <span>Manage Records</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('projects')}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow text-left group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                <FolderKanban className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors" />
              </div>
            </div>
            <h3 className="text-gray-900 mb-2">Project Tracking</h3>
            <p className="text-sm text-gray-600 mb-3">Monitor ongoing university projects</p>
            <div className="flex items-center text-purple-600 text-sm">
              <span>Track Projects</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('alerts')}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow text-left group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-600 transition-colors">
                <AlertCircle className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
              </div>
              {activeAlertsCount > 0 && (
                <span className="px-2 py-1 bg-red-500 text-white rounded-full text-xs">
                  {activeAlertsCount}
                </span>
              )}
            </div>
            <h3 className="text-gray-900 mb-2">Alerts & Deadlines</h3>
            <p className="text-sm text-gray-600 mb-3">Monitor critical deadlines</p>
            <div className="flex items-center text-orange-600 text-sm">
              <span>View Alerts</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </button>
        </div>

        {/* Summary Section */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-4">IP Records Summary</h2>
          <div className="grid grid-cols-4 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-gray-600">Total IP Records</div>
                <Database className="w-5 h-5 text-gray-400" />
              </div>
              <div className="text-3xl text-blue-600 mb-1">{totalIPRecords}</div>
              <div className="text-xs text-gray-500">All types</div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-gray-600">Granted</div>
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div className="text-3xl text-green-600 mb-1">{grantedCount}</div>
              <div className="text-xs text-gray-500">{successRate}% success rate</div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-gray-600">Ongoing</div>
                <Clock className="w-5 h-5 text-purple-500" />
              </div>
              <div className="text-3xl text-purple-600 mb-1">{ongoingCount}</div>
              <div className="text-xs text-gray-500">In process</div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-gray-600">Active Alerts</div>
                <Bell className="w-5 h-5 text-orange-500" />
              </div>
              <div className="text-3xl text-orange-600 mb-1">{activeAlertsCount}</div>
              <div className="text-xs text-gray-500">Requires attention</div>
            </div>
          </div>
        </div>

        {/* IP Type Breakdown */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-4">IP Type Distribution</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="grid grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-2xl text-gray-900 mb-1">{patentCount}</div>
                <div className="text-sm text-gray-600">Patents</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Copyright className="w-8 h-8 text-green-600" />
                </div>
                <div className="text-2xl text-gray-900 mb-1">{copyrightCount}</div>
                <div className="text-sm text-gray-600">Copyright</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="w-8 h-8 text-purple-600" />
                </div>
                <div className="text-2xl text-gray-900 mb-1">{trademarkCount}</div>
                <div className="text-sm text-gray-600">Trademarks</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Lightbulb className="w-8 h-8 text-orange-600" />
                </div>
                <div className="text-2xl text-gray-900 mb-1">{utilityModelCount}</div>
                <div className="text-sm text-gray-600">Utility Models</div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Recent Activity */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-gray-900">Recent IP Activity</h2>
              <button
                onClick={() => onNavigate('archive')}
                className="text-blue-600 hover:text-blue-700 text-sm"
              >
                View All
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {recentActivity.map(activity => (
                <div
                  key={activity.id}
                  className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => onNavigate('archive')}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-gray-900 text-sm">{activity.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs ${getStatusBadgeClass(activity.status)}`}>
                      {activity.status}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 mb-1">{activity.creators[0].name} • {activity.dateOfApplication}</div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-xs ${getTypeBadgeClass(activity.type)}`}>
                      {activity.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Project Status */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-gray-900">Ongoing Projects</h2>
              <button
                onClick={() => onNavigate('projects')}
                className="text-purple-600 hover:text-purple-700 text-sm"
              >
                View All
              </button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-blue-600 text-sm mb-1">Total Projects</div>
                  <div className="text-2xl text-blue-900">{totalProjects}</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="text-green-600 text-sm mb-1">Ready for Filing</div>
                  <div className="text-2xl text-green-900">{readyForFilingCount}</div>
                </div>
              </div>
              <div className="space-y-3">
                {featuredProjects.map(project => (
                  <div
                    key={project.id}
                    className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors cursor-pointer"
                    onClick={() => onNavigate('projects')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm text-gray-900">{project.title}</div>
                      <span className={`px-2 py-1 rounded text-xs ${getPriorityBadgeClass(project.priority)}`}>
                        {project.priority}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getReadinessColor(project.readinessPercentage)}`}
                          style={{ width: `${project.readinessPercentage}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600">{project.readinessPercentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Analytics & Reports */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-gray-900">Quick Analytics</h2>
            <button
              onClick={() => onNavigate('reports')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              Full Reports
            </button>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-4 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-600">Total Filings</span>
                </div>
                <div className="text-3xl text-gray-900 mb-1">{totalIPRecords}</div>
                <div className="text-xs text-green-600">All time</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600">Success Rate</span>
                </div>
                <div className="text-3xl text-gray-900 mb-1">{successRate}%</div>
                <div className="text-xs text-gray-600">Granted IPs</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-purple-600" />
                  <span className="text-sm text-gray-600">Avg. Processing</span>
                </div>
                <div className="text-3xl text-gray-900 mb-1">{avgProcessingDays}</div>
                <div className="text-xs text-gray-600">days</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-orange-600" />
                  <span className="text-sm text-gray-600">Total Funding</span>
                </div>
                <div className="text-3xl text-gray-900 mb-1">₱{totalFunding}K</div>
                <div className="text-xs text-gray-600">Allocated</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}