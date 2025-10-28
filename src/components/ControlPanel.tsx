import { Play, Pause, RotateCcw, Shuffle } from 'lucide-react';
import { SortingAlgorithm } from '../types/sorting';
import { algorithmInfo } from '../algorithms';

interface ControlPanelProps {
  algorithm: SortingAlgorithm;
  onAlgorithmChange: (algorithm: SortingAlgorithm) => void;
  arraySize: number;
  onArraySizeChange: (size: number) => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onShuffle: () => void;
  isSorting: boolean;
}

export function ControlPanel({
  algorithm,
  onAlgorithmChange,
  arraySize,
  onArraySizeChange,
  speed,
  onSpeedChange,
  isPlaying,
  onPlayPause,
  onReset,
  onShuffle,
  isSorting
}: ControlPanelProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Algorithm
        </label>
        <select
          value={algorithm}
          onChange={(e) => onAlgorithmChange(e.target.value as SortingAlgorithm)}
          disabled={isSorting}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {Object.entries(algorithmInfo).map(([key, info]) => (
            <option key={key} value={key}>
              {info.name} - {info.complexity}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Array Size: {arraySize}
        </label>
        <input
          type="range"
          min="5"
          max="100"
          value={arraySize}
          onChange={(e) => onArraySizeChange(Number(e.target.value))}
          disabled={isSorting}
          className="w-full disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Speed: {speed}ms
        </label>
        <input
          type="range"
          min="10"
          max="1000"
          step="10"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={onPlayPause}
          disabled={!isSorting && isPlaying}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          {isPlaying ? 'Pause' : 'Start'}
        </button>

        <button
          onClick={onReset}
          disabled={isSorting}
          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <RotateCcw size={20} />
        </button>

        <button
          onClick={onShuffle}
          disabled={isSorting}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Shuffle size={20} />
        </button>
      </div>
    </div>
  );
}
