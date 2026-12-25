import React from 'react'

const Child = ({onChangeIncrease}) => {
   
  return (
    <div>
    
    <button onClick={onChangeIncrease}>Increase</button>
    <button>Decrease</button>


    </div>
  )
}

export default Child