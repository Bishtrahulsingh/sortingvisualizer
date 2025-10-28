import { useState } from 'react';

interface ArrayInputProps {
  onArraySubmit: (array: number[]) => void;
  disabled: boolean;
}

export function ArrayInput({ onArraySubmit, disabled }: ArrayInputProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmed = input.trim();
    if (!trimmed) {
      setError('Please enter numbers');
      return;
    }

    const numbers = trimmed
      .split(',')
      .map(s => s.trim())
      .filter(s => s !== '')
      .map(s => parseInt(s, 10));

    if (numbers.some(isNaN)) {
      setError('Please enter valid numbers separated by commas');
      return;
    }

    if (numbers.length < 2) {
      setError('Please enter at least 2 numbers');
      return;
    }

    if (numbers.length > 100) {
      setError('Maximum 100 numbers allowed');
      return;
    }

    onArraySubmit(numbers);
    setInput('');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Custom Array Input</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter numbers separated by commas (e.g., 5, 2, 8, 1, 9)"
            disabled={disabled}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
        <button
          type="submit"
          disabled={disabled}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Set Custom Array
        </button>
      </form>
    </div>
  );
}
