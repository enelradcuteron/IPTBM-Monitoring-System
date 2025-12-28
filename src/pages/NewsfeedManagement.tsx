import { useState } from 'react';
import { Search, Eye, EyeOff, Edit2, Trash2, Plus, X, Check, FileText, Copyright, Award, Lightbulb, ChevronRight, ChevronDown, Folder, FolderOpen } from 'lucide-react';
import { sampleIPRecords, IPRecord, IPType } from '../utils/ipArchiveData';

interface ShowcaseItem {
  id: string;
  ipRecord: IPRecord;
  isPublished: boolean;
  dateAddedToShowcase: string;
}

const mockShowcaseItems: ShowcaseItem[] = [
  {
    id: 'showcase-1',
    ipRecord: sampleIPRecords[0], // AI-Powered Image Recognition System
    isPublished: true,
    dateAddedToShowcase: '2024-12-10',
  },
  {
    id: 'showcase-2',
    ipRecord: sampleIPRecords[2], // MSU Logo and Branding
    isPublished: true,
    dateAddedToShowcase: '2024-12-08',
  },
];

export function NewsfeedManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [items, setItems] = useState(mockShowcaseItems);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingItem, setEditingItem] = useState<ShowcaseItem | null>(null);
  const [deletingItemId, setDeletingItemId] = useState<string | null>(null);
  
  // Add modal states
  const [archiveSearchTerm, setArchiveSearchTerm] = useState('');
  const [selectedIPRecords, setSelectedIPRecords] = useState<IPRecord[]>([]);
  const [expandedFolders, setExpandedFolders] = useState<Set<IPType>>(new Set());
  const [selectedFolder, setSelectedFolder] = useState<IPType | null>(null);
  
  // Form states for Edit
  const [formIsPublished, setFormIsPublished] = useState(false);

  const filteredItems = items.filter(item =>
    item.ipRecord.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.ipRecord.creators[0]?.name.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
  );

  // Get approved IPs from archive that are not already in showcase
  const existingIPIds = items.map(item => item.ipRecord.id);
  const availableIPRecords = sampleIPRecords.filter(
    record => record.status === 'Granted' && !existingIPIds.includes(record.id)
  );

  // Filter available IPs in the add modal
  const filteredAvailableIPs = availableIPRecords.filter(record =>
    record.title.toLowerCase().includes(archiveSearchTerm.toLowerCase()) ||
    record.applicationCode.toLowerCase().includes(archiveSearchTerm.toLowerCase()) ||
    (record.creators[0]?.name.toLowerCase().includes(archiveSearchTerm.toLowerCase()) ?? false)
  );

  const togglePublish = (id: string) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, isPublished: !item.isPublished } : item
    ));
  };

  const handleAddClick = () => {
    setArchiveSearchTerm('');
    setSelectedIPRecords([]);
    setExpandedFolders(new Set());
    setSelectedFolder(null);
    setShowAddModal(true);
  };

  const toggleFolder = (folder: IPType) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folder)) {
      newExpanded.delete(folder);
      if (selectedFolder === folder) {
        setSelectedFolder(null);
      }
    } else {
      newExpanded.add(folder);
    }
    setExpandedFolders(newExpanded);
  };

  const selectFolder = (folder: IPType) => {
    setSelectedFolder(folder);
    if (!expandedFolders.has(folder)) {
      toggleFolder(folder);
    }
  };

  const handleIPSelect = (ipRecord: IPRecord) => {
    const isSelected = selectedIPRecords.some(r => r.id === ipRecord.id);
    if (isSelected) {
      setSelectedIPRecords(selectedIPRecords.filter(r => r.id !== ipRecord.id));
    } else {
      setSelectedIPRecords([...selectedIPRecords, ipRecord]);
    }
  };

  const handleEditClick = (item: ShowcaseItem) => {
    setEditingItem(item);
    setFormIsPublished(item.isPublished);
    setShowEditModal(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeletingItemId(id);
    setShowDeleteModal(true);
  };

  const handleAddSubmit = () => {
    const newItems: ShowcaseItem[] = selectedIPRecords.map(ipRecord => ({
      id: `showcase-${Date.now()}-${ipRecord.id}`,
      ipRecord,
      isPublished: false, // Default to hidden
      dateAddedToShowcase: new Date().toISOString().split('T')[0],
    }));
    
    setItems([...items, ...newItems]);
    setShowAddModal(false);
    setSelectedIPRecords([]);
  };

  const handleEditSubmit = () => {
    if (!editingItem) return;
    
    setItems(items.map(item =>
      item.id === editingItem.id
        ? { ...item, isPublished: formIsPublished }
        : item
    ));
    setShowEditModal(false);
    setEditingItem(null);
  };

  const handleDeleteConfirm = () => {
    if (deletingItemId !== null) {
      setItems(items.filter(item => item.id !== deletingItemId));
      setShowDeleteModal(false);
      setDeletingItemId(null);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Patent':
        return 'bg-blue-100 text-blue-700';
      case 'Copyright':
        return 'bg-green-100 text-green-700';
      case 'Trademark':
        return 'bg-purple-100 text-purple-700';
      case 'Utility Model':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Patent':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'Copyright':
        return <Copyright className="w-4 h-4 text-green-600" />;
      case 'Trademark':
        return <Award className="w-4 h-4 text-purple-600" />;
      case 'Utility Model':
        return <Lightbulb className="w-4 h-4 text-orange-600" />;
      default:
        return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">IP Showcase Management</h1>
        <p className="text-gray-500">Control which approved IPs are visible on the public landing page</p>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Search showcase IPs..."
          />
        </div>

        <div className="flex items-center gap-4 ml-4">
          <div className="text-sm text-gray-600">
            {items.filter(i => i.isPublished).length} of {items.length} published
          </div>
          <button 
            onClick={handleAddClick}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add to IP Showcase
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm text-gray-600">Title</th>
              <th className="px-6 py-4 text-left text-sm text-gray-600">Type</th>
              <th className="px-6 py-4 text-left text-sm text-gray-600">Applicant</th>
              <th className="px-6 py-4 text-left text-sm text-gray-600">App. Code</th>
              <th className="px-6 py-4 text-left text-sm text-gray-600">Status</th>
              <th className="px-6 py-4 text-left text-sm text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                  No IPs in showcase. Click "Add to IP Showcase" to add approved IPs.
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-gray-900">{item.ipRecord.title}</p>
                    <p className="text-sm text-gray-500 line-clamp-1">{item.ipRecord.description}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 w-fit ${getTypeColor(item.ipRecord.type)}`}>
                      {getTypeIcon(item.ipRecord.type)}
                      {item.ipRecord.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{item.ipRecord.creators[0]?.name || 'N/A'}</td>
                  <td className="px-6 py-4 text-gray-600">{item.ipRecord.applicationCode}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      item.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {item.isPublished ? 'Published' : 'Hidden'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => togglePublish(item.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title={item.isPublished ? 'Hide from public' : 'Publish to public'}
                      >
                        {item.isPublished ? (
                          <EyeOff className="w-4 h-4 text-gray-600" />
                        ) : (
                          <Eye className="w-4 h-4 text-gray-600" />
                        )}
                      </button>
                      <button 
                        onClick={() => handleEditClick(item)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit showcase settings"
                      >
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(item.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Remove from showcase"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Only approved IPs with "Granted" status can be added to the public IP showcase. Published items will be visible to all visitors on the landing page.
        </p>
      </div>

      {/* Add Modal - Select from IP Archive */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-xl flex flex-col">
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-gray-900">Add IP to Showcase</h2>
                <p className="text-sm text-gray-600">Select approved IPs from the archive</p>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={archiveSearchTerm}
                  onChange={(e) => setArchiveSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Search approved IPs by title, code, or applicant..."
                />
              </div>
              <div className="mt-3 text-sm text-gray-600">
                {selectedIPRecords.length} IP(s) selected • {filteredAvailableIPs.length} available
              </div>
            </div>

            <div className="flex-1 overflow-hidden flex">
              {/* Left Panel - Folder Tree */}
              <div className="w-80 border-r border-gray-200 overflow-y-auto bg-gray-50">
                <div className="p-4">
                  <h3 className="text-sm text-gray-700 mb-3 px-2">IP Archive Folders</h3>
                  <div className="space-y-1">
                    {(['Patent', 'Copyright', 'Trademark', 'Utility Model'] as IPType[]).map((folderType) => {
                      const isExpanded = expandedFolders.has(folderType);
                      const folderRecords = availableIPRecords.filter(r => r.type === folderType);
                      const filteredFolderRecords = archiveSearchTerm
                        ? folderRecords.filter(r =>
                            r.title.toLowerCase().includes(archiveSearchTerm.toLowerCase()) ||
                            r.applicationCode.toLowerCase().includes(archiveSearchTerm.toLowerCase()) ||
                            (r.creators[0]?.name.toLowerCase().includes(archiveSearchTerm.toLowerCase()) ?? false)
                          )
                        : folderRecords;
                      
                      return (
                        <div key={folderType}>
                          <button
                            onClick={() => toggleFolder(folderType)}
                            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-left ${
                              selectedFolder === folderType
                                ? 'bg-blue-100 text-blue-900'
                                : 'hover:bg-gray-100 text-gray-700'
                            }`}
                          >
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4 flex-shrink-0" />
                            ) : (
                              <ChevronRight className="w-4 h-4 flex-shrink-0" />
                            )}
                            {isExpanded ? (
                              <FolderOpen className="w-5 h-5 flex-shrink-0 text-blue-600" />
                            ) : (
                              <Folder className="w-5 h-5 flex-shrink-0 text-gray-500" />
                            )}
                            <span className="text-sm flex-1">{folderType}</span>
                            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full">
                              {filteredFolderRecords.length}
                            </span>
                          </button>
                          
                          {isExpanded && (
                            <div className="ml-6 mt-1 space-y-0.5">
                              {filteredFolderRecords.map((ipRecord) => {
                                const isSelected = selectedIPRecords.some(r => r.id === ipRecord.id);
                                return (
                                  <button
                                    key={ipRecord.id}
                                    onClick={() => {
                                      selectFolder(folderType);
                                      handleIPSelect(ipRecord);
                                    }}
                                    className={`w-full flex items-start gap-2 px-3 py-2 rounded-lg transition-colors text-left ${
                                      isSelected
                                        ? 'bg-blue-50 border-2 border-blue-500'
                                        : 'hover:bg-gray-100 border-2 border-transparent'
                                    }`}
                                  >
                                    <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                      isSelected
                                        ? 'bg-blue-600 border-blue-600'
                                        : 'border-gray-300'
                                    }`}>
                                      {isSelected && <Check className="w-3 h-3 text-white" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm text-gray-900 truncate">{ipRecord.title}</p>
                                      <p className="text-xs text-gray-500">{ipRecord.applicationCode}</p>
                                    </div>
                                  </button>
                                );
                              })}
                              {filteredFolderRecords.length === 0 && (
                                <div className="px-3 py-2 text-xs text-gray-500">
                                  No items {archiveSearchTerm ? 'matching search' : 'available'}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Panel - Selected Items Preview */}
              <div className="flex-1 overflow-y-auto p-6">
                {selectedIPRecords.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-gray-400 mb-2">
                      <FileText className="w-12 h-12 mx-auto" />
                    </div>
                    <p className="text-gray-600">No items selected</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Browse folders on the left and select IPs to add to the showcase
                    </p>
                  </div>
                ) : (
                  <div>
                    <h3 className="text-gray-900 mb-4">Selected Items ({selectedIPRecords.length})</h3>
                    <div className="space-y-3">
                      {selectedIPRecords.map((ipRecord) => (
                        <div
                          key={ipRecord.id}
                          className="border-2 border-blue-500 bg-blue-50 rounded-lg p-4"
                        >
                          <div className="flex items-start gap-4">
                            <div className="bg-blue-600 w-6 h-6 rounded border-2 border-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-4 mb-2">
                                <div className="flex-1">
                                  <h4 className="text-gray-900 mb-1">{ipRecord.title}</h4>
                                  <p className="text-sm text-gray-600 line-clamp-2 mb-2">{ipRecord.description}</p>
                                </div>
                                <button
                                  onClick={() => handleIPSelect(ipRecord)}
                                  className="p-1 hover:bg-blue-200 rounded transition-colors"
                                  title="Remove from selection"
                                >
                                  <X className="w-4 h-4 text-gray-600" />
                                </button>
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className={`px-2 py-1 rounded text-xs flex items-center gap-1 ${getTypeColor(ipRecord.type)}`}>
                                  {getTypeIcon(ipRecord.type)}
                                  {ipRecord.type}
                                </span>
                                <span className="px-2 py-1 rounded bg-white text-gray-700 text-xs border border-gray-200">
                                  {ipRecord.applicationCode}
                                </span>
                                <span className="text-xs text-gray-600">
                                  {ipRecord.creators[0]?.name || 'N/A'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <div className="flex gap-3">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSubmit}
                  disabled={selectedIPRecords.length === 0}
                  className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                    selectedIPRecords.length === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  Add {selectedIPRecords.length > 0 && `(${selectedIPRecords.length})`} to Showcase
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editingItem && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full shadow-xl">
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h2 className="text-gray-900">Edit Showcase Settings</h2>
              <button 
                onClick={() => setShowEditModal(false)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="text-sm text-gray-600 mb-1">IP Title</div>
                <div className="text-gray-900">{editingItem.ipRecord.title}</div>
                <div className="text-xs text-gray-500 mt-1">{editingItem.ipRecord.applicationCode}</div>
              </div>

              <div className="mb-6">
                <label className="block text-sm text-gray-700 mb-3">Visibility Status</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                    style={{ borderColor: formIsPublished ? '#3b82f6' : '#e5e7eb' }}>
                    <input
                      type="radio"
                      checked={formIsPublished}
                      onChange={() => setFormIsPublished(true)}
                      className="w-4 h-4"
                    />
                    <div>
                      <div className="text-sm text-gray-900">Published</div>
                      <div className="text-xs text-gray-500">Visible to public on landing page</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                    style={{ borderColor: !formIsPublished ? '#3b82f6' : '#e5e7eb' }}>
                    <input
                      type="radio"
                      checked={!formIsPublished}
                      onChange={() => setFormIsPublished(false)}
                      className="w-4 h-4"
                    />
                    <div>
                      <div className="text-sm text-gray-900">Hidden</div>
                      <div className="text-xs text-gray-500">Not visible to public</div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditSubmit}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full shadow-xl">
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h2 className="text-gray-900">Confirm Removal</h2>
              <button 
                onClick={() => setShowDeleteModal(false)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-6">Are you sure you want to remove this IP from the showcase? This will hide it from the public landing page.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}