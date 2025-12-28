
import React from 'react'
import {  Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Create from './pages/Create'

function App() {
  return (
    <div>
      
      <Navbar/>
<main>
  <Routes>
    <Route path= "/" element ={<Home/>}/>
    <Route path = "/createnote" element = {<Create/>}/>
  </Routes>
</main>

<Footer/>

    </div>
  )
}

export default App
