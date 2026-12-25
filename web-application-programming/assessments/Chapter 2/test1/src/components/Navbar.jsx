import React, { useState } from 'react'

const Navbar = ({name, section}) => {
  
  const [count, setCount] = useState(0)
  
  const increaseAdd =() =>{
    setCount(count+1);
  }
  
  const decreaseAdd =() =>{
    setCount(count-1);
    if(count<0){
      setCount(0)
    }
  }
  
  
  
  return (
    <div>
      <h1>Count = {count} </h1>
      <button onClick={increaseAdd}>Increase</button>
      <button onClick={decreaseAdd}>Decrease</button>
      {/* <h1>Section = {section}</h1> */}

    </div>
  )
}

export default Navbar