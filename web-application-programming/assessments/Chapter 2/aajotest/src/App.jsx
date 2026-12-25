import React,{useState} from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Sidebar from './components/sidebarComponents/Sidebar'
import Overview from './components/sidebarComponents/Overview'
import Details from './components/sidebarComponents/Details'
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

      <div className="content-wrapper">

      
      {currentPage === "overview"&&<Overview/>}
      {currentPage === "details"&&<Details/>}

      </div>

      <Footer />
      
    </>
  )
}

export default App