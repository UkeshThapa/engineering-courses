import React, { useState } from 'react'
import ChildA from './ChildA'
import ChildB from './ChildB'
const Parent = () => {

    const students = ["Alice", "Bob", "Charlie"];

      const [count, setCount] = useState(0)
    
      const increaseAdd=()=>{
        setCount(count+1);
      }
      const decreaseAdd=()=>{
        setCount(count-1);
        if (count <= 0) {
            setCount(0);
        }
      }
  return (
    <>
    he
        {/* Props concept old ways*/}
        {/* <Child name = "Rama" grade ="A"/>  */}
{/* 
        <ChildB countNumber = {count}/> 
        <ChildA onChangeAdd = {increaseAdd} onChangeSub = {decreaseAdd}/>  */}
        
        {/* Loop */}
        <ul>
                {/* For every 'student' in the array, 
                    return a <li> element containing that string.
                */}
            {students.map((student) => (
                <li>{student}</li>
            ))}
        </ul>
    </>
  )
}

export default Parent