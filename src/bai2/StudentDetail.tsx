import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import type { Student } from "../types/student";

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get<Student>(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setStudent(res.data))
      .catch(() => setError("Không thể tải thông tin sinh viên"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Đang tải...</p>;
  if (error) return <p style={{ color: "#c00" }}>{error}</p>;
  if (!student) return <p>Không tìm thấy sinh viên</p>;

  return (
    <div
      style={{
        background: "#fff",
        padding: 24,
        borderRadius: 12,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        maxWidth: 520,
      }}
    >
      <h2>Chi tiết sinh viên</h2>
      <p>
        <b>Tên:</b> {student.name}
      </p>
      <p>
        <b>Email:</b> {student.email}
      </p>
      <p>
        <b>Điện thoại:</b> {student.phone}
      </p>
      <p>
        <b>Website:</b> {student.website}
      </p>
      <Link to=".." style={{ color: "purple", textDecoration: "underline" }}>
        ← Quay lại danh sách
      </Link>
    </div>
  );
};

export default StudentDetail;
