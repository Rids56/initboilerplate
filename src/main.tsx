import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { store } from './store/store';
import router from './routes/router';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>       {/* Makes Redux available everywhere */}
      <RouterProvider router={router} />  {/* Handles all routing */}
    </Provider>
  </StrictMode>
);
