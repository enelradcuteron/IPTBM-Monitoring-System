import { useState } from 'react';
import {
  BarChart3, Download, Calendar, FileText, TrendingUp, DollarSign,
  CheckCircle, Clock, Database, Award, Copyright, Lightbulb
} from 'lucide-react';
import { sampleIPRecords, getIPStatistics } from '../utils/ipArchiveData';
import { sampleProjects, getProjectStatistics } from '../utils/projectData';

type ReportType = 'Annual Summary' | 'IP Type Breakdown' | 'Funding Report' | 'Status Summary' | 'Project Report';

export function ReportsAnalytics() {
  const [selectedYear, setSelectedYear] = useState('2024');
  const [selectedReportType, setSelectedReportType] = useState<ReportType>('Annual Summary');

  const ipStats = getIPStatistics();
  const projectStats = getProjectStatistics();

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => (currentYear - i).toString());

  const annualData = {
    totalFilings: ipStats.total,
    granted: ipStats.byStatus.granted,
    ongoing: ipStats.byStatus.ongoing,
    totalFunding: ipStats.totalFunding,
    byType: ipStats.byType,
    byStatus: ipStats.byStatus,
    successRate: ipStats.byStatus.granted > 0 
      ? Math.round((ipStats.byStatus.granted / ipStats.total) * 100)
      : 0
  };

  const handleExportReport = () => {
    // Create CSV content
    let csvContent = '';
    
    if (selectedReportType === 'Annual Summary') {
      csvContent = `IPTBM Monitoring System - Annual Summary Report\nYear: ${selectedYear}\nGenerated: ${new Date().toLocaleDateString()}\n\n`;
      csvContent += `Metric,Value\n`;
      csvContent += `Total IP Filings,${annualData.totalFilings}\n`;
      csvContent += `Granted IPs,${annualData.granted}\n`;
      csvContent += `Ongoing Applications,${annualData.ongoing}\n`;
      csvContent += `Total Funding,"₱${annualData.totalFunding.toLocaleString()}"\n`;
      csvContent += `Success Rate,${annualData.successRate}%\n\n`;
      csvContent += `IP Type Breakdown\n`;
      csvContent += `Type,Count\n`;
      csvContent += `Patent,${annualData.byType.patent}\n`;
      csvContent += `Copyright,${annualData.byType.copyright}\n`;
      csvContent += `Trademark,${annualData.byType.trademark}\n`;
      csvContent += `Utility Model,${annualData.byType.utilityModel}\n`;
    } else if (selectedReportType === 'IP Type Breakdown') {
      csvContent = `IPTBM Monitoring System - IP Type Breakdown Report\nYear: ${selectedYear}\nGenerated: ${new Date().toLocaleDateString()}\n\n`;
      csvContent += `IP Type,Count,Percentage\n`;
      csvContent += `Patent,${annualData.byType.patent},${Math.round((annualData.byType.patent / annualData.totalFilings) * 100)}%\n`;
      csvContent += `Copyright,${annualData.byType.copyright},${Math.round((annualData.byType.copyright / annualData.totalFilings) * 100)}%\n`;
      csvContent += `Trademark,${annualData.byType.trademark},${Math.round((annualData.byType.trademark / annualData.totalFilings) * 100)}%\n`;
      csvContent += `Utility Model,${annualData.byType.utilityModel},${Math.round((annualData.byType.utilityModel / annualData.totalFilings) * 100)}%\n`;
    } else if (selectedReportType === 'Funding Report') {
      csvContent = `IPTBM Monitoring System - Funding Report\nYear: ${selectedYear}\nGenerated: ${new Date().toLocaleDateString()}\n\n`;
      csvContent += `Category,Amount\n`;
      csvContent += `Total Funding,"₱${annualData.totalFunding.toLocaleString()}"\n`;
      csvContent += `Average Per IP,"₱${Math.round(annualData.totalFunding / annualData.totalFilings).toLocaleString()}"\n`;
    } else if (selectedReportType === 'Status Summary') {
      csvContent = `IPTBM Monitoring System - Status Summary Report\nYear: ${selectedYear}\nGenerated: ${new Date().toLocaleDateString()}\n\n`;
      csvContent += `Status,Count\n`;
      csvContent += `Granted,${annualData.byStatus.granted}\n`;
      csvContent += `Ongoing,${annualData.byStatus.ongoing}\n`;
      csvContent += `For Publication,${annualData.byStatus.forPublication}\n`;
      csvContent += `Lacking Requirements,${annualData.byStatus.lackingRequirements}\n`;
    } else if (selectedReportType === 'Project Report') {
      csvContent = `IPTBM Monitoring System - Project Report\nYear: ${selectedYear}\nGenerated: ${new Date().toLocaleDateString()}\n\n`;
      csvContent += `Category,Count\n`;
      csvContent += `Total Projects,${projectStats.total}\n`;
      csvContent += `Ready for Filing,${projectStats.readyForFiling}\n`;
    }

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `IPTBM_${selectedReportType.replace(/ /g, '_')}_${selectedYear}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderAnnualSummary = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
          <div className="flex items-center justify-between mb-3">
            <Database className="w-8 h-8 text-blue-600" />
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-3xl text-blue-900 mb-1">{annualData.totalFilings}</div>
          <div className="text-sm text-blue-700">Total IP Filings</div>
          <div className="text-xs text-blue-600 mt-2">All types combined</div>
        </div>

        <div className="bg-green-50 rounded-xl p-6 border border-green-100">
          <div className="flex items-center justify-between mb-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-3xl text-green-900 mb-1">{annualData.granted}</div>
          <div className="text-sm text-green-700">Granted IPs</div>
          <div className="text-xs text-green-600 mt-2">{annualData.successRate}% success rate</div>
        </div>

        <div className="bg-purple-50 rounded-xl p-6 border border-purple-100">
          <div className="flex items-center justify-between mb-3">
            <Clock className="w-8 h-8 text-purple-600" />
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>
          <div className="text-3xl text-purple-900 mb-1">{annualData.ongoing}</div>
          <div className="text-sm text-purple-700">Ongoing Applications</div>
          <div className="text-xs text-purple-600 mt-2">In process</div>
        </div>

        <div className="bg-orange-50 rounded-xl p-6 border border-orange-100">
          <div className="flex items-center justify-between mb-3">
            <DollarSign className="w-8 h-8 text-orange-600" />
            <TrendingUp className="w-5 h-5 text-orange-600" />
          </div>
          <div className="text-3xl text-orange-900 mb-1">₱{(annualData.totalFunding / 1000).toFixed(0)}K</div>
          <div className="text-sm text-orange-700">Total Funding</div>
          <div className="text-xs text-orange-600 mt-2">All sources</div>
        </div>
      </div>

      {/* IP Type Breakdown */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-6">Filings by IP Type</h3>
        <div className="grid grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FileText className="w-10 h-10 text-blue-600" />
            </div>
            <div className="text-3xl text-gray-900 mb-1">{annualData.byType.patent}</div>
            <div className="text-sm text-gray-600">Patents</div>
            <div className="text-xs text-gray-500 mt-1">
              {annualData.totalFilings > 0 
                ? Math.round((annualData.byType.patent / annualData.totalFilings) * 100)
                : 0}% of total
            </div>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Copyright className="w-10 h-10 text-green-600" />
            </div>
            <div className="text-3xl text-gray-900 mb-1">{annualData.byType.copyright}</div>
            <div className="text-sm text-gray-600">Copyright</div>
            <div className="text-xs text-gray-500 mt-1">
              {annualData.totalFilings > 0 
                ? Math.round((annualData.byType.copyright / annualData.totalFilings) * 100)
                : 0}% of total
            </div>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-10 h-10 text-purple-600" />
            </div>
            <div className="text-3xl text-gray-900 mb-1">{annualData.byType.trademark}</div>
            <div className="text-sm text-gray-600">Trademarks</div>
            <div className="text-xs text-gray-500 mt-1">
              {annualData.totalFilings > 0 
                ? Math.round((annualData.byType.trademark / annualData.totalFilings) * 100)
                : 0}% of total
            </div>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Lightbulb className="w-10 h-10 text-orange-600" />
            </div>
            <div className="text-3xl text-gray-900 mb-1">{annualData.byType.utilityModel}</div>
            <div className="text-sm text-gray-600">Utility Models</div>
            <div className="text-xs text-gray-500 mt-1">
              {annualData.totalFilings > 0 
                ? Math.round((annualData.byType.utilityModel / annualData.totalFilings) * 100)
                : 0}% of total
            </div>
          </div>
        </div>
      </div>

      {/* Status Summary */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-6">Status Summary</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-100">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <div className="text-sm text-gray-900">Granted</div>
                <div className="text-xs text-gray-600">Successfully registered</div>
              </div>
            </div>
            <div className="text-2xl text-green-900">{annualData.byStatus.granted}</div>
          </div>

          <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-100">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-purple-600" />
              <div>
                <div className="text-sm text-gray-900">Ongoing</div>
                <div className="text-xs text-gray-600">Currently in process</div>
              </div>
            </div>
            <div className="text-2xl text-purple-900">{annualData.byStatus.ongoing}</div>
          </div>

          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div className="flex items-center gap-3">
              <FileText className="w-6 h-6 text-blue-600" />
              <div>
                <div className="text-sm text-gray-900">For Filing</div>
                <div className="text-xs text-gray-600">Ready for submission</div>
              </div>
            </div>
            <div className="text-2xl text-blue-900">{annualData.byStatus.forFiling}</div>
          </div>

          <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-100">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-yellow-600" />
              <div>
                <div className="text-sm text-gray-900">Under Development</div>
                <div className="text-xs text-gray-600">Still being developed</div>
              </div>
            </div>
            <div className="text-2xl text-yellow-900">{annualData.byStatus.underDevelopment}</div>
          </div>

          <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-100">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-red-600" />
              <div>
                <div className="text-sm text-gray-900">Lacking Requirements</div>
                <div className="text-xs text-gray-600">Missing documentation</div>
              </div>
            </div>
            <div className="text-2xl text-red-900">{annualData.byStatus.lackingRequirements}</div>
          </div>
        </div>
      </div>

      {/* Project Statistics */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-6">Pre-Filing Projects</h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
            <div className="text-2xl text-purple-900 mb-1">{projectStats.total}</div>
            <div className="text-sm text-purple-700">Total Projects</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-100">
            <div className="text-2xl text-green-900 mb-1">{projectStats.readyForFiling}</div>
            <div className="text-sm text-green-700">Ready for Filing</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border border-orange-100">
            <div className="text-2xl text-orange-900 mb-1">{projectStats.requiresFollowUp}</div>
            <div className="text-sm text-orange-700">Requires Follow-up</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderIPTypeBreakdown = () => (
    <div className="space-y-6">
      {/* Patents */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-gray-900">Patents</h3>
            <p className="text-sm text-gray-600">{annualData.byType.patent} total filings</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-2xl text-green-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Patent' && r.status === 'Granted').length}
            </div>
            <div className="text-sm text-green-700">Granted</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-2xl text-purple-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Patent' && r.status === 'Ongoing').length}
            </div>
            <div className="text-sm text-purple-700">Ongoing</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-2xl text-blue-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Patent' && r.status === 'For Filing').length}
            </div>
            <div className="text-sm text-blue-700">For Filing</div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <Copyright className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h3 className="text-gray-900">Copyright</h3>
            <p className="text-sm text-gray-600">{annualData.byType.copyright} total filings</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-2xl text-green-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Copyright' && r.status === 'Granted').length}
            </div>
            <div className="text-sm text-green-700">Granted</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-2xl text-purple-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Copyright' && r.status === 'Ongoing').length}
            </div>
            <div className="text-sm text-purple-700">Ongoing</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-2xl text-blue-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Copyright' && r.status === 'For Filing').length}
            </div>
            <div className="text-sm text-blue-700">For Filing</div>
          </div>
        </div>
      </div>

      {/* Trademarks */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Award className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="text-gray-900">Trademarks</h3>
            <p className="text-sm text-gray-600">{annualData.byType.trademark} total filings</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-2xl text-green-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Trademark' && r.status === 'Granted').length}
            </div>
            <div className="text-sm text-green-700">Granted</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-2xl text-purple-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Trademark' && r.status === 'Ongoing').length}
            </div>
            <div className="text-sm text-purple-700">Ongoing</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-2xl text-blue-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Trademark' && r.status === 'For Filing').length}
            </div>
            <div className="text-sm text-blue-700">For Filing</div>
          </div>
        </div>
      </div>

      {/* Utility Models */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
            <Lightbulb className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h3 className="text-gray-900">Utility Models</h3>
            <p className="text-sm text-gray-600">{annualData.byType.utilityModel} total filings</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-2xl text-green-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Utility Model' && r.status === 'Granted').length}
            </div>
            <div className="text-sm text-green-700">Granted</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-2xl text-purple-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Utility Model' && r.status === 'Ongoing').length}
            </div>
            <div className="text-sm text-purple-700">Ongoing</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-2xl text-blue-900 mb-1">
              {sampleIPRecords.filter(r => r.type === 'Utility Model' && r.status === 'For Filing').length}
            </div>
            <div className="text-sm text-blue-700">For Filing</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFundingReport = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-6">Funding Overview</h3>
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
            <div className="text-3xl text-blue-900 mb-2">₱{(annualData.totalFunding / 1000).toFixed(0)}K</div>
            <div className="text-sm text-blue-700">Total Funding Allocated</div>
          </div>
          <div className="bg-green-50 rounded-xl p-6 border border-green-100">
            <div className="text-3xl text-green-900 mb-2">
              {sampleIPRecords.filter(r => r.reimbursementStatus === 'Completed').length}
            </div>
            <div className="text-sm text-green-700">Reimbursements Completed</div>
          </div>
          <div className="bg-orange-50 rounded-xl p-6 border border-orange-100">
            <div className="text-3xl text-orange-900 mb-2">
              {sampleIPRecords.filter(r => r.reimbursementStatus === 'Ongoing').length}
            </div>
            <div className="text-sm text-orange-700">Pending Reimbursements</div>
          </div>
        </div>

        <h4 className="text-gray-900 mb-4">Funding by Source</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-700">IPTBM Funds</span>
            <span className="text-lg text-gray-900">
              ₱{sampleIPRecords
                .filter(r => r.fundingSource === 'IPTBM Funds')
                .reduce((sum, r) => sum + (r.fundingAmount || 0), 0)
                .toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-700">University/DOST-PCARRD</span>
            <span className="text-lg text-gray-900">
              ₱{sampleIPRecords
                .filter(r => r.fundingSource === 'University/DOST-PCARRD')
                .reduce((sum, r) => sum + (r.fundingAmount || 0), 0)
                .toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">Project Funding Pipeline</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
            <div className="text-2xl text-purple-900 mb-2">
              ₱{(projectStats.totalEstimatedCost / 1000).toFixed(0)}K
            </div>
            <div className="text-sm text-purple-700">Estimated Project Costs</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-100">
            <div className="text-2xl text-green-900 mb-2">
              {sampleProjects.filter(p => p.fundingSecured).length}
            </div>
            <div className="text-sm text-green-700">Projects with Secured Funding</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (selectedReportType) {
      case 'Annual Summary':
        return renderAnnualSummary();
      case 'IP Type Breakdown':
        return renderIPTypeBreakdown();
      case 'Funding Report':
        return renderFundingReport();
      default:
        return renderAnnualSummary();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-gray-900">Reports & Analytics</h1>
              <p className="text-gray-600 text-sm">Generate comprehensive reports and insights</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2" onClick={handleExportReport}>
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>

        {/* Report Controls */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm text-gray-700 mb-2">Report Type</label>
            <select
              value={selectedReportType}
              onChange={(e) => setSelectedReportType(e.target.value as ReportType)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="Annual Summary">Annual Summary</option>
              <option value="IP Type Breakdown">IP Type Breakdown</option>
              <option value="Funding Report">Funding Report</option>
              <option value="Status Summary">Status Summary</option>
              <option value="Project Report">Project Report</option>
            </select>
          </div>
          <div className="w-48">
            <label className="block text-sm text-gray-700 mb-2">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Report Content */}
      <div className="p-8">
        {renderContent()}
      </div>
    </div>
  );
}