import React,{useState} from 'react'
import './Details.css'
const Details = () => {
    const [students, setStudents] = useState([
    { id: 1, name: "John Doe", roll: "101", year: "2023", sem: "4th", program: "CS", status: "Pass" },
    { id: 2, name: "Jane Smith", roll: "102", year: "2023", sem: "4th", program: "CS", status: "Fail" },
    { id: 3, name: "Mike Ross", roll: "105", year: "2022", sem: "6th", program: "Law", status: "Pass" },
  ]);

  return (
        <div className="details-container">
        <div className="details-header">    
            <h1>Student Details</h1>
                    <button 
                    className="add-btn"
                    >Add Student</button>
        </div>

        {/* Filter */}
        <div className="filters-bar">
        <div className="filter-group">
          <label>Filter by Status:</label>
          <select 
            className="filter-select"
          >
                <option value="">All Students</option>
                <option value="Pass">Pass</option>
                <option value="Fail">Fail</option>
          </select>
        </div>

            <button 
                className="reset-btn"
            >Clear Filter</button>
    

        {/* Table */}
        <div className="table-wrapper">
        <table className="student-table">
        <thead>
            <tr>
            <th>Name</th><th>Roll No</th><th>Enroll Year</th><th>Semester</th><th>Program</th><th>Status</th>
            <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
        </thead>
        <tbody>
            { 

            students
            .map((student) => (
                <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.roll}</td>
                <td>{student.year}</td>
                <td>{student.sem}</td>
                <td>{student.program}</td>
                <td><span className={`status-badge ${student.status.toLowerCase()}`}>{student.status}</span></td>
                <td className="action-cell">
                    
                    {/* Trigger VIEW Mode */}
                    <button 
                    className="action-btn view-btn" 
                    // onClick={() => openView(student)}
                    >
                        View
                    </button>
                    
                    {/* Trigger EDIT Mode */}
                    <button
                    className="action-btn edit-btn" 
                    // onClick={() => openEdit(student)}
                    >
                    Edit
                    </button>
                    
                    <button 
                        className="action-btn delete-btn"
                    >Delete</button>
                </td>
                </tr>
            ))
            }
        </tbody>
        </table>
        </div>

      </div>
    </div>
  )
}

export default Details