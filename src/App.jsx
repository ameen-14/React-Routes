
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import Navbar from './Navbar'
import './App.css'
import Home from '/src/home'
import Order from '/src/order'
import Contact from '/src/contact'

function App() {  

  return (    
    <>      
      <h1 >Welcome to Pizza Home</h1>
      <Navbar />       
      
      <Routes>
        <Route path="/" element= {<Home />} />
        <Route path="/Order" element = {<Order />} />
        <Route path="/Contact" element= {<Contact />} />
      </Routes>  
         
    </>

    
  )
}

export default App
