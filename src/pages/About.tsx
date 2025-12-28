import { Target, Users, Award, TrendingUp } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-white mb-4">About IPTBM</h1>
          <p className="text-xl text-blue-100">
            Intellectual Property Technology and Business Management Office
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h2 className="text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed max-w-3xl">
            The IPTBM Office is dedicated to fostering innovation and protecting intellectual property within our university community. We provide comprehensive support for researchers, faculty, and students in managing, protecting, and commercializing their intellectual creations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Our Vision</h3>
            <p className="text-sm text-gray-600">
              To be a leading center for intellectual property management and innovation commercialization
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Community</h3>
            <p className="text-sm text-gray-600">
              Supporting over 500+ researchers and innovators across all departments
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Protected IPs</h3>
            <p className="text-sm text-gray-600">
              Over 200 patents, copyrights, and trademarks registered and protected
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Impact</h3>
            <p className="text-sm text-gray-600">
              Facilitating innovation that generates social and economic value
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-12">
          <h2 className="text-gray-900 mb-6">What We Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-gray-900 mb-3">IP Protection Services</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Patent application assistance and filing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Copyright registration for academic works</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Trademark protection for university brands</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Utility model registration support</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-900 mb-3">Support & Guidance</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>IP consultation and strategy development</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Technology transfer and commercialization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Licensing agreement negotiation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>IP education and training programs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-8">
          <h2 className="text-gray-900 mb-4">Our Commitment</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We are committed to creating an environment that encourages innovation while ensuring that intellectual property rights are properly protected and managed. Our team works diligently to:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span>Protect the rights of inventors and creators within our university</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span>Facilitate the transfer of university research to practical applications</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span>Generate revenue to support further research and innovation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span>Contribute to economic development and societal benefit</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
