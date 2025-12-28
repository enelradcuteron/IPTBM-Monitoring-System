import { useState } from 'react';
import { PublicLayout } from './components/PublicLayout';
import { Landing } from './pages/Landing';
import { IPDetails } from './pages/IPDetails';
import { IPCategory } from './pages/IPCategory';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { AdminLogin } from './pages/AdminLogin';
import { Dashboard } from './pages/Dashboard';
import { ReviewApplications } from './pages/ReviewApplications';
import { TrackStatus } from './pages/TrackStatus';
import { Notifications } from './pages/Notifications';
import { AdminSettings } from './pages/AdminSettings';
import { NewsfeedManagement } from './pages/NewsfeedManagement';
import { ArchiveSystem } from './pages/ArchiveSystem';
import { IPArchive } from './pages/IPArchive';
import { ProjectTracking } from './pages/ProjectTracking';
import { AlertsDeadlines } from './pages/AlertsDeadlines';
import { ReportsAnalytics } from './pages/ReportsAnalytics';
import { Sidebar } from './components/Sidebar';
import { ApplicationForm } from './pages/ApplicationForm';
import { ApplicantLogin } from './pages/ApplicantLogin';
import { ApplicantDashboard } from './pages/ApplicantDashboard';

type PublicPage = 'landing' | 'ip-details' | 'about' | 'contact' | 'admin-login' | 'application-form' | 'ip-category' | 'applicant-login';
type AdminPage = 'dashboard' | 'review' | 'track' | 'notifications' | 'settings' | 'newsfeed' | 'archive' | 'projects' | 'alerts' | 'reports';
type ApplicantPage = 'applicant-dashboard';
type Page = PublicPage | AdminPage | ApplicantPage;

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminName, setAdminName] = useState('');
  const [isApplicantLoggedIn, setIsApplicantLoggedIn] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [selectedIPId, setSelectedIPId] = useState<number | null>(null);
  const [selectedApplicationType, setSelectedApplicationType] = useState<'patent' | 'copyright' | 'trademark' | 'utility-model' | null>(null);

  const handleAdminLogin = (email: string) => {
    setIsAdminLoggedIn(true);
    setAdminName(email.split('@')[0]);
    setCurrentPage('dashboard');
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setCurrentPage('landing');
    setAdminName('');
  };

  const handleApplicantLogin = (email: string, name: string) => {
    setIsApplicantLoggedIn(true);
    setApplicantEmail(email);
    setApplicantName(name);
    setCurrentPage('applicant-dashboard');
  };

  const handleApplicantLogout = () => {
    setIsApplicantLoggedIn(false);
    setApplicantEmail('');
    setApplicantName('');
    setCurrentPage('landing');
  };

  const handleViewIPDetails = (ipId: number) => {
    setSelectedIPId(ipId);
    setCurrentPage('ip-details');
  };

  const handleApplyClick = (type: 'patent' | 'copyright' | 'trademark' | 'utility-model') => {
    // No login required - proceed directly to application form
    setSelectedApplicationType(type);
    setCurrentPage('application-form');
  };

  const handleNavigateToPublic = (page: PublicPage) => {
    setCurrentPage(page);
  };

  const renderPublicPage = () => {
    switch (currentPage) {
      case 'landing':
        return <Landing onViewDetails={handleViewIPDetails} onNavigate={handleNavigateToPublic} />;
      case 'ip-details':
        return <IPDetails ipId={selectedIPId} onBack={() => setCurrentPage('landing')} />;
      case 'ip-category':
        return <IPCategory onSelectCategory={handleApplyClick} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'admin-login':
        return <AdminLogin onLogin={handleAdminLogin} onBack={() => setCurrentPage('landing')} />;
      case 'applicant-login':
        return (
          <ApplicantLogin 
            onLogin={(email, name) => {
              handleApplicantLogin(email, name);
              // After login, proceed to application form if type was selected
              if (selectedApplicationType) {
                setCurrentPage('application-form');
              }
            }}
            onCancel={() => setCurrentPage('landing')}
          />
        );
      case 'application-form':
        return <ApplicationForm applicationType={selectedApplicationType!} onBack={() => setCurrentPage('landing')} />;
      default:
        return <Landing onViewDetails={handleViewIPDetails} onNavigate={handleNavigateToPublic} />;
    }
  };

  const renderAdminPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard userName={adminName} userRole="admin" onNavigate={setCurrentPage as any} />;
      case 'review':
        return <ReviewApplications />;
      case 'track':
        return <TrackStatus />;
      case 'notifications':
        return <Notifications />;
      case 'settings':
        return <AdminSettings />;
      case 'newsfeed':
        return <NewsfeedManagement />;
      case 'archive':
        return <ArchiveSystem />;
      case 'projects':
        return <ProjectTracking />;
      case 'alerts':
        return <AlertsDeadlines />;
      case 'reports':
        return <ReportsAnalytics />;
      default:
        return <Dashboard userName={adminName} userRole="admin" onNavigate={setCurrentPage as any} />;
    }
  };

  const renderApplicantPage = () => {
    return (
      <ApplicantDashboard 
        applicantName={applicantName}
        applicantEmail={applicantEmail}
        onLogout={handleApplicantLogout}
        onApplyNew={() => setCurrentPage('ip-category')}
      />
    );
  };

  // Admin view
  if (isAdminLoggedIn) {
    return (
      <>
        <div className="flex h-screen bg-gray-50">
          <Sidebar 
            currentPage={currentPage} 
            onNavigate={setCurrentPage as any}
            userRole="admin"
            onLogout={handleAdminLogout}
          />
          <main className="flex-1 overflow-y-auto">
            {renderAdminPage()}
          </main>
        </div>
      </>
    );
  }

  // Applicant view
  if (isApplicantLoggedIn) {
    // If applicant wants to apply for new IP, show the application form within public layout
    if (currentPage === 'ip-category' || currentPage === 'application-form') {
      return (
        <>
          <PublicLayout 
            currentPage={currentPage} 
            onNavigate={handleNavigateToPublic}
            onApplyClick={handleApplyClick}
            isApplicantLoggedIn={isApplicantLoggedIn}
            applicantName={applicantName}
            onApplicantLogout={handleApplicantLogout}
          >
            {renderPublicPage()}
          </PublicLayout>
        </>
      );
    }
    
    // Otherwise show applicant dashboard
    return (
      <>
        {renderApplicantPage()}
      </>
    );
  }

  // Public view (including applicant login and application forms)
  return (
    <>
      <PublicLayout 
        currentPage={currentPage} 
        onNavigate={handleNavigateToPublic}
        onApplyClick={handleApplyClick}
        isApplicantLoggedIn={isApplicantLoggedIn}
        applicantName={applicantName}
        onApplicantLogout={handleApplicantLogout}
      >
        {renderPublicPage()}
      </PublicLayout>
    </>
  );
}