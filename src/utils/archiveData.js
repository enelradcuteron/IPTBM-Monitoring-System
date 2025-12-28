// Centralized archive data management
// This serves as the single source of truth for the admin archive system

// Initial archive structure with the 4 main folders
const initialArchiveData = [
  // Main Category Folders
  {
    id: 'main-patent',
    name: 'Patent',
    type: 'folder',
    displayOnLanding: false,
    parentId: null,
    dateAdded: '2024-01-01',
  },
  {
    id: 'main-trademark',
    name: 'Trademark',
    type: 'folder',
    displayOnLanding: false,
    parentId: null,
    dateAdded: '2024-01-01',
  },
  {
    id: 'main-copyright',
    name: 'Copyright',
    type: 'folder',
    displayOnLanding: false,
    parentId: null,
    dateAdded: '2024-01-01',
  },
  {
    id: 'main-utility-model',
    name: 'Utility Model',
    type: 'folder',
    displayOnLanding: false,
    parentId: null,
    dateAdded: '2024-01-01',
  },
  
  // Sample subfolders and files under Patent
  {
    id: 'patent-ai',
    name: 'Artificial Intelligence',
    type: 'folder',
    displayOnLanding: false,
    parentId: 'main-patent',
    dateAdded: '2024-02-01',
  },
  {
    id: 'patent-ai-1',
    name: 'AI_Image_Recognition_Patent.pdf',
    type: 'file',
    category: 'Patent',
    yearPublished: 2024,
    displayOnLanding: true,
    parentId: 'patent-ai',
    dateAdded: '2024-12-05',
    size: '2.4 MB',
    fileType: 'pdf',
  },
  {
    id: 'patent-ai-2',
    name: 'Machine_Learning_Algorithm.pdf',
    type: 'file',
    category: 'Patent',
    yearPublished: 2024,
    displayOnLanding: true,
    parentId: 'patent-ai',
    dateAdded: '2024-11-28',
    size: '1.8 MB',
    fileType: 'pdf',
  },
  {
    id: 'patent-iot',
    name: 'Internet of Things',
    type: 'folder',
    displayOnLanding: false,
    parentId: 'main-patent',
    dateAdded: '2024-02-01',
  },
  {
    id: 'patent-iot-1',
    name: 'IoT_Security_Protocol.pdf',
    type: 'file',
    category: 'Patent',
    yearPublished: 2024,
    displayOnLanding: true,
    parentId: 'patent-iot',
    dateAdded: '2024-11-20',
    size: '3.1 MB',
    fileType: 'pdf',
  },
  
  // Sample subfolders and files under Trademark
  {
    id: 'trademark-logos',
    name: 'Logos and Symbols',
    type: 'folder',
    displayOnLanding: false,
    parentId: 'main-trademark',
    dateAdded: '2024-02-01',
  },
  {
    id: 'trademark-logos-1',
    name: 'University_Logo_Registration.pdf',
    type: 'file',
    category: 'Trademark',
    yearPublished: 2024,
    displayOnLanding: true,
    parentId: 'trademark-logos',
    dateAdded: '2024-11-28',
    size: '1.5 MB',
    fileType: 'pdf',
  },
  
  // Sample subfolders and files under Copyright
  {
    id: 'copyright-software',
    name: 'Software and Applications',
    type: 'folder',
    displayOnLanding: false,
    parentId: 'main-copyright',
    dateAdded: '2024-02-01',
  },
  {
    id: 'copyright-software-1',
    name: 'Educational_Platform_Copyright.pdf',
    type: 'file',
    category: 'Copyright',
    yearPublished: 2024,
    displayOnLanding: true,
    parentId: 'copyright-software',
    dateAdded: '2024-10-30',
    size: '1.2 MB',
    fileType: 'pdf',
  },
  
  // Sample subfolders and files under Utility Model
  {
    id: 'utility-env',
    name: 'Environmental Solutions',
    type: 'folder',
    displayOnLanding: false,
    parentId: 'main-utility-model',
    dateAdded: '2024-02-01',
  },
  {
    id: 'utility-env-1',
    name: 'Water_Filtration_Device.pdf',
    type: 'file',
    category: 'Utility Model',
    yearPublished: 2024,
    displayOnLanding: true,
    parentId: 'utility-env',
    dateAdded: '2024-11-10',
    size: '2.1 MB',
    fileType: 'pdf',
  },
];

// In-memory storage (in a real app, this would be in a database)
let archiveData = [...initialArchiveData];

// Archive data management functions
export const archiveDataManager = {
  // Get all archive files
  getAll: () => {
    return [...archiveData];
  },

  // Get files by parent ID
  getByParentId: (parentId) => {
    return archiveData.filter(file => file.parentId === parentId);
  },

  // Get a specific file by ID
  getById: (id) => {
    return archiveData.find(file => file.id === id);
  },

  // Add a new file or folder
  add: (file) => {
    archiveData.push(file);
  },

  // Update a file or folder
  update: (id, updates) => {
    archiveData = archiveData.map(file =>
      file.id === id ? { ...file, ...updates } : file
    );
  },

  // Delete a file or folder (and all children)
  delete: (id) => {
    const deleteRecursive = (fileId) => {
      const children = archiveData.filter(f => f.parentId === fileId);
      children.forEach(child => deleteRecursive(child.id));
      archiveData = archiveData.filter(f => f.id !== fileId);
    };
    deleteRecursive(id);
  },

  // Get all files marked for display on landing page
  getPublicFiles: () => {
    return archiveData.filter(file => file.type === 'file' && file.displayOnLanding);
  },

  // Get the main category folders
  getMainCategories: () => {
    return archiveData.filter(file => 
      file.type === 'folder' && 
      file.parentId === null
    );
  },

  // Reset to initial data (for testing/demo purposes)
  reset: () => {
    archiveData = [...initialArchiveData];
  },
};
