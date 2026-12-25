import React, { useState,useEffect } from 'react';
import './Details.css';

import useFetch from '../hooks/useFetch';

const Details = () => {
  // 1. Data State
  // const [students, setStudents] = useState([
  //   { id: 1, name: "John Doe", roll: "101", year: "2023", sem: "4th", program: "CS", status: "Pass" },
  //   { id: 2, name: "Jane Smith", roll: "102", year: "2023", sem: "4th", program: "CS", status: "Fail" },
  //   { id: 3, name: "Mike Ross", roll: "105", year: "2022", sem: "6th", program: "Law", status: "Pass" },
  // ]);


  const { fetchAll, addStudent, deleteStudent, loading } = useFetch();
  const [students, setStudents] = useState([]); // Start with empty array


  // --- 1. INITIAL LOAD FROM DJANGO ---
    useEffect(() => {
      loadData();
    }, []);

    const loadData = async () => {
      const data = await fetchAll();
      if (data) setStudents(data);
    };

    {console.log(students)}

  // 2. UI States
  const [statusFilter, setStatusFilter] = useState('');
  const [activeModel, setModelactive] = useState(false);
  
  // 3. MODE STATE: 'add', 'edit', or 'view'
  const [mode, setMode] = useState('add');

  // 4. Form State
  const initialFormState = { 
  name: '', 
  roll: '', 
  program: '', 
  year: '2026', // Match your model's CharField(max_length=4)
  sem: '1st',   // Match your SEM_CHOICES
  status: 'Pass',
  gpa: '0.00'   // DecimalField needs a number/string representation
};
  const [formData, setFormData] = useState(initialFormState);

  // --- OPENING FUNCTIONS ---

  // Mode 1: Open for ADDING
  const openAdd = () => {
    setFormData(initialFormState); // Clear form
    setMode('add');                // Set mode
    setModelactive(true);          // Open Modal
  };

  // Mode 2: Open for VIEWING
  const openView = (student) => {
    setFormData(student);          // Fill form with student data
    setMode('view');               // Set mode (inputs will be disabled)
    setModelactive(true);
  };

  // Mode 3: Open for EDITING
  const openEdit = (student) => {
    setFormData(student);          // Fill form with student data
    setMode('edit');               // Set mode (inputs editable)
    setModelactive(true);
  };

  // --- LOGIC FUNCTIONS ---

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // The Master Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mode === 'add') {
      // --- LOGIC FOR ADD ---
      const result = await addStudent(formData);
      if (result){

        const newStudent = { ...formData, 
                                id: result.id, 
                              grades: [{  
                                sem: formData.sem,
                                gpa: formData.gpa,
                                status: parseFloat(formData.gpa) >= 2.0 ? "Pass" : "Fail"
                              }]
              };
        setStudents([...students, newStudent]);
      }
    } 
    else if (mode === 'edit') {
      // --- LOGIC FOR EDIT ---
      const updatedStudents = students.map((student) => 
        student.id === formData.id ? formData : student
      );
      setStudents(updatedStudents);
    }

    // Reset and Close
    setModelactive(false);
    setFormData(initialFormState);
  };

  // Filter Logic
  const filteredStudents = students.filter((student) => {
    return statusFilter ? student.grades?.[0]?.status === statusFilter : true;
  });

  return (
    <div className="details-container">
      
      {/* HEADER */}
      <div className="details-header">
        <h1>Student Details</h1>
        {/* Trigger ADD Mode */}
        <button className="add-btn" onClick={openAdd}>Add Student</button>
      </div>

      {/* FILTER BAR */}
      <div className="filters-bar">
        <div className="filter-group">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="filter-icon">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
          </svg>
          <label>Filter by Status:</label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="filter-select">
            <option value="">All Students</option>
            <option value="Pass">Pass</option>
            <option value="Fail">Fail</option>
          </select>
        </div>
        {statusFilter && (
            <button className="reset-btn" onClick={() => setStatusFilter('')}>Clear Filter</button>
        )}
      </div>

      {/* TABLE */}
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th><th>Roll No</th><th>Enroll Year</th><th>Semester</th><th>Program</th><th>Grade</th><th>Status</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.roll}</td>
                  <td>{student.year}</td>
                  <td>{student.grades?.[0]?.sem || "N/A"}</td>
                  <td>{student.program}</td>
                  <td>{student.grades?.[0]?.gpa || "N/A"}</td>
                  <td><span className={`status-badge ${(student.status || 'pass').toLowerCase()}`}>{student.grades?.[0]?.status || "N/A"}</span></td>
                  <td className="action-cell">
                    
                    {/* Trigger VIEW Mode */}
                    <button className="action-btn view-btn" onClick={() => openView(student)}>👁️</button>
                    
                    {/* Trigger EDIT Mode */}
                    <button className="action-btn edit-btn" onClick={() => openEdit(student)}>✏️</button>
                    
                    <button className="action-btn delete-btn">🗑️</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="7" style={{ textAlign: "center", padding: "30px" }}>No students found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- THE REUSABLE MODAL --- */}
      {activeModel && (
        <div className="modal-overlay">
          <div className="modal-content">
            
            {/* Dynamic Title */}
            <h2>
              {mode === 'add' && "Add New Student"}
              {mode === 'edit' && "Edit Student"}
              {mode === 'view' && "Student Details"}
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input 
                  type="text" name="name" required 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  disabled={mode === 'view'} /* Disable if viewing */
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Roll No</label>
                  <input 
                    type="text" name="roll" required 
                    value={formData.roll} 
                    onChange={handleInputChange}
                    disabled={mode === 'view'} 
                  />
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <input 
                    type="number" name="year" required 
                    value={formData.year} 
                    onChange={handleInputChange}
                    disabled={mode === 'view'} 
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Semester</label>
                  <input 
                    type="text" name="sem"  
                    value={formData.sem} 
                    onChange={handleInputChange} 
                    disabled={mode === 'view'}
                  />
                </div>
                <div className="form-group">
                  <label>Program</label>
                  <input 
                    type="text" name="program" required 
                    value={formData.program} 
                    onChange={handleInputChange} 
                    disabled={mode === 'view'}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select 
                  name="status" 
                  value={formData.status} 
                  onChange={handleInputChange}
                  disabled={mode === 'view'}
                >
                  <option value="Pass">Pass</option>
                  <option value="Fail">Fail</option>
                </select>
              </div>

              <div className="modal-actions">
                {/* Cancel/Close Button */}
                <button type="button" className="cancel-btn" onClick={() => setModelactive(false)}>
                  {mode === 'view' ? "Close" : "Cancel"}
                </button>
                
                {/* Submit Button - Hidden in View Mode */}
                {mode !== 'view' && (
                  <button type="submit" className="submit-btn">
                    {mode === 'add' ? "Save Student" : "Update Student"}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Details;