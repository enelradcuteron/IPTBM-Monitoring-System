import { useState } from 'react';
import { 
  Database, Search, Filter, FileText, Download, Eye, X,
  Copyright, Award, Lightbulb, Calendar, User, FolderOpen,
  AlertCircle, CheckCircle, Clock, FileCheck, DollarSign, Mail
} from 'lucide-react';
import { sampleIPRecords, IPRecord, IPType, IPStatus, searchIPRecords } from '../utils/ipArchiveData';

export function IPArchive() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<IPType | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<IPStatus | 'All'>('All');
  const [selectedRecord, setSelectedRecord] = useState<IPRecord | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Filter logic
  let filteredRecords = sampleIPRecords;
  
  if (searchQuery) {
    filteredRecords = searchIPRecords(searchQuery);
  }
  
  if (selectedType !== 'All') {
    filteredRecords = filteredRecords.filter(r => r.type === selectedType);
  }
  
  if (selectedStatus !== 'All') {
    filteredRecords = filteredRecords.filter(r => r.status === selectedStatus);
  }

  const getStatusColor = (status: IPStatus) => {
    const colors: Record<IPStatus, string> = {
      'Granted': 'bg-green-100 text-green-700 border-green-200',
      'Ongoing': 'bg-purple-100 text-purple-700 border-purple-200',
      'For Filing': 'bg-blue-100 text-blue-700 border-blue-200',
      'Lacking Requirements': 'bg-red-100 text-red-700 border-red-200',
      'Under Development': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'Declined': 'bg-gray-100 text-gray-700 border-gray-200'
    };
    return colors[status];
  };

  const getTypeIcon = (type: IPType) => {
    switch (type) {
      case 'Patent': return <FileText className="w-5 h-5 text-blue-600" />;
      case 'Copyright': return <Copyright className="w-5 h-5 text-green-600" />;
      case 'Trademark': return <Award className="w-5 h-5 text-purple-600" />;
      case 'Utility Model': return <Lightbulb className="w-5 h-5 text-orange-600" />;
    }
  };

  const getTypeColor = (type: IPType) => {
    const colors: Record<IPType, string> = {
      'Patent': 'bg-blue-600 text-white',
      'Copyright': 'bg-green-600 text-white',
      'Trademark': 'bg-purple-600 text-white',
      'Utility Model': 'bg-orange-600 text-white'
    };
    return colors[type];
  };

  const stats = {
    total: sampleIPRecords.length,
    granted: sampleIPRecords.filter(r => r.status === 'Granted').length,
    ongoing: sampleIPRecords.filter(r => r.status === 'Ongoing').length,
    alerts: sampleIPRecords.filter(r => r.hasActiveAlert).length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Database className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-gray-900">IP Archive</h1>
              <p className="text-gray-600 text-sm">Central repository for all IP records</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Records
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4 mt-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-sm text-blue-600 mb-1">Total Records</div>
            <div className="text-2xl text-blue-900">{stats.total}</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-sm text-green-600 mb-1">Granted</div>
            <div className="text-2xl text-green-900">{stats.granted}</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-sm text-purple-600 mb-1">Ongoing</div>
            <div className="text-2xl text-purple-900">{stats.ongoing}</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4">
            <div className="text-sm text-orange-600 mb-1">Active Alerts</div>
            <div className="text-2xl text-orange-900">{stats.alerts}</div>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by code, title, or author name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-200">
              <div>
                <label className="block text-sm text-gray-700 mb-2">IP Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value as IPType | 'All')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Types</option>
                  <option value="Patent">Patent</option>
                  <option value="Copyright">Copyright</option>
                  <option value="Trademark">Trademark</option>
                  <option value="Utility Model">Utility Model</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as IPStatus | 'All')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Statuses</option>
                  <option value="Granted">Granted</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="For Filing">For Filing</option>
                  <option value="Lacking Requirements">Lacking Requirements</option>
                  <option value="Under Development">Under Development</option>
                  <option value="Declined">Declined</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="text-gray-900">{filteredRecords.length}</span> of <span className="text-gray-900">{sampleIPRecords.length}</span> records
          </p>
        </div>

        {/* IP Records Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Code</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Creators</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Date Filed</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {record.hasActiveAlert && (
                          <AlertCircle className="w-4 h-4 text-red-500" />
                        )}
                        <span className="text-sm text-gray-900">{record.applicationCode}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded text-xs ${getTypeColor(record.type)}`}>
                        {record.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 max-w-md truncate">{record.title}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{record.creators[0].name}</div>
                      {record.creators.length > 1 && (
                        <div className="text-xs text-gray-500">+{record.creators.length - 1} more</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{record.dateOfApplication}</div>
                      <div className="text-xs text-gray-500">{record.daysInProcess} days</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded border text-xs ${getStatusColor(record.status)}`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => setSelectedRecord(record)}
                        className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getTypeIcon(selectedRecord.type)}
                <div>
                  <h2 className="text-gray-900">{selectedRecord.applicationCode}</h2>
                  <p className="text-sm text-gray-600">{selectedRecord.type} Application</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Alert */}
              {selectedRecord.hasActiveAlert && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                  <div>
                    <div className="text-sm text-red-900">Active Alert</div>
                    <div className="text-sm text-red-700 mt-1">{selectedRecord.alertReason}</div>
                  </div>
                </div>
              )}

              {/* Basic Information */}
              <div>
                <h3 className="text-gray-900 mb-4">Basic Information</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Title</div>
                    <div className="text-sm text-gray-900">{selectedRecord.title}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Source</div>
                      <div className="text-sm text-gray-900">{selectedRecord.source}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Status</div>
                      <span className={`inline-block px-3 py-1 rounded border text-xs ${getStatusColor(selectedRecord.status)}`}>
                        {selectedRecord.status}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Date of Application</div>
                      <div className="text-sm text-gray-900">{selectedRecord.dateOfApplication}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Days in Process</div>
                      <div className="text-sm text-gray-900">{selectedRecord.daysInProcess} days</div>
                    </div>
                  </div>
                  {selectedRecord.applicationNumber && (
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Application Number</div>
                      <div className="text-sm text-gray-900">{selectedRecord.applicationNumber}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Creators */}
              <div>
                <h3 className="text-gray-900 mb-4">Creators / Authors</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  {selectedRecord.creators.map((creator, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <User className="w-4 h-4 text-gray-400 mt-1" />
                      <div>
                        <div className="text-sm text-gray-900">{creator.name}</div>
                        <div className="text-xs text-gray-600">
                          {creator.type} {creator.affiliation && `• ${creator.affiliation}`} {creator.role && `• ${creator.role}`}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grant Information */}
              {selectedRecord.grantInfo && (
                <div>
                  <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Grant Information
                  </h3>
                  <div className="bg-green-50 rounded-lg p-4 space-y-3">
                    {selectedRecord.grantInfo.dateGranted && (
                      <div>
                        <div className="text-xs text-green-700 mb-1">Date Granted</div>
                        <div className="text-sm text-green-900">{selectedRecord.grantInfo.dateGranted}</div>
                      </div>
                    )}
                    {selectedRecord.grantInfo.tcrNumber && (
                      <div>
                        <div className="text-xs text-green-700 mb-1">TCR Number</div>
                        <div className="text-sm text-green-900">{selectedRecord.grantInfo.tcrNumber}</div>
                      </div>
                    )}
                    {selectedRecord.grantInfo.certificateNumber && (
                      <div>
                        <div className="text-xs text-green-700 mb-1">Certificate Number</div>
                        <div className="text-sm text-green-900">{selectedRecord.grantInfo.certificateNumber}</div>
                      </div>
                    )}
                    {selectedRecord.grantInfo.registrationDetails && (
                      <div>
                        <div className="text-xs text-green-700 mb-1">Registration Details</div>
                        <div className="text-sm text-green-900">{selectedRecord.grantInfo.registrationDetails}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Funding */}
              <div>
                <h3 className="text-gray-900 mb-4">Funding Information</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Funding Source</div>
                      <div className="text-sm text-gray-900">{selectedRecord.fundingSource}</div>
                    </div>
                    {selectedRecord.fundingAmount && (
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Amount</div>
                        <div className="text-sm text-gray-900">₱{selectedRecord.fundingAmount.toLocaleString()}</div>
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Reimbursement Status</div>
                    <div className="text-sm text-gray-900">{selectedRecord.reimbursementStatus}</div>
                  </div>
                </div>
              </div>

              {/* Mailing Records */}
              {selectedRecord.mailingRecords.length > 0 && (
                <div>
                  <h3 className="text-gray-900 mb-4">Mailing & Examination Tracking</h3>
                  <div className="space-y-2">
                    {selectedRecord.mailingRecords.map((record, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4 flex items-start gap-3">
                        <Mail className="w-4 h-4 text-gray-400 mt-1" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-gray-500">{record.date}</span>
                            <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">{record.type}</span>
                          </div>
                          <div className="text-sm text-gray-900">{record.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Documents */}
              <div>
                <h3 className="text-gray-900 mb-4">Documents ({selectedRecord.documents.length})</h3>
                <div className="space-y-2">
                  {selectedRecord.documents.map((doc) => (
                    <div key={doc.id} className="bg-gray-50 rounded-lg p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileCheck className="w-4 h-4 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-900">{doc.name}</div>
                          <div className="text-xs text-gray-500">{doc.type} • Uploaded {doc.uploadDate}</div>
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm">View</button>
                    </div>
                  ))}
                </div>
                {selectedRecord.folderLink && (
                  <a
                    href={selectedRecord.folderLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                  >
                    <FolderOpen className="w-4 h-4" />
                    Open Google Drive Folder
                  </a>
                )}
              </div>

              {/* Notes */}
              {selectedRecord.notes.length > 0 && (
                <div>
                  <h3 className="text-gray-900 mb-4">Notes & Remarks</h3>
                  <div className="space-y-2">
                    {selectedRecord.notes.map((note, index) => (
                      <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <div className="text-sm text-yellow-900">{note}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}