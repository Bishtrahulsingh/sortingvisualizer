import { SortingStep } from '../types/sorting';

export function* mergeSort(arr: number[]): Generator<SortingStep> {
  const array = arr.map(value => ({ value, state: 'default' as const }));

  yield* mergeSortHelper(array, 0, array.length - 1);

  array.forEach(item => item.state = 'sorted');
  yield {
    array: [...array],
    description: 'Sorting complete!'
  };
}

function* mergeSortHelper(array: any[], left: number, right: number): Generator<SortingStep> {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);

  for (let i = left; i <= right; i++) {
    array[i].state = 'comparing';
  }
  yield {
    array: [...array],
    description: `Dividing array from ${left} to ${right}`
  };

  for (let i = left; i <= right; i++) {
    array[i].state = 'default';
  }

  yield* mergeSortHelper(array, left, mid);
  yield* mergeSortHelper(array, mid + 1, right);
  yield* merge(array, left, mid, right);
}

function* merge(array: any[], left: number, mid: number, right: number): Generator<SortingStep> {
  const leftArray = array.slice(left, mid + 1);
  const rightArray = array.slice(mid + 1, right + 1);

  let i = 0, j = 0, k = left;

  for (let idx = left; idx <= right; idx++) {
    array[idx].state = 'swapping';
  }

  yield {
    array: [...array],
    description: `Merging subarrays from ${left} to ${right}`
  };

  while (i < leftArray.length && j < rightArray.length) {
    if (leftArray[i].value <= rightArray[j].value) {
      array[k] = leftArray[i];
      i++;
    } else {
      array[k] = rightArray[j];
      j++;
    }
    k++;

    yield {
      array: [...array],
      description: `Merging elements`
    };
  }

  while (i < leftArray.length) {
    array[k] = leftArray[i];
    i++;
    k++;
  }

  while (j < rightArray.length) {
    array[k] = rightArray[j];
    j++;
    k++;
  }

  for (let idx = left; idx <= right; idx++) {
    array[idx].state = 'default';
  }
}
