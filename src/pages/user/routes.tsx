import { RouteObject } from 'react-router';
import Dashboard from './dashboard/Dashboard';
import { redirect } from 'react-router-dom';
import { Home } from './dashboard/nested/home/Home';

const routes: RouteObject[] = [
    {
        path: '/user/dashboard',
        element: <Dashboard />,
        id: 'Usuário',
        children: [
            {
                index: true,
                loader: async () => redirect('/user/dashboard/home')
            },
            {
                path: 'home',
                element: <Home />,
                id: 'Início'
            }
        ]
    }
]

export default routes;