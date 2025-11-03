import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import router from './router';
import { RouterProvider } from 'react-router-dom'
import './styles/index.css';

createRoot(document.getElementById('root')!).render(
  <>
    <RouterProvider router={router} />
    <Toaster position='bottom-left'/>
  </>
);