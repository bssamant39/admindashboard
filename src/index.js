import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import Nav from './Layout/Nav';
import Footer from './Layout/Footer';
import Menu from './Layout/Menu';
import { AppProvider } from './Context/AppContext';
import { FilterProvider } from './Context/FilterContext';
import { ThemeProvider } from './Context/ThemeContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AppProvider>
      <FilterProvider>
        <ThemeProvider>
    <BrowserRouter>
      <Nav />
      <Menu/>
      <App />
      <Footer/>
          </BrowserRouter>
          </ThemeProvider>
         </FilterProvider>
      </AppProvider>
  </React.StrictMode>
);

reportWebVitals();
