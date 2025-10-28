import { SortingStep } from '../types/sorting';

export function* quickSort(arr: number[]): Generator<SortingStep> {
  const array = arr.map(value => ({ value, state: 'default' as const }));

  yield* quickSortHelper(array, 0, array.length - 1);

  array.forEach(item => item.state = 'sorted');
  yield {
    array: [...array],
    description: 'Sorting complete!'
  };
}

function* quickSortHelper(array: any[], low: number, high: number): Generator<SortingStep> {
  if (low < high) {
    const pi = yield* partition(array, low, high);
    yield* quickSortHelper(array, low, pi - 1);
    yield* quickSortHelper(array, pi + 1, high);
  }
}

function* partition(array: any[], low: number, high: number): Generator<SortingStep, number> {
  const pivot = array[high];
  pivot.state = 'comparing';

  yield {
    array: [...array],
    description: `Pivot: ${pivot.value}`
  };

  let i = low - 1;

  for (let j = low; j < high; j++) {
    array[j].state = 'comparing';

    yield {
      array: [...array],
      description: `Comparing ${array[j].value} with pivot ${pivot.value}`
    };

    if (array[j].value < pivot.value) {
      i++;

      if (i !== j) {
        array[i].state = 'swapping';
        array[j].state = 'swapping';

        yield {
          array: [...array],
          description: `Swapping ${array[i].value} and ${array[j].value}`
        };

        [array[i], array[j]] = [array[j], array[i]];
      }

      array[i].state = 'default';
    }

    array[j].state = 'default';
  }

  i++;
  array[i].state = 'swapping';
  array[high].state = 'swapping';

  yield {
    array: [...array],
    description: `Placing pivot at position ${i}`
  };

  [array[i], array[high]] = [array[high], array[i]];
  array[i].state = 'default';

  return i;
}
