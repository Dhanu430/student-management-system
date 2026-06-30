import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./Students.css";
import { useNavigate } from "react-router-dom";

function Students() {

  const [students] = useState(() => {
    return JSON.parse(localStorage.getItem("students")) || [];
  });
   
  const navigate = useNavigate()
  function editStudent(id) {

  localStorage.setItem("editStudentId", id);

  navigate("/edit-student");

}

  function deleteStudent(id) {

  const updatedStudents = students.filter(
    (student) => student.id !== id
  );

  localStorage.setItem(
    "students",
    JSON.stringify(updatedStudents)
  );

  window.location.reload();

}

  return (
    <div>

      <Navbar />

      <div className="student-layout">

        <Sidebar />

        <div className="student-content">

          <h1>Student List</h1>

          <table>

            <thead>

              <tr>

                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Age</th>
                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {students.length > 0 ? (

                students.map((student) => (

                  <tr key={student.id}>

                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.course}</td>
                    <td>{student.age}</td>

                    <td>

                     <button onClick={() => editStudent(student.id)}>
  Edit
</button>

                      <button onClick={() => deleteStudent(student.id)}>
    Delete
</button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No Students Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Students;