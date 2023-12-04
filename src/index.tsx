import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { disableReactDevTools } from '@fvilers/disable-react-devtools';


const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);


if (process.env.NODE_ENV !== "development"){
    disableReactDevTools();
}

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


if (process.env.NODE_ENV === "development"){
    reportWebVitals(console.log);
}