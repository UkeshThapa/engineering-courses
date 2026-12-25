import React from 'react'
import './Sidebar.css'
// const Sidebar = () => {
const Sidebar = ({activePage,onNavigate}) => {
  return (
    <div className="sidebar">

      <nav className="sidebar-menu">

        <div  
        // className={`menuitem`} // first
        className={`menuitem `}
        // className={`menuitem ${activePage==="overview"?"active":""}`}
        onClick={()=>onNavigate('overview')}
        >
            Overview
        </div>

        <div  
        // className={`menuitem`} // second
        className={`menuitem ${activePage==="details"?"active":""}`}
        onClick={()=>onNavigate('details')}
  
        >
            Details
        </div>
      </nav>
    </div>
  )
}

export default Sidebar