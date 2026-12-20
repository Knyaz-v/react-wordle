import {CellWrapper} from "./cellStyles.jsx";

export const Cell = ({ letter = '', status = ''}) => {
    return (
        <CellWrapper $status={status}>
            {letter}
        </CellWrapper>
    )
}