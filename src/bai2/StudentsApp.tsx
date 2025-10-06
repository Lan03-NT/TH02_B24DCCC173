import React from "react";
import { Routes, Route } from "react-router-dom";
import StudentList from "./StudentList";
import StudentDetail from "./StudentDetail";

const StudentsApp: React.FC = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div style={{ maxWidth: 900, margin: "24px auto", padding: 20 }}>
            <StudentList />
          </div>
        }
      />
      <Route
        path=":id"
        element={
          <div style={{ maxWidth: 900, margin: "24px auto", padding: 20 }}>
            <StudentDetail />
          </div>
        }
      />
    </Routes>
  );
};

export default StudentsApp;
