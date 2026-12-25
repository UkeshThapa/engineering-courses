import React, { useState } from 'react'

const Body = ({nameFirst, classRoll}) => {
//   console.log(props)

const [count, setCount] = useState(0)


    const increaseValue =  () => {
        setCount(count+1)
    } 

    const decreaseValue = () =>{
        setCount(count-1)
        if(count<=0){
            setCount(0)
        }
    }



    const [statusFilter, setStatusFilter] = useState("");


    // info of student
    const students = [
        { id : 1, name: "Ram", program: "BEI"},
        {id : 2, name: "Shyam", program: "BEI"},
            {id : 3, name: "Gita", program: "BEI"},
            {id : 4, name: "Sita", program: "BCT"},
        
    ]

    const numbers = [1,2,3,4]
    
    const total = numbers.reduce(
        (sum, price)=>{
            console.log(sum)
        return sum+price
    },0)
    console.log(total)

  return (
    <div>
        {/* <h1>Count :   {count}</h1>

        <button onClick={increaseValue}>Increarse</button>
        <button onClick={decreaseValue}>decrearse</button> */}

        
        {/* name: {nameFirst}

        ROll: {classRoll} */}


        {/* Concept for map filter and reduce */}
        {/* Ternary Logic Check */}
        
        {/* <h1>Number of student: </h1>

        <select onClick={(e)=>setStatusFilter(e.target.value)}>
            <option value="">Show All</option>
            <option value="BEI">BEI</option>
            <option value="BCT">BCT</option>
        </select>

        <ul>
            {
                students
                .filter(student => statusFilter? student.program === statusFilter: true)
                .map(student =>
                    <li>{student.name} is {student.program} students</li>
                 )
            }
        </ul> */}

        <h1>Student Details</h1>

        <br />
            <select onClick={(e) => setStatusFilter(e.target.value) }>
                <option value="">All</option>
                <option value="BEI">BEI</option>
                <option value="BCT">BCT</option>
            </select>
        <br />
            {statusFilter}
        <ul>
            {

                students
                .filter(student => statusFilter? statusFilter === student.program:true)
                .map(student => <li>{student.name} program {student.program}</li>)
            }

        </ul>


        
    </div>
  )
}

export default Body