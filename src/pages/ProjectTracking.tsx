import { useState } from 'react';
import {
  FolderKanban, Search, Filter, Eye, X, User, Mail, Phone,
  FileText, Copyright, Award, Lightbulb, Calendar, CheckCircle,
  AlertCircle, TrendingUp, DollarSign, Clock
} from 'lucide-react';
import { sampleProjects, Project, ProjectStage, ProjectPriority, searchProjects } from '../utils/projectData';

export function ProjectTracking() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState<ProjectStage | 'All'>('All');
  const [selectedPriority, setSelectedPriority] = useState<ProjectPriority | 'All'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [contactProject, setContactProject] = useState<Project | null>(null);
  const [updateProject, setUpdateProject] = useState<Project | null>(null);
  const [updateNotes, setUpdateNotes] = useState('');
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectDescription, setNewProjectDescription] = useState('');
  const [newProjectProponent, setNewProjectProponent] = useState('');
  const [newProjectStage, setNewProjectStage] = useState<ProjectStage>('Ideation');

  // Filter logic
  let filteredProjects = sampleProjects;

  if (searchQuery) {
    filteredProjects = searchProjects(searchQuery);
  }

  if (selectedStage !== 'All') {
    filteredProjects = filteredProjects.filter(p => p.stage === selectedStage);
  }

  if (selectedPriority !== 'All') {
    filteredProjects = filteredProjects.filter(p => p.priority === selectedPriority);
  }

  const getStageColor = (stage: ProjectStage) => {
    const colors: Record<ProjectStage, string> = {
      'Ideation': 'bg-gray-100 text-gray-700',
      'Development': 'bg-blue-100 text-blue-700',
      'Testing': 'bg-purple-100 text-purple-700',
      'Documentation': 'bg-yellow-100 text-yellow-700',
      'Ready for Filing': 'bg-green-100 text-green-700'
    };
    return colors[stage];
  };

  const getPriorityColor = (priority: ProjectPriority) => {
    const colors: Record<ProjectPriority, string> = {
      'Critical': 'bg-red-100 text-red-700 border-red-200',
      'High': 'bg-orange-100 text-orange-700 border-orange-200',
      'Medium': 'bg-blue-100 text-blue-700 border-blue-200',
      'Low': 'bg-gray-100 text-gray-700 border-gray-200'
    };
    return colors[priority];
  };

  const getReadinessColor = (readiness: number) => {
    if (readiness >= 80) return 'bg-green-500';
    if (readiness >= 50) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  const getIPTypeIcon = (type: string) => {
    switch (type) {
      case 'Patent': return <FileText className="w-4 h-4 text-blue-600" />;
      case 'Copyright': return <Copyright className="w-4 h-4 text-green-600" />;
      case 'Trademark': return <Award className="w-4 h-4 text-purple-600" />;
      case 'Utility Model': return <Lightbulb className="w-4 h-4 text-orange-600" />;
      default: return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  const stats = {
    total: sampleProjects.length,
    readyForFiling: sampleProjects.filter(p => p.readinessPercentage >= 80).length,
    requiresFollowUp: sampleProjects.filter(p => p.requiresFollowUp).length,
    highPriority: sampleProjects.filter(p => p.priority === 'High' || p.priority === 'Critical').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FolderKanban className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h1 className="text-gray-900">Project Tracking</h1>
              <p className="text-gray-600 text-sm">Monitor pre-filing IP projects and readiness</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            + Add New Project
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-sm text-purple-600 mb-1">Total Projects</div>
            <div className="text-2xl text-purple-900">{stats.total}</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-sm text-green-600 mb-1">Ready for Filing</div>
            <div className="text-2xl text-green-900">{stats.readyForFiling}</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4">
            <div className="text-sm text-orange-600 mb-1">Requires Follow-up</div>
            <div className="text-2xl text-orange-900">{stats.requiresFollowUp}</div>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <div className="text-sm text-red-600 mb-1">High Priority</div>
            <div className="text-2xl text-red-900">{stats.highPriority}</div>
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
                placeholder="Search by project code, title, proponent, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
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
                <label className="block text-sm text-gray-700 mb-2">Project Stage</label>
                <select
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value as ProjectStage | 'All')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="All">All Stages</option>
                  <option value="Ideation">Ideation</option>
                  <option value="Development">Development</option>
                  <option value="Testing">Testing</option>
                  <option value="Documentation">Documentation</option>
                  <option value="Ready for Filing">Ready for Filing</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Priority</label>
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value as ProjectPriority | 'All')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="All">All Priorities</option>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="text-gray-900">{filteredProjects.length}</span> of <span className="text-gray-900">{sampleProjects.length}</span> projects
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Project Icon */}
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  {getIPTypeIcon(project.targetIPType)}
                </div>

                {/* Project Content */}
                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-gray-600">{project.projectCode}</span>
                        <span className={`px-2 py-1 rounded text-xs ${getStageColor(project.stage)}`}>
                          {project.stage}
                        </span>
                        <span className={`px-2 py-1 rounded border text-xs ${getPriorityColor(project.priority)}`}>
                          {project.priority}
                        </span>
                        {project.requiresFollowUp && (
                          <span className="px-2 py-1 rounded bg-orange-100 text-orange-700 text-xs flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Follow-up
                          </span>
                        )}
                      </div>
                      <h3 className="text-gray-900 mb-1 truncate">{project.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
                    </div>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="ml-4 text-purple-600 hover:text-purple-700 text-sm flex items-center gap-1 whitespace-nowrap"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                  </div>

                  {/* Proponent & Department */}
                  <div className="flex items-center gap-4 mb-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <User className="w-4 h-4" />
                      {project.proponents[0].name}
                      {project.proponents.length > 1 && ` +${project.proponents.length - 1}`}
                    </div>
                    <div className="text-gray-500">•</div>
                    <div className="text-gray-600">{project.department}</div>
                    <div className="text-gray-500">•</div>
                    <div className="flex items-center gap-1 text-gray-600">
                      {getIPTypeIcon(project.targetIPType)}
                      {project.targetIPType}
                    </div>
                  </div>

                  {/* Readiness Progress */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Readiness</span>
                      <span className="text-sm text-gray-900">{project.readinessPercentage}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getReadinessColor(project.readinessPercentage)} transition-all`}
                        style={{ width: `${project.readinessPercentage}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Requirements Checklist */}
                  <div className="flex items-center gap-3 text-xs mb-3">
                    <div className={`flex items-center gap-1 ${project.requirements.technicalDocumentation ? 'text-green-600' : 'text-gray-400'}`}>
                      <CheckCircle className="w-3 h-3" />
                      Tech Docs
                    </div>
                    <div className={`flex items-center gap-1 ${project.requirements.priorArtSearch ? 'text-green-600' : 'text-gray-400'}`}>
                      <CheckCircle className="w-3 h-3" />
                      Prior Art
                    </div>
                    <div className={`flex items-center gap-1 ${project.requirements.budgetApproval ? 'text-green-600' : 'text-gray-400'}`}>
                      <CheckCircle className="w-3 h-3" />
                      Budget
                    </div>
                    <div className={`flex items-center gap-1 ${project.requirements.proponentConsent ? 'text-green-600' : 'text-gray-400'}`}>
                      <CheckCircle className="w-3 h-3" />
                      Consent
                    </div>
                    <div className={`flex items-center gap-1 ${project.requirements.idCopies ? 'text-green-600' : 'text-gray-400'}`}>
                      <CheckCircle className="w-3 h-3" />
                      IDs
                    </div>
                  </div>

                  {/* Footer Info */}
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Started: {project.startDate}
                    </div>
                    {project.expectedFilingDate && (
                      <>
                        <div>•</div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Target Filing: {project.expectedFilingDate}
                        </div>
                      </>
                    )}
                    {project.estimatedFilingCost && (
                      <>
                        <div>•</div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          ₱{project.estimatedFilingCost.toLocaleString()}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  {getIPTypeIcon(selectedProject.targetIPType)}
                </div>
                <div>
                  <h2 className="text-gray-900">{selectedProject.projectCode}</h2>
                  <p className="text-sm text-gray-600">{selectedProject.targetIPType} Project</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div>
                <h3 className="text-gray-900 mb-4">Project Information</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Title</div>
                    <div className="text-sm text-gray-900">{selectedProject.title}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Description</div>
                    <div className="text-sm text-gray-900">{selectedProject.description}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Department</div>
                      <div className="text-sm text-gray-900">{selectedProject.department}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Target IP Type</div>
                      <div className="text-sm text-gray-900">{selectedProject.targetIPType}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Stage</div>
                      <span className={`inline-block px-2 py-1 rounded text-xs ${getStageColor(selectedProject.stage)}`}>
                        {selectedProject.stage}
                      </span>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Priority</div>
                      <span className={`inline-block px-2 py-1 rounded border text-xs ${getPriorityColor(selectedProject.priority)}`}>
                        {selectedProject.priority}
                      </span>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Willingness</div>
                      <div className="text-sm text-gray-900">{selectedProject.willingnessToFile}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Readiness */}
              <div>
                <h3 className="text-gray-900 mb-4">Project Readiness</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-700">Overall Readiness</span>
                    <span className="text-2xl text-gray-900">{selectedProject.readinessPercentage}%</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-4">
                    <div
                      className={`h-full ${getReadinessColor(selectedProject.readinessPercentage)}`}
                      style={{ width: `${selectedProject.readinessPercentage}%` }}
                    ></div>
                  </div>

                  <div className="space-y-2">
                    {Object.entries(selectedProject.requirements).map(([key, completed]) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        {completed ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-gray-300" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Proponents */}
              <div>
                <h3 className="text-gray-900 mb-4">Project Proponents</h3>
                <div className="space-y-3">
                  {selectedProject.proponents.map((proponent, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-900 mb-2">{proponent.name}</div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                        <div className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {proponent.email}
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {proponent.phone}
                        </div>
                        <div>{proponent.role}</div>
                        <div>{proponent.department}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <h3 className="text-gray-900 mb-4">Timeline</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Start Date</span>
                    <span className="text-sm text-gray-900">{selectedProject.startDate}</span>
                  </div>
                  {selectedProject.expectedFilingDate && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Expected Filing</span>
                      <span className="text-sm text-gray-900">{selectedProject.expectedFilingDate}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Last Contact</span>
                    <span className="text-sm text-gray-900">{selectedProject.lastContactDate}</span>
                  </div>
                </div>
              </div>

              {/* Funding */}
              {selectedProject.estimatedFilingCost && (
                <div>
                  <h3 className="text-gray-900 mb-4">Funding</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Estimated Filing Cost</span>
                      <span className="text-sm text-gray-900">₱{selectedProject.estimatedFilingCost.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Funding Status</span>
                      <span className={`text-sm ${selectedProject.fundingSecured ? 'text-green-700' : 'text-red-700'}`}>
                        {selectedProject.fundingSecured ? 'Secured' : 'Not Secured'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Follow-up Notes */}
              {selectedProject.followUpNotes.length > 0 && (
                <div>
                  <h3 className="text-gray-900 mb-4">Follow-up Notes</h3>
                  <div className="space-y-2">
                    {selectedProject.followUpNotes.map((note, index) => (
                      <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <div className="text-sm text-yellow-900">{note}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                  Contact Proponent
                </button>
                <button className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Update Progress
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}