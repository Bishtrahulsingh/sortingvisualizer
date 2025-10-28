import { ArrayBar, SortingStep } from '../types/sorting';

export function* bubbleSort(arr: number[]): Generator<SortingStep> {
  const array = arr.map(value => ({ value, state: 'default' as const }));
  const n = array.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      array[j].state = 'comparing';
      array[j + 1].state = 'comparing';

      yield {
        array: [...array],
        description: `Comparing ${array[j].value} and ${array[j + 1].value}`
      };

      if (array[j].value > array[j + 1].value) {
        array[j].state = 'swapping';
        array[j + 1].state = 'swapping';

        yield {
          array: [...array],
          description: `Swapping ${array[j].value} and ${array[j + 1].value}`
        };

        [array[j], array[j + 1]] = [array[j + 1], array[j]];
      }

      array[j].state = 'default';
      array[j + 1].state = 'default';
    }
    array[n - i - 1].state = 'sorted';
  }

  array[0].state = 'sorted';
  yield {
    array: [...array],
    description: 'Sorting complete!'
  };
}
