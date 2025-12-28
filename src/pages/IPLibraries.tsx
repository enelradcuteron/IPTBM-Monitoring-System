import { useState, useEffect } from 'react';
import { 
  Folder, 
  FolderOpen, 
  FileText, 
  Download, 
  ChevronRight, 
  ChevronDown,
  Search,
  Eye
} from 'lucide-react';
import { archiveDataManager, ArchiveFile } from '../utils/archiveData';

interface FileItem {
  id: string;
  name: string;
  type: 'file';
  fileType: 'pdf' | 'docx' | 'xlsx';
  size: string;
  dateAdded: string;
}

interface FolderItem {
  id: string;
  name: string;
  type: 'folder';
  children: (FileItem | FolderItem)[];
}

type LibraryItem = FileItem | FolderItem;

export function IPLibraries() {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [libraryData, setLibraryData] = useState<FolderItem[]>([]);

  // Build library structure from archive data
  useEffect(() => {
    const buildLibraryStructure = (): FolderItem[] => {
      const archiveFiles = archiveDataManager.getAll();
      
      // Get the 4 main category folders
      const mainCategories = archiveFiles.filter(
        f => f.type === 'folder' && f.parentId === null
      );

      const buildTree = (parentId: string): (FileItem | FolderItem)[] => {
        const children = archiveFiles.filter(f => f.parentId === parentId);
        
        return children.map(child => {
          if (child.type === 'folder') {
            return {
              id: child.id,
              name: child.name,
              type: 'folder' as const,
              children: buildTree(child.id)
            };
          } else {
            return {
              id: child.id,
              name: child.name,
              type: 'file' as const,
              fileType: (child.fileType || 'pdf') as 'pdf' | 'docx' | 'xlsx',
              size: child.size || '1.0 MB',
              dateAdded: child.dateAdded
            };
          }
        });
      };

      return mainCategories.map(category => ({
        id: category.id,
        name: category.name,
        type: 'folder' as const,
        children: buildTree(category.id)
      }));
    };

    setLibraryData(buildLibraryStructure());
  }, []);

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const getFileIcon = (fileType: string) => {
    return <FileText className="w-5 h-5 text-blue-600" />;
  };

  const renderItem = (item: LibraryItem, level: number = 0) => {
    if (item.type === 'folder') {
      const isExpanded = expandedFolders.has(item.id);
      const paddingLeft = level * 24;

      return (
        <div key={item.id}>
          <button
            onClick={() => toggleFolder(item.id)}
            className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
            style={{ paddingLeft: `${paddingLeft + 16}px` }}
          >
            {isExpanded ? (
              <ChevronDown className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-600" />
            )}
            {isExpanded ? (
              <FolderOpen className="w-5 h-5 text-blue-600" />
            ) : (
              <Folder className="w-5 h-5 text-blue-600" />
            )}
            <span className="text-gray-900">{item.name}</span>
            <span className="text-sm text-gray-500 ml-auto">
              ({item.children.length} items)
            </span>
          </button>
          {isExpanded && (
            <div>
              {item.children.map((child) => renderItem(child, level + 1))}
            </div>
          )}
        </div>
      );
    } else {
      const paddingLeft = level * 24;
      return (
        <button
          key={item.id}
          onClick={() => setSelectedFile(item)}
          className="w-full flex items-center gap-2 px-4 py-3 hover:bg-blue-50 transition-colors text-left border-l-2 border-transparent hover:border-blue-600"
          style={{ paddingLeft: `${paddingLeft + 16}px` }}
        >
          <div className="w-5 h-5" /> {/* Spacer for alignment */}
          {getFileIcon(item.fileType)}
          <span className="text-gray-900 flex-1">{item.name}</span>
          <span className="text-sm text-gray-500">{item.size}</span>
        </button>
      );
    }
  };

  const filterItems = (items: LibraryItem[]): LibraryItem[] => {
    if (!searchTerm) return items;

    return items.reduce((acc: LibraryItem[], item) => {
      if (item.type === 'folder') {
        const filteredChildren = filterItems(item.children);
        if (filteredChildren.length > 0 || item.name.toLowerCase().includes(searchTerm.toLowerCase())) {
          acc.push({ ...item, children: filteredChildren });
        }
      } else if (item.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        acc.push(item);
      }
      return acc;
    }, []);
  };

  const filteredData = filterItems(libraryData);

  // Count totals
  const countItems = (items: LibraryItem[]): { folders: number; files: number } => {
    let folders = 0;
    let files = 0;

    items.forEach(item => {
      if (item.type === 'folder') {
        folders++;
        const childCounts = countItems(item.children);
        folders += childCounts.folders;
        files += childCounts.files;
      } else {
        files++;
      }
    });

    return { folders, files };
  };

  const totalCounts = countItems(libraryData);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-white mb-3">IP Library</h1>
          <p className="text-xl text-blue-100">
            Browse and access all intellectual properties stored in the IPTBM system
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search files and folders..."
            />
          </div>
        </div>

        {/* Libraries Tree */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
            <h2 className="text-gray-900">IP Document Library</h2>
            <p className="text-sm text-gray-600 mt-1">
              Organized into 4 main categories: Patent, Trademark, Copyright, and Utility Model
            </p>
          </div>

          <div className="divide-y divide-gray-200">
            {filteredData.length > 0 ? (
              filteredData.map((item) => renderItem(item))
            ) : (
              <div className="p-12 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No files or folders found matching your search.</p>
              </div>
            )}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Folder className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl text-gray-900">4</p>
                <p className="text-sm text-gray-600">Main Categories</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <FolderOpen className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl text-gray-900">{totalCounts.folders}</p>
                <p className="text-sm text-gray-600">Subcategories</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl text-gray-900">{totalCounts.files}</p>
                <p className="text-sm text-gray-600">Total Documents</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* File Preview Modal */}
      {selectedFile && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-gray-900">File Details</h2>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  {getFileIcon(selectedFile.fileType)}
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-2">{selectedFile.name}</h3>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-600">
                      <strong>Type:</strong> {selectedFile.fileType.toUpperCase()}
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Size:</strong> {selectedFile.size}
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Added:</strong> {selectedFile.dateAdded}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  This is a protected IP document available for public viewing. You can download this file for reference purposes.
                </p>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  Download File
                </button>
                <button className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <Eye className="w-5 h-5" />
                  Preview
                </button>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200">
              <button
                onClick={() => setSelectedFile(null)}
                className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}