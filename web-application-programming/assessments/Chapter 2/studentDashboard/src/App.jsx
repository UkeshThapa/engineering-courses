import React,{useState} from 'react'

import { Routes, Route, Navigate } from 'react-router-dom'; // react route

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import Footer from './components/Footer'

import "./App.css"

import Overview from './components/Sidebar/Overview'
import Details from './components/Sidebar/Details'
const App = () => {

    const [currentPage, setCurrentPage] = useState('overview')

    // console.log(currentPage)
  return (
    <>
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
            

            <Routes>
              {/* 1. Redirect root "/" to "/overview" automatically */}
              <Route path="/" element={<Navigate to="/overview" replace />} />
              
              {currentPage === 'overview' &&  <Route path="/overview" element={<Overview />} />}
             {currentPage === 'details' && <Route path="/details" element={<Details />} />}
              {/* 2. Map the URL to the Component */} 
           </Routes>
        </div>


        <div className="footer-content">
          {/* Footer */}
          <Footer />
        </div>
        
      </div>

    </>
  )
}

export default App