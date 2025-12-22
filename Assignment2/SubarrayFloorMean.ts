import * as fs from 'fs';

const inputLines = fs.readFileSync(0, 'utf-8').trim().split('\n');

let currentLine = 0;

const [arraySize, queryCount] = inputLines[currentLine++]
  .split(' ')
  .map(Number);

const values = inputLines[currentLine++].split(' ').map(Number);

const prefixSums: number[] = new Array(arraySize + 1).fill(0);

for (let index = 0; index < arraySize; index++) {
  prefixSums[index + 1] = prefixSums[index] + values[index];
}

for (let queryIndex = 0; queryIndex < queryCount; queryIndex++) {
  const [leftIndex, rightIndex] = inputLines[currentLine++]
    .split(' ')
    .map(Number);

  const subarraySum =
    prefixSums[rightIndex] - prefixSums[leftIndex - 1];

  const subarrayLength = rightIndex - leftIndex + 1;

  const floorMean = Math.floor(subarraySum / subarrayLength);

  console.log(floorMean);
}
