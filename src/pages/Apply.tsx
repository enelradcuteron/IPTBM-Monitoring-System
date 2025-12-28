import { FileText, Copyright, Award, Lightbulb } from 'lucide-react';

interface ApplyProps {
  onSelectType: (type: 'patent' | 'copyright' | 'trademark' | 'utility-model') => void;
}

export function Apply({ onSelectType }: ApplyProps) {
  const applicationTypes = [
    {
      id: 'patent' as const,
      title: 'Patent Application',
      icon: Lightbulb,
      description: 'Protect your invention, process, or technical innovation',
      color: 'blue',
    },
    {
      id: 'copyright' as const,
      title: 'Copyright Application',
      icon: Copyright,
      description: 'Register original works of authorship including literary, artistic, or educational materials',
      color: 'purple',
    },
    {
      id: 'trademark' as const,
      title: 'Trademark Application',
      icon: Award,
      description: 'Protect your brand name, logo, or distinctive sign',
      color: 'green',
    },
    {
      id: 'utility-model' as const,
      title: 'Utility Model Application',
      icon: FileText,
      description: 'Register functional innovations and practical improvements',
      color: 'orange',
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-50 text-blue-600 border-blue-200 hover:border-blue-400';
      case 'purple':
        return 'bg-purple-50 text-purple-600 border-purple-200 hover:border-purple-400';
      case 'green':
        return 'bg-green-50 text-green-600 border-green-200 hover:border-green-400';
      case 'orange':
        return 'bg-orange-50 text-orange-600 border-orange-200 hover:border-orange-400';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-400';
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-gray-900 mb-4">Apply for IP Protection</h1>
          <p className="text-gray-600">
            Choose the type of intellectual property you want to register
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {applicationTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => onSelectType(type.id)}
                className={`bg-white rounded-xl border-2 p-8 text-left transition-all hover:shadow-lg ${getColorClasses(type.color)}`}
              >
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 ${
                  type.color === 'blue' ? 'bg-blue-100' :
                  type.color === 'purple' ? 'bg-purple-100' :
                  type.color === 'green' ? 'bg-green-100' :
                  'bg-orange-100'
                }`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h2 className="text-gray-900 mb-2">{type.title}</h2>
                <p className="text-gray-600">{type.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-12 bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h3 className="text-gray-900 mb-3">Before You Apply</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span>Ensure your work is original and meets the criteria for IP protection</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span>Prepare all necessary documentation and supporting materials</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span>Review your application carefully before submission</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span>Applications typically take 2-4 weeks for initial review</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
