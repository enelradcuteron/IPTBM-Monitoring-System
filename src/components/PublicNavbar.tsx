import { useState, useRef, useEffect } from 'react';
import { ChevronDown, User, LogOut } from 'lucide-react';
import logoImage from 'figma:asset/9b5df1d0155b29a59d425bd5fe4229b1334f0b98.png';

type PublicPage = 'landing' | 'ip-details' | 'about' | 'contact' | 'admin-login' | 'application-form' | 'ip-category' | 'applicant-login';

interface PublicNavbarProps {
  currentPage: PublicPage | string;
  onNavigate: (page: PublicPage) => void;
  onApplyClick: (type: 'patent' | 'copyright' | 'trademark' | 'utility-model') => void;
  isApplicantLoggedIn?: boolean;
  applicantName?: string;
  onApplicantLogout?: () => void;
}

export function PublicNavbar({ 
  currentPage, 
  onNavigate, 
  onApplyClick, 
  isApplicantLoggedIn = false,
  applicantName = '',
  onApplicantLogout
}: PublicNavbarProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button onClick={() => onNavigate('landing')} className="flex items-center gap-2">
              <img src={logoImage} alt="IPTBM Logo" className="w-8 h-8" />
              <h2 className="text-blue-600">IPTBM</h2>
            </button>

            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => onNavigate('landing')}
                className={`text-sm transition-colors ${
                  currentPage === 'landing' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Home
              </button>

              <button
                onClick={() => onNavigate('ip-category')}
                className={`text-sm transition-colors ${
                  currentPage === 'ip-category' || currentPage === 'application-form' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                IP Category
              </button>

              <button
                onClick={() => onNavigate('about')}
                className={`text-sm transition-colors ${
                  currentPage === 'about' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                About IPTBM
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className={`text-sm transition-colors ${
                  currentPage === 'contact' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Contact
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isApplicantLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm">{applicantName}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                    <button
                      onClick={() => {
                        onApplicantLogout?.();
                        setShowUserMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={() => onNavigate('applicant-login')}
                  className="px-4 py-2 border border-blue-600 text-blue-600 text-sm rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Applicant Login
                </button>
                <button
                  onClick={() => onNavigate('admin-login')}
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Admin Login
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}