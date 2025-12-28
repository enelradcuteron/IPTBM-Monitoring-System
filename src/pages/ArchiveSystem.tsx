import { useState } from 'react';
import { 
  FolderPlus, 
  FilePlus, 
  Search, 
  Filter, 
  Folder, 
  FileText, 
  MoreVertical, 
  Eye, 
  Edit2, 
  Trash2, 
  Move,
  Monitor,
  ChevronRight,
  Home
} from 'lucide-react';
import { archiveDataManager, ArchiveFile } from '../utils/archiveData';

export function ArchiveSystem() {
  const [files, setFiles] = useState<ArchiveFile[]>(archiveDataManager.getAll());
  const [searchTerm, setSearchTerm] = useState('');
  const [filterYear, setFilterYear] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('date');
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [showContextMenu, setShowContextMenu] = useState<string | null>(null);
  const [showAddFileModal, setShowAddFileModal] = useState(false);
  const [showAddFolderModal, setShowAddFolderModal] = useState(false);
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [showMoveModal, setShowMoveModal] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFolderName, setNewFolderName] = useState('');
  const [renameValue, setRenameValue] = useState('');
  const [moveToFolderId, setMoveToFolderId] = useState<string | null>(null);
  const [newFileCategory, setNewFileCategory] = useState<'Patent' | 'Trademark' | 'Copyright' | 'Utility Model'>('Patent');
  const [newFileYear, setNewFileYear] = useState<number>(2024);

  const getCurrentFolderPath = () => {
    if (!currentFolderId) return [{ id: null, name: 'Root' }];
    
    const path: { id: string | null; name: string }[] = [{ id: null, name: 'Root' }];
    let currentId = currentFolderId;
    
    while (currentId) {
      const folder = files.find(f => f.id === currentId);
      if (folder) {
        path.push({ id: folder.id, name: folder.name });
        currentId = folder.parentId as string;
      } else {
        break;
      }
    }
    
    return path.reverse();
  };

  const getCurrentFiles = () => {
    return files.filter(f => f.parentId === currentFolderId);
  };

  const getFilteredAndSortedFiles = () => {
    let filtered = getCurrentFiles();

    // Search
    if (searchTerm) {
      filtered = filtered.filter(f => 
        f.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by year
    if (filterYear !== 'all') {
      filtered = filtered.filter(f => 
        f.type === 'folder' || f.yearPublished?.toString() === filterYear
      );
    }

    // Filter by category
    if (filterCategory !== 'all') {
      filtered = filtered.filter(f => 
        f.type === 'folder' || f.category === filterCategory
      );
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'date') {
        return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      }
      return 0;
    });

    // Folders first
    return [
      ...filtered.filter(f => f.type === 'folder'),
      ...filtered.filter(f => f.type === 'file'),
    ];
  };

  const handleAddFile = () => {
    if (!newFileName.trim()) return;

    const newFile: ArchiveFile = {
      id: Date.now().toString(),
      name: newFileName,
      type: 'file',
      category: newFileCategory,
      yearPublished: newFileYear,
      displayOnLanding: false,
      parentId: currentFolderId,
      dateAdded: new Date().toISOString().split('T')[0],
      size: '1.0 MB', // Default size
      fileType: 'pdf', // Default file type
    };

    archiveDataManager.add(newFile);
    setFiles(archiveDataManager.getAll());
    setNewFileName('');
    setShowAddFileModal(false);
  };

  const handleAddFolder = () => {
    if (!newFolderName.trim()) return;

    const newFolder: ArchiveFile = {
      id: Date.now().toString(),
      name: newFolderName,
      type: 'folder',
      displayOnLanding: false,
      parentId: currentFolderId,
      dateAdded: new Date().toISOString().split('T')[0],
    };

    archiveDataManager.add(newFolder);
    setFiles(archiveDataManager.getAll());
    setNewFolderName('');
    setShowAddFolderModal(false);
  };

  const handleRename = () => {
    if (!renameValue.trim() || !selectedFileId) return;

    archiveDataManager.update(selectedFileId, { name: renameValue });
    setFiles(archiveDataManager.getAll());
    setShowRenameModal(false);
    setRenameValue('');
    setSelectedFileId(null);
  };

  const handleDelete = (fileId: string) => {
    archiveDataManager.delete(fileId);
    setFiles(archiveDataManager.getAll());
    setShowContextMenu(null);
  };

  const handleMove = () => {
    if (!selectedFileId) return;

    archiveDataManager.update(selectedFileId, { parentId: moveToFolderId });
    setFiles(archiveDataManager.getAll());
    setShowMoveModal(false);
    setMoveToFolderId(null);
    setSelectedFileId(null);
  };

  const handleToggleDisplay = (fileId: string) => {
    const file = archiveDataManager.getById(fileId);
    if (file) {
      archiveDataManager.update(fileId, { displayOnLanding: !file.displayOnLanding });
      setFiles(archiveDataManager.getAll());
    }
    setShowContextMenu(null);
  };

  const openFolder = (folderId: string) => {
    setCurrentFolderId(folderId);
  };

  const navigateToFolder = (folderId: string | null) => {
    setCurrentFolderId(folderId);
  };

  const getCategoryColor = (category?: string) => {
    switch (category) {
      case 'Patent':
        return 'bg-blue-100 text-blue-700';
      case 'Trademark':
        return 'bg-green-100 text-green-700';
      case 'Copyright':
        return 'bg-purple-100 text-purple-700';
      case 'Utility Model':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const availableYears = Array.from(new Set(files.filter(f => f.yearPublished).map(f => f.yearPublished))).sort((a, b) => (b || 0) - (a || 0));

  const allFolders = files.filter(f => f.type === 'folder');

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Archive System</h1>
        <p className="text-gray-600">Manage IP files, folders, and public display settings</p>
      </div>

      {/* Info Banner */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <p className="text-green-800">
          <strong>Central Archive Management:</strong> This is the single source of truth for all IP files. Changes made here automatically sync to the public IP Library. Organize files into the four main categories: Patent, Trademark, Copyright, and Utility Model.
        </p>
      </div>

      {/* Actions Bar */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowAddFileModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FilePlus className="w-4 h-4" />
            Add File
          </button>
          <button
            onClick={() => setShowAddFolderModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <FolderPlus className="w-4 h-4" />
            New Folder
          </button>

          <div className="flex-1" />

          {/* Search */}
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search files..."
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Filters:</span>
          </div>

          <select
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Years</option>
            {availableYears.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="Patent">Patent</option>
            <option value="Trademark">Trademark</option>
            <option value="Copyright">Copyright</option>
            <option value="Utility Model">Utility Model</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="date">Sort by Date</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex items-center gap-2 text-sm">
          <Home className="w-4 h-4 text-gray-500" />
          {getCurrentFolderPath().map((folder, index) => (
            <div key={folder.id || 'root'} className="flex items-center gap-2">
              {index > 0 && <ChevronRight className="w-4 h-4 text-gray-400" />}
              <button
                onClick={() => navigateToFolder(folder.id)}
                className={`${
                  index === getCurrentFolderPath().length - 1
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {folder.name}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Files Grid */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Year</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Display</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Date Added</th>
                <th className="px-6 py-3 text-right text-xs text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {getFilteredAndSortedFiles().map((file) => (
                <tr key={file.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {file.type === 'folder' ? (
                        <Folder className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                      ) : (
                        <FileText className="w-5 h-5 text-blue-500 flex-shrink-0" />
                      )}
                      <button
                        onClick={() => file.type === 'folder' ? openFolder(file.id) : null}
                        className={`text-gray-900 text-left ${
                          file.type === 'folder' ? 'hover:text-blue-600' : ''
                        }`}
                      >
                        {file.name}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 capitalize">{file.type}</td>
                  <td className="px-6 py-4">
                    {file.category && (
                      <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(file.category)}`}>
                        {file.category}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{file.yearPublished || '-'}</td>
                  <td className="px-6 py-4">
                    {file.type === 'file' && (
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        file.displayOnLanding 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {file.displayOnLanding ? 'Public' : 'Private'}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{file.dateAdded}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() => setShowContextMenu(showContextMenu === file.id ? null : file.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <MoreVertical className="w-4 h-4 text-gray-600" />
                      </button>

                      {showContextMenu === file.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                          {file.type === 'file' && (
                            <>
                              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                <Eye className="w-4 h-4" />
                                View File
                              </button>
                              <button
                                onClick={() => handleToggleDisplay(file.id)}
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                              >
                                <Monitor className="w-4 h-4" />
                                {file.displayOnLanding ? 'Remove from Landing' : 'Display on Landing'}
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => {
                              setSelectedFileId(file.id);
                              setRenameValue(file.name);
                              setShowRenameModal(true);
                              setShowContextMenu(null);
                            }}
                            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                          >
                            <Edit2 className="w-4 h-4" />
                            Rename
                          </button>
                          <button
                            onClick={() => {
                              setSelectedFileId(file.id);
                              setShowMoveModal(true);
                              setShowContextMenu(null);
                            }}
                            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                          >
                            <Move className="w-4 h-4" />
                            Move
                          </button>
                          <button
                            onClick={() => handleDelete(file.id)}
                            className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {getFilteredAndSortedFiles().length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No files or folders found</p>
            </div>
          )}
        </div>
      </div>

      {/* Add File Modal */}
      {showAddFileModal && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-gray-900 mb-4">Add New File</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">File Name</label>
                <input
                  type="text"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Patent Document.pdf"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Category</label>
                <select
                  value={newFileCategory}
                  onChange={(e) => setNewFileCategory(e.target.value as any)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Patent">Patent</option>
                  <option value="Trademark">Trademark</option>
                  <option value="Copyright">Copyright</option>
                  <option value="Utility Model">Utility Model</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Year Published</label>
                <input
                  type="number"
                  value={newFileYear}
                  onChange={(e) => setNewFileYear(parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="2000"
                  max="2100"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAddFile}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add File
              </button>
              <button
                onClick={() => {
                  setShowAddFileModal(false);
                  setNewFileName('');
                }}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Folder Modal */}
      {showAddFolderModal && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-gray-900 mb-4">Create New Folder</h3>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Folder Name</label>
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 2024 Patents"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAddFolder}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create Folder
              </button>
              <button
                onClick={() => {
                  setShowAddFolderModal(false);
                  setNewFolderName('');
                }}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rename Modal */}
      {showRenameModal && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-gray-900 mb-4">Rename</h3>
            <div>
              <label className="block text-sm text-gray-700 mb-2">New Name</label>
              <input
                type="text"
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleRename}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Rename
              </button>
              <button
                onClick={() => {
                  setShowRenameModal(false);
                  setRenameValue('');
                  setSelectedFileId(null);
                }}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Move Modal */}
      {showMoveModal && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-gray-900 mb-4">Move to Folder</h3>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Select Destination</label>
              <select
                value={moveToFolderId || ''}
                onChange={(e) => setMoveToFolderId(e.target.value || null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Root</option>
                {allFolders.map(folder => (
                  <option key={folder.id} value={folder.id}>{folder.name}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleMove}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Move
              </button>
              <button
                onClick={() => {
                  setShowMoveModal(false);
                  setMoveToFolderId(null);
                  setSelectedFileId(null);
                }}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}