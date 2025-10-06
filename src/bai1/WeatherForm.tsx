import React, { useState } from "react";

interface Props {
  onSearch: (city: string) => void;
}

const WeatherForm: React.FC<Props> = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = city.trim();
    if (!v) return;
    onSearch(v);
  };

  return (
    <form
      onSubmit={submit}
      style={{ display: "flex", alignItems: "center", gap: 8 }}
    >
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Nhập tên thành phố..."
        style={{
          padding: "10px 12px",
          borderRadius: 4,
          border: "1px solid #ddd",
          minWidth: 300,
          boxSizing: "border-box",
        }}
      />
      <button
        type="submit"
        style={{
          padding: "8px 14px",
          backgroundColor: "#0d6efd",
          color: "white",
          border: "none",
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        Xem
      </button>
    </form>
  );
};

export default WeatherForm;
