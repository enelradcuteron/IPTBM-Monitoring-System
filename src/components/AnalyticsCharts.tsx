import { BarChart3, TrendingUp, PieChart as PieChartIcon, Calendar } from 'lucide-react';

interface AnalyticsData {
  totalSubmissions: number;
  approved: number;
  pending: number;
  rejected: number;
  categoryDistribution: {
    Patent: number;
    Trademark: number;
    Copyright: number;
    'Utility Model': number;
  };
  monthlySubmissions: {
    month: string;
    count: number;
  }[];
}

const mockData: AnalyticsData = {
  totalSubmissions: 48,
  approved: 28,
  pending: 14,
  rejected: 6,
  categoryDistribution: {
    Patent: 20,
    Trademark: 12,
    Copyright: 10,
    'Utility Model': 6,
  },
  monthlySubmissions: [
    { month: 'Jul', count: 5 },
    { month: 'Aug', count: 7 },
    { month: 'Sep', count: 6 },
    { month: 'Oct', count: 8 },
    { month: 'Nov', count: 10 },
    { month: 'Dec', count: 12 },
  ],
};

export function AnalyticsCharts() {
  const maxMonthly = Math.max(...mockData.monthlySubmissions.map(m => m.count));
  const maxCategory = Math.max(...Object.values(mockData.categoryDistribution));

  return (
    <div className="space-y-6">
      <h2 className="text-gray-900">Analytics & Reports</h2>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Submissions</p>
            <BarChart3 className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl text-gray-900">{mockData.totalSubmissions}</p>
          <p className="text-xs text-gray-500 mt-1">All time</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Approved</p>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl text-gray-900">{mockData.approved}</p>
          <p className="text-xs text-green-600 mt-1">
            {Math.round((mockData.approved / mockData.totalSubmissions) * 100)}% approval rate
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Pending Review</p>
            <Calendar className="w-5 h-5 text-yellow-600" />
          </div>
          <p className="text-3xl text-gray-900">{mockData.pending}</p>
          <p className="text-xs text-gray-500 mt-1">Awaiting action</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Rejected</p>
            <PieChartIcon className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl text-gray-900">{mockData.rejected}</p>
          <p className="text-xs text-red-600 mt-1">
            {Math.round((mockData.rejected / mockData.totalSubmissions) * 100)}% rejection rate
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">IP Category Distribution</h3>
          <div className="space-y-4">
            {Object.entries(mockData.categoryDistribution).map(([category, count]) => {
              const percentage = (count / mockData.totalSubmissions) * 100;
              const barWidth = (count / maxCategory) * 100;
              
              const getColor = () => {
                switch (category) {
                  case 'Patent':
                    return 'bg-blue-600';
                  case 'Trademark':
                    return 'bg-green-600';
                  case 'Copyright':
                    return 'bg-purple-600';
                  case 'Utility Model':
                    return 'bg-orange-600';
                  default:
                    return 'bg-gray-600';
                }
              };

              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{category}</span>
                    <span className="text-sm text-gray-900">{count} ({percentage.toFixed(0)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full ${getColor()} transition-all duration-500`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly Submissions */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">Monthly Submissions Trend</h3>
          <div className="h-64 flex items-end justify-between gap-3">
            {mockData.monthlySubmissions.map((month) => {
              const height = (month.count / maxMonthly) * 100;
              
              return (
                <div key={month.month} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex flex-col items-center justify-end h-48">
                    <span className="text-xs text-gray-900 mb-2">{month.count}</span>
                    <div
                      className="w-full bg-blue-600 rounded-t transition-all duration-500 hover:bg-blue-700"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-600 mt-2">{month.month}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Status Breakdown */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-6">Application Status Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="relative inline-block">
              <svg className="w-32 h-32" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="12"
                  strokeDasharray={`${(mockData.approved / mockData.totalSubmissions) * 251.2} 251.2`}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-2xl text-gray-900">
                  {Math.round((mockData.approved / mockData.totalSubmissions) * 100)}%
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Approved</p>
            <p className="text-xs text-gray-500">{mockData.approved} applications</p>
          </div>

          <div className="text-center">
            <div className="relative inline-block">
              <svg className="w-32 h-32" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="12"
                  strokeDasharray={`${(mockData.pending / mockData.totalSubmissions) * 251.2} 251.2`}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-2xl text-gray-900">
                  {Math.round((mockData.pending / mockData.totalSubmissions) * 100)}%
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Pending</p>
            <p className="text-xs text-gray-500">{mockData.pending} applications</p>
          </div>

          <div className="text-center">
            <div className="relative inline-block">
              <svg className="w-32 h-32" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="12"
                  strokeDasharray={`${(mockData.rejected / mockData.totalSubmissions) * 251.2} 251.2`}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-2xl text-gray-900">
                  {Math.round((mockData.rejected / mockData.totalSubmissions) * 100)}%
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Rejected</p>
            <p className="text-xs text-gray-500">{mockData.rejected} applications</p>
          </div>
        </div>
      </div>
    </div>
  );
}
