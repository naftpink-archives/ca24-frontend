import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals'; //DEBUG
import { disableReactDevTools } from '@fvilers/disable-react-devtools';
import 'bootstrap/dist/css/bootstrap.css';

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

if (process.env.NODE_ENV === "development"){ //DEBUG
    reportWebVitals(console.log);
}