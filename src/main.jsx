import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './redux/store';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';
import App from './App.jsx';

// Redux's <Provider> makes the store available to useSelector/useDispatch
// anywhere in the tree. <ThemeProvider> does the same job for the
// Context API state (theme + notifications). Both wrap <App />.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
