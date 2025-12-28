import { useState } from 'react';
import { 
  AlertCircle, Clock, Bell, CheckCircle, X, Calendar,
  FileText, Copyright, Award, Lightbulb, Mail, AlertTriangle
} from 'lucide-react';
import { sampleIPRecords, IPRecord } from '../utils/ipArchiveData';

type AlertType = 'All' | 'Overdue' | 'Upcoming' | 'Critical';
type AlertCategory = 'Processing Delay' | 'IPOPHL Response' | 'Reimbursement' | 'Examination Stage' | 'Missing Requirements';

interface Alert {
  id: string;
  ipRecord: IPRecord;
  type: AlertCategory;
  severity: 'Critical' | 'High' | 'Medium';
  title: string;
  description: string;
  deadline?: string;
  daysOverdue?: number;
  actionRequired: string;
}

export function AlertsDeadlines() {
  const [selectedFilter, setSelectedFilter] = useState<AlertType>('All');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionAlert, setActionAlert] = useState<Alert | null>(null);
  const [actionNotes, setActionNotes] = useState('');
  const [resolvedAlerts, setResolvedAlerts] = useState<string[]>([]);
  const [snoozedAlerts, setSnoozedAlerts] = useState<string[]>([]);

  // Generate alerts from IP records
  const generateAlerts = (): Alert[] => {
    const alerts: Alert[] = [];

    sampleIPRecords.forEach(record => {
      // Processing delay alerts
      if (record.hasActiveAlert && record.alertReason) {
        alerts.push({
          id: `alert-${record.id}-delay`,
          ipRecord: record,
          type: 'Processing Delay',
          severity: record.daysInProcess > 180 ? 'Critical' : 'High',
          title: `Processing Time Exceeded - ${record.applicationCode}`,
          description: record.alertReason,
          daysOverdue: record.daysInProcess - (record.type === 'Copyright' ? 21 : record.type === 'Trademark' ? 120 : 0),
          actionRequired: 'Contact IPOPHL for status update'
        });
      }

      // Missing requirements alerts
      if (record.status === 'Lacking Requirements') {
        alerts.push({
          id: `alert-${record.id}-missing`,
          ipRecord: record,
          type: 'Missing Requirements',
          severity: record.daysInProcess > 60 ? 'Critical' : 'Medium',
          title: `Missing Requirements - ${record.applicationCode}`,
          description: `Application incomplete for ${record.daysInProcess} days`,
          actionRequired: 'Follow up with applicant to submit missing documents'
        });
      }

      // Reimbursement pending alerts
      if (record.reimbursementStatus === 'Ongoing' && record.status === 'Granted') {
        alerts.push({
          id: `alert-${record.id}-reimburse`,
          ipRecord: record,
          type: 'Reimbursement',
          severity: 'Medium',
          title: `Pending Reimbursement - ${record.applicationCode}`,
          description: `Reimbursement of ₱${record.fundingAmount?.toLocaleString()} still pending`,
          actionRequired: 'Process reimbursement for granted IP'
        });
      }

      // Substantive examination alerts (for patents)
      if (record.type === 'Patent' && record.stages?.formalityExamination?.completed && !record.stages?.substantiveExamination?.completed) {
        const daysSinceFormalityExam = record.daysInProcess - 100; // Simulated
        if (daysSinceFormalityExam > 270) { // 9 months
          alerts.push({
            id: `alert-${record.id}-subexam`,
            ipRecord: record,
            type: 'Examination Stage',
            severity: 'High',
            title: `Substantive Examination Pending - ${record.applicationCode}`,
            description: `Awaiting substantive examination for ${Math.floor(daysSinceFormalityExam / 30)} months`,
            actionRequired: 'Send follow-up email to IPOPHL'
          });
        }
      }
    });

    return alerts.sort((a, b) => {
      const severityOrder = { 'Critical': 0, 'High': 1, 'Medium': 2 };
      return severityOrder[a.severity] - severityOrder[b.severity];
    });
  };

  const allAlerts = generateAlerts();

  // Filter alerts
  let filteredAlerts = allAlerts;
  if (selectedFilter === 'Critical') {
    filteredAlerts = allAlerts.filter(a => a.severity === 'Critical');
  } else if (selectedFilter === 'Overdue') {
    filteredAlerts = allAlerts.filter(a => a.daysOverdue && a.daysOverdue > 0);
  } else if (selectedFilter === 'Upcoming') {
    filteredAlerts = allAlerts.filter(a => a.deadline);
  }

  const stats = {
    total: allAlerts.length,
    critical: allAlerts.filter(a => a.severity === 'Critical').length,
    high: allAlerts.filter(a => a.severity === 'High').length,
    medium: allAlerts.filter(a => a.severity === 'Medium').length
  };

  const getSeverityColor = (severity: string) => {
    const colors = {
      'Critical': 'bg-red-100 text-red-700 border-red-200',
      'High': 'bg-orange-100 text-orange-700 border-orange-200',
      'Medium': 'bg-yellow-100 text-yellow-700 border-yellow-200'
    };
    return colors[severity as keyof typeof colors] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  const getSeverityIcon = (severity: string) => {
    if (severity === 'Critical') return <AlertTriangle className="w-5 h-5 text-red-600" />;
    if (severity === 'High') return <AlertCircle className="w-5 h-5 text-orange-600" />;
    return <Clock className="w-5 h-5 text-yellow-600" />;
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Patent': return <FileText className="w-4 h-4 text-blue-600" />;
      case 'Copyright': return <Copyright className="w-4 h-4 text-green-600" />;
      case 'Trademark': return <Award className="w-4 h-4 text-purple-600" />;
      case 'Utility Model': return <Lightbulb className="w-4 h-4 text-orange-600" />;
      default: return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  const getCategoryIcon = (category: AlertCategory) => {
    switch (category) {
      case 'Processing Delay': return <Clock className="w-4 h-4" />;
      case 'IPOPHL Response': return <Mail className="w-4 h-4" />;
      case 'Reimbursement': return <CheckCircle className="w-4 h-4" />;
      case 'Examination Stage': return <FileText className="w-4 h-4" />;
      case 'Missing Requirements': return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h1 className="text-gray-900">Alerts & Deadlines</h1>
            <p className="text-gray-600 text-sm">Monitor critical deadlines and required actions</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-orange-50 rounded-lg p-4">
            <div className="text-sm text-orange-600 mb-1">Total Active Alerts</div>
            <div className="text-2xl text-orange-900">{stats.total}</div>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <div className="text-sm text-red-600 mb-1">Critical</div>
            <div className="text-2xl text-red-900">{stats.critical}</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 opacity-75">
            <div className="text-sm text-orange-600 mb-1">High Priority</div>
            <div className="text-2xl text-orange-900">{stats.high}</div>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="text-sm text-yellow-600 mb-1">Medium Priority</div>
            <div className="text-2xl text-yellow-900">{stats.medium}</div>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex gap-2">
            {(['All', 'Critical', 'Overdue', 'Upcoming'] as AlertType[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  selectedFilter === filter
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="text-gray-900">{filteredAlerts.length}</span> alert{filteredAlerts.length !== 1 && 's'}
          </p>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {filteredAlerts.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2">No Alerts</h3>
              <p className="text-gray-600">All tasks are up to date!</p>
            </div>
          ) : (
            filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  {/* Severity Indicator */}
                  <div className="mt-1">
                    {getSeverityIcon(alert.severity)}
                  </div>

                  {/* Alert Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-3 py-1 rounded border text-xs ${getSeverityColor(alert.severity)}`}>
                            {alert.severity} Priority
                          </span>
                          <span className="px-3 py-1 rounded bg-gray-100 text-gray-700 text-xs flex items-center gap-1">
                            {getCategoryIcon(alert.type)}
                            {alert.type}
                          </span>
                        </div>
                        <h3 className="text-gray-900 mb-1">{alert.title}</h3>
                        <p className="text-sm text-gray-600 mb-3">{alert.description}</p>
                      </div>
                      <button
                        onClick={() => setSelectedAlert(alert)}
                        className="text-blue-600 hover:text-blue-700 text-sm whitespace-nowrap"
                      >
                        View Details
                      </button>
                    </div>

                    {/* IP Record Info */}
                    <div className="bg-gray-50 rounded-lg p-3 mb-3">
                      <div className="flex items-center gap-3">
                        {getTypeIcon(alert.ipRecord.type)}
                        <div className="flex-1">
                          <div className="text-sm text-gray-900">{alert.ipRecord.title}</div>
                          <div className="text-xs text-gray-600">
                            {alert.ipRecord.applicationCode} • {alert.ipRecord.type} • {alert.ipRecord.status}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Required */}
                    <div className="flex items-center gap-2 mb-3">
                      <Bell className="w-4 h-4 text-orange-600" />
                      <div className="text-sm text-gray-900">
                        <span className="text-gray-600">Action Required: </span>
                        {alert.actionRequired}
                      </div>
                    </div>

                    {/* Timeline Info */}
                    {alert.daysOverdue && alert.daysOverdue > 0 && (
                      <div className="flex items-center gap-2 text-sm text-red-700">
                        <AlertTriangle className="w-4 h-4" />
                        Overdue by {alert.daysOverdue} days
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-2 mt-4">
                      <button 
                        onClick={() => {
                          setActionAlert(alert);
                          setShowActionModal(true);
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      >
                        Take Action
                      </button>
                      <button 
                        onClick={() => {
                          setSnoozedAlerts([...snoozedAlerts, alert.id]);
                        }}
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                      >
                        Snooze
                      </button>
                      <button 
                        onClick={() => {
                          setResolvedAlerts([...resolvedAlerts, alert.id]);
                        }}
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                      >
                        Mark as Resolved
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getSeverityIcon(selectedAlert.severity)}
                <div>
                  <h2 className="text-gray-900">Alert Details</h2>
                  <p className="text-sm text-gray-600">{selectedAlert.type}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedAlert(null)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Alert Info */}
              <div>
                <span className={`px-3 py-1 rounded border text-xs ${getSeverityColor(selectedAlert.severity)}`}>
                  {selectedAlert.severity} Priority
                </span>
                <h3 className="text-gray-900 mt-3 mb-2">{selectedAlert.title}</h3>
                <p className="text-sm text-gray-600">{selectedAlert.description}</p>
              </div>

              {/* IP Record Details */}
              <div>
                <h4 className="text-sm text-gray-700 mb-3">Related IP Record</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Application Code</div>
                    <div className="text-sm text-gray-900">{selectedAlert.ipRecord.applicationCode}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Title</div>
                    <div className="text-sm text-gray-900">{selectedAlert.ipRecord.title}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Type</div>
                      <div className="text-sm text-gray-900">{selectedAlert.ipRecord.type}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Status</div>
                      <div className="text-sm text-gray-900">{selectedAlert.ipRecord.status}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Date Filed</div>
                      <div className="text-sm text-gray-900">{selectedAlert.ipRecord.dateOfApplication}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Days in Process</div>
                      <div className="text-sm text-gray-900">{selectedAlert.ipRecord.daysInProcess} days</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Required */}
              <div>
                <h4 className="text-sm text-gray-700 mb-3">Required Action</h4>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Bell className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-900">{selectedAlert.actionRequired}</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button 
                  onClick={() => {
                    setActionAlert(selectedAlert);
                    setShowActionModal(true);
                    setSelectedAlert(null);
                  }}
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Take Action Now
                </button>
                <button 
                  onClick={() => {
                    if (selectedAlert) {
                      setSnoozedAlerts([...snoozedAlerts, selectedAlert.id]);
                      setSelectedAlert(null);
                    }
                  }}
                  className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Snooze
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Modal */}
      {showActionModal && actionAlert && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getSeverityIcon(actionAlert.severity)}
                <div>
                  <h2 className="text-gray-900">Action Required</h2>
                  <p className="text-sm text-gray-600">{actionAlert.type}</p>
                </div>
              </div>
              <button
                onClick={() => setShowActionModal(false)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Alert Info */}
              <div>
                <span className={`px-3 py-1 rounded border text-xs ${getSeverityColor(actionAlert.severity)}`}>
                  {actionAlert.severity} Priority
                </span>
                <h3 className="text-gray-900 mt-3 mb-2">{actionAlert.title}</h3>
                <p className="text-sm text-gray-600">{actionAlert.description}</p>
              </div>

              {/* IP Record Details */}
              <div>
                <h4 className="text-sm text-gray-700 mb-3">Related IP Record</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Application Code</div>
                    <div className="text-sm text-gray-900">{actionAlert.ipRecord.applicationCode}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Title</div>
                    <div className="text-sm text-gray-900">{actionAlert.ipRecord.title}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Type</div>
                      <div className="text-sm text-gray-900">{actionAlert.ipRecord.type}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Status</div>
                      <div className="text-sm text-gray-900">{actionAlert.ipRecord.status}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Date Filed</div>
                      <div className="text-sm text-gray-900">{actionAlert.ipRecord.dateOfApplication}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Days in Process</div>
                      <div className="text-sm text-gray-900">{actionAlert.ipRecord.daysInProcess} days</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Required */}
              <div>
                <h4 className="text-sm text-gray-700 mb-3">Required Action</h4>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Bell className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-900">{actionAlert.actionRequired}</div>
                  </div>
                </div>
              </div>

              {/* Action Notes */}
              <div>
                <h4 className="text-sm text-gray-700 mb-3">Action Notes</h4>
                <textarea
                  value={actionNotes}
                  onChange={(e) => setActionNotes(e.target.value)}
                  className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={() => {
                    setResolvedAlerts([...resolvedAlerts, actionAlert.id]);
                    setShowActionModal(false);
                  }}
                >
                  Mark as Resolved
                </button>
                <button
                  className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  onClick={() => {
                    setSnoozedAlerts([...snoozedAlerts, actionAlert.id]);
                    setShowActionModal(false);
                  }}
                >
                  Snooze
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}