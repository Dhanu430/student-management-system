import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./AddStudent.css";

function AddStudent() {

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");

  const navigate = useNavigate();

  function saveStudent() {

    if (name === "" || course === "" || age === "") {
      alert("Please fill all fields");
      return;
    }

    const student = {
      id: Date.now(),
      name: name,
      course: course,
      age: age
    };

    const students =
      JSON.parse(localStorage.getItem("students")) || [];

    students.push(student);

    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );

    alert("Student Added Successfully!");

    navigate("/students");
  }

  return (
    <div>

      <Navbar />

      <div className="student-layout">

        <Sidebar />

        <div className="student-content">

          <h1>Add Student</h1>

          <form>

            <label>Student Name</label>

            <input
              type="text"
              placeholder="Enter Student Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>Course</label>

            <input
              type="text"
              placeholder="Enter Course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />

            <label>Age</label>

            <input
              type="number"
              placeholder="Enter Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />

            <button
              type="button"
              onClick={saveStudent}
            >
              Save Student
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default AddStudent;