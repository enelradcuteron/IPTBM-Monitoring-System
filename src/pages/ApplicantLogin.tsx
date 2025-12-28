import { useState } from 'react';
import { Mail, Lock, User, Phone, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import campusBackground from 'figma:asset/b6e34f50ec3264807d3c222b851a136825bf7bda.png';
import securityIllustration from 'figma:asset/9b5df1d0155b29a59d425bd5fe4229b1334f0b98.png';

interface ApplicantLoginProps {
  onLogin: (email: string, name: string) => void;
  onCancel: () => void;
}

export function ApplicantLogin({ onLogin, onCancel }: ApplicantLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all required fields');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Simulate successful login
    // In production, this would validate against the generated accounts
    onLogin(email, email.split('@')[0]);
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `url(${campusBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundColor: '#1e3a8a'
      }}
    >
      {/* Darker blue overlay for better contrast */}
      <div className="absolute inset-0 bg-blue-900/50"></div>

      {/* Back to home button */}
      <button
        onClick={onCancel}
        className="absolute top-6 left-6 flex items-center gap-2 text-white hover:text-blue-200 transition-colors z-10"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm">Back to home</span>
      </button>

      {/* Login Card */}
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-gray-900 mb-0 font-bold" style={{ fontFamily: 'Inter, sans-serif', fontSize: '30px', lineHeight: '1' }}>
            Applicant Login
          </h1>
          <p className="text-gray-500 mt-1" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '12px' }}>IPTBM Monitoring System</p>
        </div>

        {/* Login Form - Centered with max width */}
        <div className="max-w-md mx-auto">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-700 mb-2">
                Username *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="Enter your username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">
                Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-900 text-white py-2.5 rounded-lg hover:bg-blue-800 transition-colors text-sm font-medium"
            >
              Login
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="w-full py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
          </form>

          {/* Note Box */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs text-blue-900">
              <strong>Note:</strong> Applicant accounts are created by the admin after your application is approved. If you don't have an account yet, please submit your application first. You will receive your login credentials after approval.
            </p>
          </div>

          {/* Security Illustration */}
          <div className="mt-8 flex items-center justify-center">
            <img src={securityIllustration} alt="Security Illustration" className="w-60 h-60" />
          </div>
        </div>
      </div>
    </div>
  );
}