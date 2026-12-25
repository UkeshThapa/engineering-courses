import React, { useState } from 'react';
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Sidebar from './components/sidebar/Sidebar'

import Overview from './components/sidebar/Overview'
import Details from './components/sidebar/Details'

import "./App.css"


const App = () => {
  const [currentPage, setCurrentPage] = useState('overview')

  console.log(currentPage)
  return (
<div className="app-container">
      
        <div className="navbar-content">
          {/* Navbar */}
          <Navbar />
        </div>

        <Sidebar
          activePage={currentPage}
          onNavigate={setCurrentPage}    
        />

        {/* Dynamic Content Area */}
        <div className="content-wrapper"> 
            {currentPage === 'overview' && <Overview />}
            {currentPage === 'details' && <Details />}
        </div>


        <div className="footer-content">
          {/* Footer */}
          <Footer />
        </div>
        
      </div>
  )
}

export default App

