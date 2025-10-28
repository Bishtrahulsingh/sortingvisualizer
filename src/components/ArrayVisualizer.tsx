import { ArrayBar } from '../types/sorting';

interface ArrayVisualizerProps {
  array: ArrayBar[];
  description: string;
}

export function ArrayVisualizer({ array, description }: ArrayVisualizerProps) {
  const maxValue = Math.max(...array.map(item => item.value));

  const getBarColor = (state: ArrayBar['state']) => {
    switch (state) {
      case 'comparing':
        return 'bg-yellow-400';
      case 'swapping':
        return 'bg-red-500';
      case 'sorted':
        return 'bg-green-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Visualization</h2>
        <p className="text-sm text-gray-600 min-h-[24px]">{description}</p>
      </div>

      <div className="flex items-end justify-center gap-1 h-96 px-4">
        {array.map((item, index) => (
          <div
            key={index}
            className={`flex-1 transition-all duration-200 ${getBarColor(item.state)} rounded-t`}
            style={{
              height: `${(item.value / maxValue) * 100}%`,
              maxWidth: '50px'
            }}
            title={`Value: ${item.value}`}
          >
            {array.length <= 20 && (
              <div className="flex items-end justify-center h-full pb-1">
                <span className="text-xs font-semibold text-white">
                  {item.value}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-4 justify-center text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span>Default</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-400 rounded"></div>
          <span>Comparing</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span>Swapping</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span>Sorted</span>
        </div>
      </div>
    </div>
  );
}
