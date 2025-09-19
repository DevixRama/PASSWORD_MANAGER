import React from 'react'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import { Route, Routes } from 'react-router-dom'
import SavePassword from './pages/SavePassword'
import Footer from './components/Footer'

function App() {
  return (
    <div className='max-h-screen'>
    <Navbar/>

    <Routes>
      <Route path='/' element={<Homepage/>} />
      <Route path='/savePassword' element={<SavePassword/>} />
    </Routes>

    <Footer/>

    </div>

  )
}

export default App