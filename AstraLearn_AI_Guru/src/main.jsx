import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import ContextProvider from './context/context.jsx'
import { BrowserRouter } from 'react-router-dom'
ReactDOM.createRoot(document.getElementById('root')).render(

  <ContextProvider>
    <BrowserRouter>
    <App />
    </BrowserRouter>
   
  </ContextProvider>,
)