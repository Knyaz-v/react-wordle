import {evaluateGuess, getGameStatus, MAX_TRIES, WORD_LENGTH} from "../../utils/gameLogic.js";
import { ContainerWrapper } from "./containerStyles.jsx";
import {useGame, useNewGuessInput, useSaveItem} from "../../data/hooks/useGame.js";
import {useEffect} from "react";
import {Row} from "../Row/row.jsx";


export const Container = () => {
    const { data : items } = useGame();
    const saveItem = useSaveItem();

    const gameStatus = items ? getGameStatus(items.guesses, items.answer) : 'loading';

    const newGuess = useNewGuessInput(gameStatus === 'playing', saveItem.mutate);

    useEffect(() => {
        setTimeout(() => {
            if (gameStatus === 'won') {
                alert('Вы победили!')
            } else if (gameStatus === 'lost') {
                alert('Вы проиграли. Можете попробовать начать новую игру, нажав reset.')
            }
        }, 200)
    }, [gameStatus]);

    if (!items) {
        return;
    }

    const renderRows = () => {

        const rows = [];

        for (let i = 0; i < MAX_TRIES; i++) {

            if (items.guesses.length > i) {
                const statuses = evaluateGuess(items.guesses[i], items.answer);
                rows.push(<Row key={i} word={items.guesses[i]} statuses={statuses}></Row>);
                continue;
            }

            if (gameStatus === 'playing' && items.guesses.length === i) {
                const statuses = new Array(WORD_LENGTH).fill('typed');
                rows.push(<Row key={i} word={newGuess} statuses={statuses}></Row>);
                continue;
            }

            rows.push(<Row key={i} word={''} statuses={[]}></Row>);
        }

        return rows;
    }

    return (
        <ContainerWrapper>
            {renderRows()}
        </ContainerWrapper>
    )

}
