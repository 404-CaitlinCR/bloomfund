import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'
import FavouritesPage from './pages/favouritesPage.jsx'
import Nav from './nav/nav.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <Nav/>
        <App />
        <FavouritesPage/>
    </BrowserRouter>  
  </StrictMode>,
)
