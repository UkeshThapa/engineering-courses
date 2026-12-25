
import React, { useState } from 'react'

// const Child = ({name, grade}) => { destructuring
const ChildA = ({onChangeAdd, onChangeSub }) => {



  return (
    <>
    
    ChildA
    
    {/* {name} {grade} */}

    {/* Use State Hook */}
    <button onClick={onChangeAdd}>Increase</button>
    <button onClick={onChangeSub}>Decrease</button>
    </>
  )
}

export default ChildA