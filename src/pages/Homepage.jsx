// src/components/Homepage.jsx
import SavePassword from './SavePassword'
import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function Homepage() {

    const navigate = useNavigate()

  return (
    <div className="bg-[#e9edc9] m-20 rounded text-[#344e41]">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Secure Your Passwords</h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8">Your trusted vault for managing all your passwords safely with encryption and easy access.</p>
        <button onClick={() => navigate('/savePassword')} className="px-6 py-3 bg-[#588157] text-[#e9edc9] font-semibold rounded-lg hover:opacity-90">Get Started</button>
      </section>

    </div>
  )
}

export default Homepage
