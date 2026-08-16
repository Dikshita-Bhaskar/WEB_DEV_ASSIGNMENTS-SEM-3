//Student details

import React from "react";
import { BrowserRouter, Routes, Route, useNavigate, useParams } from "react-router-dom";

const students = [
  { id: 1, name: "Rahul", marks: 85 },
  { id: 2, name: "Priya", marks: 92 },
  { id: 3, name: "Aman", marks: 78 },
  { id: 4, name: "Sneha", marks: 88 }
];

function StudentList() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Student List</h2>
      {students.map((student) => (
        <p
          key={student.id}
          onClick={() => navigate(`/student/${student.id}`)}
          style={{ cursor: "pointer" }}
        >
          {student.name}
        </p>
      ))}
    </div>
  );
}

function StudentDetails() {
  const { id } = useParams();
  const student = students.find((student) => student.id == id);

  return (
    <div>
      <h2>Student Details</h2>
      <p>Name: {student.name}</p>
      <p>Marks: {student.marks}</p>
    </div>
  );
}

function Que_1() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/student/:id" element={<StudentDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Que_1;