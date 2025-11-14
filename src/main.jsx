import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter,Routes,Route} from 'react-router'
import App from './App.jsx'
import Home from './Home.jsx'
import FeaturesCard from './FeaturesCard.jsx'
import Navbar from './Navbar.jsx'
import Book from './pages/Book.jsx'
import AllCycles from './pages/AllCycles.jsx'
import DetailedCycle from './pages/DetailedCycle.jsx'

let rootElement=createRoot(document.getElementById('root'));
rootElement.render(
  <>
 <div>
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<App />}></Route>
    <Route path='/App' element={<Home />}></Route>
    <Route path='/Book' element={<Book />}></Route>
    <Route path='/AllCycles' element={<AllCycles />}></Route>
    <Route path='/details' element={<DetailedCycle />}></Route>
  </Routes>
  </BrowserRouter>
 </div>

  </>
);
