export const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
export type Digit = typeof DIGITS[number];

export const OPS = ["+", "-", "/", "=", "*"] as const;
export type Op = typeof OPS[number];
export type Calculation = (a: number, b: number) => number;
const round = (num: number) => Math.round(num * 1e12) / 1e12;
export const operations: Partial<Record<Op, Calculation>> = {
    '+': (a, b) =>round(a + b),
    '-': (a, b) => round(a - b),
    '*': (a, b) => round(a * b),
    '/': (a, b) => a / b,
};

export type Button =
  | DigitButton
  | PeriodButton
  | OperatorButton
  | ResetButton
  | DeleteButton;

export type DigitButton = { kind: "digit"; int: Digit };
export type PeriodButton = { kind: "period" };
export type OperatorButton = { kind: "operator"; op: Op };
export type ResetButton = { kind: "reset" };
export type DeleteButton = { kind: "delete" };