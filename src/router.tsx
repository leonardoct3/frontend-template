import { createBrowserRouter } from 'react-router-dom';
import { App } from './App';
import userRoutes from './pages/user/routes';

const router = createBrowserRouter([
    ...userRoutes,
    {
        path: '/',
        element: <App />
    }
])

export default router;