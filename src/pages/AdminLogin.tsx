import { useState } from 'react';
import { Lock, Mail, Eye, EyeOff, ArrowLeft, User } from 'lucide-react';
import campusBackground from 'figma:asset/b6e34f50ec3264807d3c222b851a136825bf7bda.png';
import securityIllustration from 'figma:asset/9b5df1d0155b29a59d425bd5fe4229b1334f0b98.png';

interface AdminLoginProps {
  onLogin: (email: string) => void;
  onBack: () => void;
}

export function AdminLogin({ onLogin, onBack }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email);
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
        onClick={onBack}
        className="absolute top-6 left-6 flex items-center gap-2 text-white hover:text-blue-200 transition-colors z-10"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm">Back to home</span>
      </button>

      {/* Login Card */}
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-gray-900 mb-0 font-bold" style={{ fontFamily: 'Inter, sans-serif', fontSize: '30px', lineHeight: '1' }}>Admin Login</h1>
          <p className="text-gray-500 mt-1" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '12px' }}>IPTBM Monitoring System</p>
        </div>

        {/* Login Form - Centered with max width */}
        <div className="max-w-md mx-auto">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">Admin Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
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

            {/* Password Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">Password</label>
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

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-blue-900 text-white py-2.5 rounded-lg hover:bg-blue-800 transition-colors text-sm font-medium"
            >
              Login to Admin Panel
            </button>

            {/* Forgot Password */}
            <div className="text-right">
              <button 
                type="button" 
                className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          </form>

          {/* Administrator Access Warning */}
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-xs text-yellow-900">
              <strong>Administrator Access Only:</strong> This login is restricted to authorized IPTBM staff members. Unauthorized access is prohibited.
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