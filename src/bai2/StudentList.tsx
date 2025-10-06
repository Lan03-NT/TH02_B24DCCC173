import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import type { Student } from "../types/student";

const cardStyle: React.CSSProperties = {
  background: "#fff",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
};

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get<Student[]>("https://jsonplaceholder.typicode.com/users")
      .then((res) => setStudents(res.data))
      .catch(() => setError("Không tải được danh sách sinh viên"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Đang tải danh sách sinh viên...</p>;
  if (error) return <p style={{ color: "#c00" }}>{error}</p>;

  return (
    <div style={cardStyle}>
      <h2>Danh sách sinh viên</h2>
      <ul style={{ paddingLeft: 18, lineHeight: 1.9 }}>
        {students.map((s) => (
          <li key={s.id}>
            {/* ⚠️ Dùng đường dẫn tương đối, KHÔNG phải /students/${s.id} */}
            <Link to={`/students/${s.id}`} style={{ color: "#0d6efd" }}>
              {s.name}
            </Link>
            – {s.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
