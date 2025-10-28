import { SortingStep } from '../types/sorting';

export function* insertionSort(arr: number[]): Generator<SortingStep> {
  const array = arr.map(value => ({ value, state: 'default' as const }));
  const n = array.length;

  array[0].state = 'sorted';
  yield {
    array: [...array],
    description: 'First element is sorted'
  };

  for (let i = 1; i < n; i++) {
    const key = array[i];
    key.state = 'comparing';
    let j = i - 1;

    yield {
      array: [...array],
      description: `Inserting ${key.value} into sorted portion`
    };

    while (j >= 0 && array[j].value > key.value) {
      array[j].state = 'swapping';
      array[j + 1].state = 'swapping';

      yield {
        array: [...array],
        description: `Moving ${array[j].value} to the right`
      };

      array[j + 1] = array[j];
      array[j].state = 'sorted';
      j--;
    }

    array[j + 1] = key;
    array[j + 1].state = 'sorted';

    yield {
      array: [...array],
      description: `Placed ${key.value} at position ${j + 1}`
    };
  }

  yield {
    array: [...array],
    description: 'Sorting complete!'
  };
}
