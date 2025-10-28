export type SortingAlgorithm =
  | 'bubble'
  | 'selection'
  | 'insertion'
  | 'merge'
  | 'quick'
  | 'heap';

export interface ArrayBar {
  value: number;
  state: 'default' | 'comparing' | 'swapping' | 'sorted';
}

export interface SortingStep {
  array: ArrayBar[];
  description: string;
}
