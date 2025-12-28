import { FileText, Copyright, Tag, Lightbulb } from 'lucide-react';

interface IPCategoryProps {
  onSelectCategory: (type: 'patent' | 'copyright' | 'trademark' | 'utility-model') => void;
}

export function IPCategory({ onSelectCategory }: IPCategoryProps) {
  const categories = [
    {
      type: 'patent' as const,
      title: 'Patent',
      icon: Lightbulb,
      description: 'Protect your inventions and innovations with exclusive rights for a specified period.',
      color: 'blue',
    },
    {
      type: 'copyright' as const,
      title: 'Copyright',
      icon: Copyright,
      description: 'Protect original works of authorship including literary, artistic, and other intellectual works.',
      color: 'purple',
    },
    {
      type: 'trademark' as const,
      title: 'Trademark',
      icon: Tag,
      description: 'Protect words, phrases, symbols, or designs that identify and distinguish your brand.',
      color: 'green',
    },
    {
      type: 'utility-model' as const,
      title: 'Utility Model',
      icon: FileText,
      description: 'Protect technical inventions and functional innovations with streamlined protection.',
      color: 'orange',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string; text: string; hover: string; icon: string } } = {
      blue: {
        bg: 'bg-blue-50',
        text: 'text-blue-600',
        hover: 'hover:border-blue-300',
        icon: 'bg-blue-100',
      },
      purple: {
        bg: 'bg-purple-50',
        text: 'text-purple-600',
        hover: 'hover:border-purple-300',
        icon: 'bg-purple-100',
      },
      green: {
        bg: 'bg-green-50',
        text: 'text-green-600',
        hover: 'hover:border-green-300',
        icon: 'bg-green-100',
      },
      orange: {
        bg: 'bg-orange-50',
        text: 'text-orange-600',
        hover: 'hover:border-orange-300',
        icon: 'bg-orange-100',
      },
    };
    return colors[color];
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-gray-900 mb-4">Select IP Category</h1>
          <p className="text-gray-600">
            Choose the type of intellectual property protection you need to begin your application
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => {
            const colorClasses = getColorClasses(category.color);
            const Icon = category.icon;

            return (
              <button
                key={category.type}
                onClick={() => onSelectCategory(category.type)}
                className={`bg-white border-2 border-gray-200 rounded-xl p-8 text-left transition-all ${colorClasses.hover} hover:shadow-lg`}
              >
                <div className={`w-16 h-16 ${colorClasses.icon} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`w-8 h-8 ${colorClasses.text}`} />
                </div>
                <h2 className={`text-gray-900 mb-3`}>{category.title}</h2>
                <p className="text-gray-600">{category.description}</p>
                <div className={`mt-6 flex items-center gap-2 ${colorClasses.text}`}>
                  <span className="text-sm">Start Application</span>
                  <span>&rarr;</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}