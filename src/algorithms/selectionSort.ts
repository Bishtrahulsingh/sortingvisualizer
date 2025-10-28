import { SortingStep } from '../types/sorting';

export function* selectionSort(arr: number[]): Generator<SortingStep> {
  const array = arr.map(value => ({ value, state: 'default' as const }));
  const n = array.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    array[minIdx].state = 'comparing';

    yield {
      array: [...array],
      description: `Finding minimum from position ${i}`
    };

    for (let j = i + 1; j < n; j++) {
      array[j].state = 'comparing';

      yield {
        array: [...array],
        description: `Comparing ${array[j].value} with current min ${array[minIdx].value}`
      };

      if (array[j].value < array[minIdx].value) {
        array[minIdx].state = 'default';
        minIdx = j;
        array[minIdx].state = 'comparing';
      } else {
        array[j].state = 'default';
      }
    }

    if (minIdx !== i) {
      array[i].state = 'swapping';
      array[minIdx].state = 'swapping';

      yield {
        array: [...array],
        description: `Swapping ${array[i].value} with ${array[minIdx].value}`
      };

      [array[i], array[minIdx]] = [array[minIdx], array[i]];
    }

    array[i].state = 'sorted';
  }

  array[n - 1].state = 'sorted';
  yield {
    array: [...array],
    description: 'Sorting complete!'
  };
}
