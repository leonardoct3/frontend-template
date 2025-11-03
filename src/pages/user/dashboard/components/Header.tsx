import styled from 'styled-components';

export const Header = () => {
    return (
        <HeaderStyles>
            <h1>Header</h1>
        </HeaderStyles>
    );
}

const HeaderStyles = styled.header`
    background-color: #f0f0f0;
    padding: 1rem;
    text-align: center;
    grid-column: 2 / span 2;
    grid-row: 1;
`