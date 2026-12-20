import styled from "styled-components";

export const RootWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 5px;
    height: 100vh;
    --bg: white;            /*  фон страницы */
    --border: #d3d6da;      /*  граница пустых ячеек */

    --empty-bg: white;      /*  фон пустой ячейки */
    --empty-fg: black;      /*  цвет букв в пустой ячейке */

    --correct-bg: #6aaa64;  /*  фон зелёной ячейки */
    --present-bg: #c9b458;  /*  фон жёлтой ячейки */
    --absent-bg: #787c7e;   /*  фон серой ячейки */
    --non-empty-fg: white;  /*  цвет букв в непустой ячейке */
`;

