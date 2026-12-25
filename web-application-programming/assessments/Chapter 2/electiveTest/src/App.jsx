import React from 'react'
import Navbar from './components/Navbar'
import Body from './components/Body'
import Footer from './components/Footer'


const App = () => {
  const name = "ram"
  const Roll = "ACE080BEI09"
  return (
    <>
      {/* <Navbar /> */}
      <Body nameFirst = {name} classRoll= {Roll}/>
      {/* <Footer /> */}

    </>
  )
}

export default App