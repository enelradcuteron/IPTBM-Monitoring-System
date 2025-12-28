import { CheckCircle, Circle, Clock, XCircle } from 'lucide-react';

interface TimelineStage {
  stage: string;
  status: 'completed' | 'current' | 'pending' | 'rejected';
  date?: string;
  description?: string;
}

interface StatusTimelineProps {
  stages: TimelineStage[];
}

export function StatusTimeline({ stages }: StatusTimelineProps) {
  const getStageIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'current':
        return <Clock className="w-6 h-6 text-blue-600 animate-pulse" />;
      case 'rejected':
        return <XCircle className="w-6 h-6 text-red-600" />;
      default:
        return <Circle className="w-6 h-6 text-gray-300" />;
    }
  };

  const getStageColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-600 bg-green-50';
      case 'current':
        return 'border-blue-600 bg-blue-50';
      case 'rejected':
        return 'border-red-600 bg-red-50';
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  const getLineColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-600';
      case 'current':
        return 'bg-blue-600';
      case 'rejected':
        return 'bg-red-600';
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-gray-900 mb-6">Application Status Timeline</h3>
      <div className="relative">
        {stages.map((stage, index) => (
          <div key={index} className="relative pb-8 last:pb-0">
            {/* Connecting Line */}
            {index < stages.length - 1 && (
              <div className="absolute left-3 top-6 bottom-0 w-0.5 bg-gray-200">
                <div 
                  className={`w-full transition-all duration-500 ${
                    stage.status === 'completed' ? 'h-full' : 'h-0'
                  } ${getLineColor(stage.status)}`}
                />
              </div>
            )}

            {/* Stage Content */}
            <div className="flex items-start gap-4">
              <div className="relative z-10 flex-shrink-0">
                {getStageIcon(stage.status)}
              </div>
              <div className={`flex-1 border-2 rounded-lg p-4 ${getStageColor(stage.status)}`}>
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-gray-900">{stage.stage}</h4>
                  {stage.date && (
                    <span className="text-sm text-gray-500">{stage.date}</span>
                  )}
                </div>
                {stage.description && (
                  <p className="text-sm text-gray-600 mt-1">{stage.description}</p>
                )}
                {stage.status === 'current' && (
                  <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    In Progress
                  </span>
                )}
                {stage.status === 'completed' && (
                  <span className="inline-block mt-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    Completed
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
