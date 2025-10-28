import { SortingStep } from '../types/sorting';

export function* heapSort(arr: number[]): Generator<SortingStep> {
  const array = arr.map(value => ({ value, state: 'default' as const }));
  const n = array.length;

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(array, n, i);
  }

  yield {
    array: [...array],
    description: 'Max heap created'
  };

  for (let i = n - 1; i > 0; i--) {
    array[0].state = 'swapping';
    array[i].state = 'swapping';

    yield {
      array: [...array],
      description: `Swapping root ${array[0].value} with ${array[i].value}`
    };

    [array[0], array[i]] = [array[i], array[0]];
    array[i].state = 'sorted';
    array[0].state = 'default';

    yield* heapify(array, i, 0);
  }

  array[0].state = 'sorted';
  yield {
    array: [...array],
    description: 'Sorting complete!'
  };
}

function* heapify(array: any[], n: number, i: number): Generator<SortingStep> {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  if (i < n) {
    array[i].state = 'comparing';
  }

  if (left < n) {
    array[left].state = 'comparing';

    yield {
      array: [...array],
      description: `Comparing parent ${array[i].value} with left child ${array[left].value}`
    };

    if (array[left].value > array[largest].value) {
      largest = left;
    }
  }

  if (right < n) {
    array[right].state = 'comparing';

    yield {
      array: [...array],
      description: `Comparing with right child ${array[right].value}`
    };

    if (array[right].value > array[largest].value) {
      largest = right;
    }
  }

  if (largest !== i) {
    array[i].state = 'swapping';
    array[largest].state = 'swapping';

    yield {
      array: [...array],
      description: `Swapping ${array[i].value} and ${array[largest].value}`
    };

    [array[i], array[largest]] = [array[largest], array[i]];

    array[i].state = 'default';
    array[largest].state = 'default';

    yield* heapify(array, n, largest);
  } else {
    if (i < n) array[i].state = 'default';
    if (left < n) array[left].state = 'default';
    if (right < n) array[right].state = 'default';
  }
}
