import styled from "styled-components";

const STATUS_COLORS = {
    correct: 'var(--correct-bg)',
    present: 'var(--present-bg)',
    absent: 'var(--absent-bg)'
};

const getBorderColor = ($status) => {
    if ($status === 'typed') {
        return 'var(--absent-bg)';
    }
    return STATUS_COLORS[$status] || 'var(--border)';
};

export const CellWrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 62px;
    height: 62px;
    font-size: 32px;
    font-weight: bold;
    text-transform: uppercase;

    border: 2px solid ${({ $status }) => getBorderColor($status)};
    background: ${({ $status }) => STATUS_COLORS[$status] || 'var(--empty-bg)'};
    color: ${({ $status }) => STATUS_COLORS[$status] ? 'var(--non-empty-fg)' : 'var(--empty-fg)'};
`;

