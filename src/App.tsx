import { useState, useEffect, useRef } from 'react';
import { BarChart3 } from 'lucide-react';
import { ArrayVisualizer } from './components/ArrayVisualizer';
import { ControlPanel } from './components/ControlPanel';
import { ArrayInput } from './components/ArrayInput';
import { SortingAlgorithm, SortingStep } from './types/sorting';
import { getSortingAlgorithm } from './algorithms';

function generateRandomArray(size: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 1);
}

function App() {
  const [algorithm, setAlgorithm] = useState<SortingAlgorithm>('bubble');
  const [arraySize, setArraySize] = useState(20);
  const [speed, setSpeed] = useState(100);
  const [array, setArray] = useState<number[]>([]);
  const [currentStep, setCurrentStep] = useState<SortingStep>({
    array: [],
    description: 'Click Start to begin sorting'
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSorting, setIsSorting] = useState(false);

  const generatorRef = useRef<Generator<SortingStep> | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const initialArray = generateRandomArray(arraySize);
    setArray(initialArray);
    setCurrentStep({
      array: initialArray.map(value => ({ value, state: 'default' })),
      description: 'Click Start to begin sorting'
    });
  }, []);

  useEffect(() => {
    if (!isSorting && !isPlaying) {
      setCurrentStep({
        array: array.map(value => ({ value, state: 'default' })),
        description: 'Click Start to begin sorting'
      });
    }
  }, [array, isSorting, isPlaying]);

  const startSorting = () => {
    if (!generatorRef.current) {
      generatorRef.current = getSortingAlgorithm(algorithm, array);
      setIsSorting(true);
    }
    setIsPlaying(true);
    runNextStep();
  };

  const runNextStep = () => {
    if (!generatorRef.current) return;

    const result = generatorRef.current.next();

    if (result.done) {
      setIsPlaying(false);
      setIsSorting(false);
      generatorRef.current = null;
      return;
    }

    setCurrentStep(result.value);

    timeoutRef.current = setTimeout(() => {
      runNextStep();
    }, speed);
  };

  const pauseSorting = () => {
    setIsPlaying(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const resetSorting = () => {
    pauseSorting();
    setIsSorting(false);
    generatorRef.current = null;
    setCurrentStep({
      array: array.map(value => ({ value, state: 'default' })),
      description: 'Click Start to begin sorting'
    });
  };

  const shuffleArray = () => {
    const newArray = generateRandomArray(arraySize);
    setArray(newArray);
    resetSorting();
  };

  const handleArraySizeChange = (size: number) => {
    setArraySize(size);
    const newArray = generateRandomArray(size);
    setArray(newArray);
    resetSorting();
  };

  const handleAlgorithmChange = (newAlgorithm: SortingAlgorithm) => {
    setAlgorithm(newAlgorithm);
    resetSorting();
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      pauseSorting();
    } else {
      startSorting();
    }
  };

  const handleCustomArraySubmit = (customArray: number[]) => {
    setArray(customArray);
    setArraySize(customArray.length);
    resetSorting();
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <BarChart3 size={40} className="text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">Sorting Visualizer</h1>
          </div>
          <p className="text-gray-600">
            Visualize how different sorting algorithms work in real-time
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <ArrayVisualizer array={currentStep.array} description={currentStep.description} />
          </div>

          <div className="space-y-6">
            <ControlPanel
              algorithm={algorithm}
              onAlgorithmChange={handleAlgorithmChange}
              arraySize={arraySize}
              onArraySizeChange={handleArraySizeChange}
              speed={speed}
              onSpeedChange={setSpeed}
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onReset={resetSorting}
              onShuffle={shuffleArray}
              isSorting={isSorting}
            />

            <ArrayInput
              onArraySubmit={handleCustomArraySubmit}
              disabled={isSorting}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
