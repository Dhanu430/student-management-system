import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./AddStudent.css";

function EditStudent() {

  const navigate = useNavigate();

  // Get ID from Local Storage
  const editStudentId = Number(localStorage.getItem("editStudentId"));

  // Get all students
  const students =
    JSON.parse(localStorage.getItem("students")) || [];

  // Find selected student
  const student = students.find(
    (student) => student.id === editStudentId
  );

  // Fill form with student data
  const [name, setName] = useState(student?.name || "");
  const [course, setCourse] = useState(student?.course || "");
  const [age, setAge] = useState(student?.age || "");

  function updateStudent() {

    if (name === "" || course === "" || age === "") {
      alert("Please fill all fields");
      return;
    }

    const updatedStudents = students.map((student) => {

      if (student.id === editStudentId) {

        return {
          ...student,
          name: name,
          course: course,
          age: age,
        };

      }

      return student;

    });

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    alert("Student Updated Successfully!");

    navigate("/students");

  }

  return (

    <div>

      <Navbar />

      <div className="student-layout">

        <Sidebar />

        <div className="student-content">

          <h1>Edit Student</h1>

          <form>

            <label>Student Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>Course</label>

            <input
              type="text"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />

            <label>Age</label>

            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />

            <button
              type="button"
              onClick={updateStudent}
            >
              Update Student
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default EditStudent;