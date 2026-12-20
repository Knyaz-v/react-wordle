import {WORD_LENGTH} from "../../utils/gameLogic.js";
import {Cell} from "../Cell/cell.jsx";
import {RowWrapper} from "./rowStyles.jsx";

export const Row = ({ word = '', statuses = [] }) => {

    const renderCells = () => {
        const cells = [];

        for (let i = 0; i < WORD_LENGTH; i++) {
            const letter = word[i] ? word[i] : '';
            const status = letter ? statuses[i] : '';
            cells.push(
                <Cell key={i} letter={letter} status={status}></Cell>
            );
        }

        return cells;
    }

    return (
        <RowWrapper>
            {renderCells()}
        </RowWrapper>
    )
}