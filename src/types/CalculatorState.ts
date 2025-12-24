import type {Op} from './CalcTypes';


export interface CalculatorState {
    expression: string,
    prevOperand: number | null,
    currentOperator: Op | null
}

export const initialCalculatorState: CalculatorState = {
    expression: '',
    prevOperand: null,
    currentOperator: null,
};