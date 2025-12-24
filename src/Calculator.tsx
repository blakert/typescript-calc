import { useState } from "react"
import CalculatorButton from "./CalculatorButton.tsx"
import * as CalcTypes  from "./types/CalcTypes.ts";
import { type CalculatorState, initialCalculatorState } from "./types/CalculatorState.ts";
    function getButtons(): CalcTypes.Button[] {
        const result: CalcTypes.Button[] = []
        CalcTypes.DIGITS.forEach(d => {
            result.push({kind: "digit", int: d})
        })
        result.push({kind: 'period'})
        result.push({kind: "operator", op: "+"})
        result.push({kind: "operator", op: "-"})
        result.push({kind: "operator", op: "/"})
        result.push({kind: "operator", op: "*"})
        result.push({kind: "operator", op: "="})
        result.push({kind: 'delete'})
        result.push({kind: "reset"})
        return result
    }
const buttons = getButtons();
export default function Calculator() {
    const [state, setState] = useState<CalculatorState>(initialCalculatorState)
    const { expression, currentOperator, prevOperand } = state;

  function getButtonText(button: CalcTypes.Button): string{
        switch (button.kind) { 
            case 'operator':
                return button.op
            case 'digit':
                return button.int.toString()
            case 'period':
                return '.'
            case 'delete':
                return 'delete'
            case 'reset':
                return 'reset'
        }
    }

    function handleClick(button: CalcTypes.Button): void {
        switch (button.kind) {
            case 'operator':
                handleOperator(button)
                return
            case 'digit':
                handleDigit(button)
                return
            case 'period':
                handlePeriod()
                return
            case 'delete':
                handleDelete()
                return
            case 'reset':
                handleReset()
                return
        }
    }
    // what functions do I need in order to make this work?
    function handleDigit(digit: CalcTypes.DigitButton): void {
        if (expression.length == 0 && digit.int === 0)
            return
        setState(prevState => ({
            ...prevState,
            expression: prevState.expression + digit.int
        }))
    }

    function handlePeriod(): void {
        if (!expression.includes(".")) {
            setState(prevState => ({
                ...prevState,
                expression: prevState.expression + (prevState.expression.length == 0 ?  '0.' : '.')
            }))
        }
    }

    function handleDelete(): void {
        if (expression.length > 0)
             setState(prevState => ({
                ...prevState,
                expression: prevState.expression.slice(0,-1)
            }))
    }

    function handleReset(): void {
        setState(initialCalculatorState)
    }

    function handleOperator(operator: CalcTypes.OperatorButton): void {
        // if there is no prev expression, save the prev expression and the operator
        if (state.prevOperand == null || state.currentOperator == null) {
            setState(prev => ({
                expression: '',
                currentOperator: operator.op,
                prevOperand: Number(prev.expression)
            }))
            return
        }
        
        const currentOperand = Number(state.expression)
        const action = CalcTypes.operations[state.currentOperator]
        if (action) {
            const result = action(state.prevOperand, currentOperand)
            setState({
                expression: result.toString(),
                currentOperator: null,
                prevOperand: result
            })
        }
    }



   
    return (
        <>
            <input type="Text" value={expression} readOnly/>
            { buttons.map((b, index) =>  
                <CalculatorButton
                    key={index}
                    button={b} 
                    getText={getButtonText} 
                    onClick={handleClick}
                />
            )}
            <div>
                <p>Previous result: {state.prevOperand}</p>
                <p>Operator: {state.currentOperator}</p>
            </div>
        </>
    )
}