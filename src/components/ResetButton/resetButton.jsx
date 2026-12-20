import styled from "styled-components";
import {useResetGame} from "../../data/hooks/useGame.js";

const Button = styled.span`
    border: 2px solid var(--border);
    background: var(--empty-bg);
    color: var(--empty-fg);
    font-size: 20px;
    font-weight: bold;
    padding-inline-start: 6px;
    padding-inline-end: 6px;
    cursor: pointer;
`;

export const ResetButton = ({children = 'reset'}) => {

    const resetGame = useResetGame();

    const onClick = () => {
        if (confirm('Вы действительно хотите начать новую игру?')) {
            resetGame.mutate();
        }
    }

    return (
        <Button onClick={onClick}>
            {children}
        </Button>
    )
}