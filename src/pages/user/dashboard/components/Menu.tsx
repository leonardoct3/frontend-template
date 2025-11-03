import { Label } from '../../../../components/ui/label';
import styled from 'styled-components';
import { menuItems } from '../constants/menu-items';
import { useNavigate } from 'react-router-dom';

export const Menu = () => {
    const navigate = useNavigate();
    return (
        <Container>
            <Label style={{ fontSize: ".75rem", opacity: "0.4" }}>MENU PRINCIPAL</Label>

            {menuItems.map((item, index) => (
                <MenuItem key={index} onClick={() => navigate(item.path)}>
                    {item.icon}
                    <Label style={{ marginLeft: "1rem" }}>{item.name}</Label>
                </MenuItem>
            ))}
        </Container>
    );
}

const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    grid-row-start: 1;
    grid-row-end: 3;
`;

const MenuItem = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
    cursor: pointer;
    padding: 1rem;
    border-radius: 8px;
    transition: background-color 0.2s;

    &:hover {
        background-color: var(--color-gray-light);
    }
`;