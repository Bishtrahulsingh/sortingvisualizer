import { SortingAlgorithm, SortingStep } from '../types/sorting';
import { bubbleSort } from './bubbleSort';
import { selectionSort } from './selectionSort';
import { insertionSort } from './insertionSort';
import { mergeSort } from './mergeSort';
import { quickSort } from './quickSort';
import { heapSort } from './heapSort';

export function getSortingAlgorithm(
  algorithm: SortingAlgorithm,
  array: number[]
): Generator<SortingStep> {
  switch (algorithm) {
    case 'bubble':
      return bubbleSort(array);
    case 'selection':
      return selectionSort(array);
    case 'insertion':
      return insertionSort(array);
    case 'merge':
      return mergeSort(array);
    case 'quick':
      return quickSort(array);
    case 'heap':
      return heapSort(array);
  }
}

export const algorithmInfo: Record<SortingAlgorithm, { name: string; complexity: string }> = {
  bubble: { name: 'Bubble Sort', complexity: 'O(n²)' },
  selection: { name: 'Selection Sort', complexity: 'O(n²)' },
  insertion: { name: 'Insertion Sort', complexity: 'O(n²)' },
  merge: { name: 'Merge Sort', complexity: 'O(n log n)' },
  quick: { name: 'Quick Sort', complexity: 'O(n log n)' },
  heap: { name: 'Heap Sort', complexity: 'O(n log n)' }
};
