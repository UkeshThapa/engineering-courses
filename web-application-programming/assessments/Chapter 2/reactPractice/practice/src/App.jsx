import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Sidebar from './components/sidebarComponents/Sidebar'
import Details from './components/sidebarComponents/Details'
import Overview from './components/sidebarComponents/Overview'


import './App.css'
const App = () => {
  
  const [currentPage,setCurrentPage] = useState('overview')
  return (
    <>
    
    <Navbar />

    <Sidebar 
      activePage={currentPage}
      onNavigate={setCurrentPage}  
    />

    {/* dynamic content area */}

    <div className="content-wrapper">
      {/* Now create the components for the sideBar */}
      {currentPage === 'overview' && <Overview />}
      {currentPage === 'details' && <Details />} 


    </div>

    <Footer />
    

    </>
  )
}

export default App