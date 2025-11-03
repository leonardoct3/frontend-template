import { Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { Menu } from './components/Menu';
import styled from 'styled-components';
import { Home } from './nested/home/Home';

function Dashboard () {
    return (
        <DashboardStyle>
            <Header />
            <Menu />
            <Routes>
                <Route path="home" element={<Home />} />
            </Routes>
        </DashboardStyle>
    )
}

const DashboardStyle = styled.div`
    display: grid;
    gap: 1rem;
    grid-template-columns: 280px 1fr;
    grid-template-rows: 60px 1fr;
    height: 100vh;
    width: 100%;
    overflow-y: auto;
`

export default Dashboard;