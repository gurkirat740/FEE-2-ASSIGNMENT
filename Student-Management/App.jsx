import { useState } from "react";

import Navbar from "./components/Navbar";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      course: "B.Tech CSE",
      age: 20,
    },
    {
      id: 2,
      name: "Priya Singh",
      email: "priya@gmail.com",
      course: "B.Tech IT",
      age: 21,
    },
  ]);

  const [search, setSearch] = useState("");

  const [editingStudent, setEditingStudent] = useState(null);

  // Add student
  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  // Delete student
  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents(
        students.filter((student) => student.id !== id)
      );
    }
  };

  // Edit student
  const editStudent = (student) => {
    setEditingStudent(student);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Update student
  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id
          ? updatedStudent
          : student
      )
    );

    setEditingStudent(null);
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditingStudent(null);
  };

  // Search
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main className="container">

        <section className="hero">
          <h1>Student Management System</h1>
          <p>
            Manage student records easily using React.
          </p>
        </section>

        <section className="top-section">

          <StudentForm
            addStudent={addStudent}
            editingStudent={editingStudent}
            updateStudent={updateStudent}
            cancelEdit={cancelEdit}
          />

          <div className="stats">
            <div className="stat-card">
              <h3>Total Students</h3>
              <h1>{students.length}</h1>
            </div>

            <div className="stat-card">
              <h3>Courses</h3>
              <h1>
                {
                  new Set(
                    students.map((student) => student.course)
                  ).size
                }
              </h1>
            </div>
          </div>

        </section>

        <section className="students-section">

          <div className="section-header">
            <h2>Students List</h2>

            <input
              type="text"
              className="search"
              placeholder="🔍 Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <StudentList
            students={filteredStudents}
            deleteStudent={deleteStudent}
            editStudent={editStudent}
          />

        </section>

      </main>
    </>
  );
}

export default App;
