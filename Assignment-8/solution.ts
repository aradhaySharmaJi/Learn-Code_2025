export function countDivisors(num: number): number {
  let count = 0;

  for (let i = 1; i * i <= num; i++) {
    if (num % i === 0) {
      count += i * i === num ? 1 : 2;
    }
  }

  return count;
}

export function countValidN(k: number): number {
  if (typeof k !== "number" || k <= 1) {
    throw new Error("Invalid input");
  }

  let result = 0;

  for (let n = 2; n < k; n++) {
    if (countDivisors(n) === countDivisors(n + 1)) {
      result++;
    }
  }

  return result;
}

export function solve(testCases: number[]): number[] {
  return testCases.map((k) => countValidN(k));
}
