import React, { useState } from 'react';
import './Student.css';

function Student() {
    let [student, setStudent] = useState({
        roll: '',
        firstname: '',
        lastname: '',
        marks: ''
    });

    let [studentData, setStudentData] = useState([]);

    let [editIndex, setEditIndex] = useState(null); 
  

    let inputHandler = (e) => {
        let { name, value } = e.target;
        setStudent((old) => ({ ...old, [name]: value }));
    };

   
    let register = (e) => {
        e.preventDefault();

        if (!student.roll || !student.firstname || !student.lastname || !student.marks) {
            alert("Please fill all fields!");
            return;
        }

        if (editIndex === null) {
            // 👉 Add new record
            setStudentData((old) => [...old, student]);
        } else {
            let updatedData = [...studentData];
            updatedData[editIndex] = student;
            setStudentData(updatedData);
            setEditIndex(null);
        }

        reset();
    };

    
    let reset = () => {
        setStudent({
            roll: '',
            firstname: '',
            lastname: '',
            marks: ''
        });
    };

   
    let deleteStudent = (index) => {
        setStudentData((old) => old.filter((_, i) => i !== index));
    };

 
    let editStudent = (index) => {
        setStudent(studentData[index]);
        setEditIndex(index);
    };

    return (
        <div className="container">
            <h2> Student Registration Form</h2>

            <form onSubmit={register} className="form">
                <label>Roll No</label>
                <input
                    type="number"
                    name="roll"
                    value={student.roll}
                    onChange={inputHandler}
                />

                <label>First Name</label>
                <input
                    type="text"
                    name="firstname"
                    value={student.firstname}
                    onChange={inputHandler}
                />

                <label>Last Name</label>
                <input
                    type="text"
                    name="lastname"
                    value={student.lastname}
                    onChange={inputHandler}
                />

                <label>Marks</label>
                <input
                    type="number"
                    name="marks"
                    value={student.marks}
                    onChange={inputHandler}
                />

                <button type="submit" className="btn">
                    {editIndex === null ? 'Register' : 'Update'}
                </button>
            </form>

            {studentData.length > 0 && (
                <div className="table-container">
                    <h3>Registered Students</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Roll No</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Marks</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {studentData.map((stu, index) => (
                                <tr key={index}>
                                    <td>{stu.roll}</td>
                                    <td>{stu.firstname}</td>
                                    <td>{stu.lastname}</td>
                                    <td>{stu.marks}</td>
                                    <td>
                                        <button
                                            className="edit-btn"
                                            onClick={() => editStudent(index)}
                                        >
                                            Edit
                                        </button>
                                        <button className="delete-btn"onClick={() => deleteStudent(index)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default Student;
