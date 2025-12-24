import type {Button} from './types/CalcTypes'

export type CalculatorButtonProps = {
    button: Button;
    getText: (button: Button) => string;
    onClick: (button: Button) => void;
}

export default function CalculatorButton({button, getText, onClick}: CalculatorButtonProps) {
    return (
        <button onClick={() => onClick(button)}>{getText(button)}</button>
    )
}
