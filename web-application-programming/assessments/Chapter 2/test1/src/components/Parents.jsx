import React, { useState } from 'react'
import Child from './Child'
import Child1 from './Child1'
const Parents = () => {
    const [count, setCount] = useState(0);
    const increaseAdd = ()=>{
        setCount(count+1)
    }

    const students = ["Alice", "Bob", "Charlie","ram"];

  return (

    <>
    <Child1 countNumber={count} />
    <Child onChangeIncrease = {increaseAdd}/>
    <h1>list</h1>
       <ul>

            {students.map((student) => (
                <li>{student}</li>
            ))}
        </ul>
    
    </>
     
  )
}

export default Parents


// npm create vite@latest studentDashboard