import { ReactNode } from 'react';
import { PublicNavbar } from './PublicNavbar';

type PublicPage = 'landing' | 'ip-details' | 'about' | 'contact' | 'admin-login' | 'application-form' | 'ip-category' | 'applicant-login';

interface PublicLayoutProps {
  children: ReactNode;
  currentPage: PublicPage | string;
  onNavigate: (page: PublicPage) => void;
  onApplyClick: (type: 'patent' | 'copyright' | 'trademark' | 'utility-model') => void;
  isApplicantLoggedIn?: boolean;
  applicantName?: string;
  onApplicantLogout?: () => void;
}

export function PublicLayout({ 
  children, 
  currentPage, 
  onNavigate, 
  onApplyClick,
  isApplicantLoggedIn = false,
  applicantName = '',
  onApplicantLogout
}: PublicLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <PublicNavbar 
        currentPage={currentPage} 
        onNavigate={onNavigate} 
        onApplyClick={onApplyClick}
        isApplicantLoggedIn={isApplicantLoggedIn}
        applicantName={applicantName}
        onApplicantLogout={onApplicantLogout}
      />
      <main>
        {children}
      </main>
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-blue-600 mb-3">IPTBM</h3>
              <p className="text-sm text-gray-600">
                Intellectual Property Technology and Business Management Office
              </p>
            </div>
            <div>
              <h4 className="text-gray-900 mb-3">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => onNavigate('landing')} className="text-sm text-gray-600 hover:text-blue-600">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('ip-category')} className="text-sm text-gray-600 hover:text-blue-600">
                    IP Category
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('about')} className="text-sm text-gray-600 hover:text-blue-600">
                    About
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 mb-3">Contact</h4>
              <p className="text-sm text-gray-600">
                Email: iptbm@university.edu<br />
                Phone: (123) 456-7890
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-500">
            &copy; 2024 IPTBM. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}