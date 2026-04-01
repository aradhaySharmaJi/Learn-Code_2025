import { describe, expect, test } from "@jest/globals";
import { countDivisors, countValidN, solve } from "./solution";

describe("countDivisors", () => {
  test("should return correct divisor count", () => {
    expect(countDivisors(1)).toBe(1);
    expect(countDivisors(2)).toBe(2);
    expect(countDivisors(14)).toBe(4);
  });
});

describe("countValidN", () => {
  test("should return 2 for k = 15", () => {
    expect(countValidN(15)).toBe(2);
  });

  test("should return 0 for small k", () => {
    expect(countValidN(2)).toBe(0);
    expect(countValidN(3)).toBe(0);
  });

  test("should throw error for invalid input", () => {
    expect(() => countValidN(-1)).toThrow();
  });
});

describe("solve", () => {
  test("should handle multiple test cases", () => {
    expect(solve([15, 10])).toEqual([2, expect.any(Number)]);
  });
});
