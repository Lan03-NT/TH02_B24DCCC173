import React from "react";
import { WeatherData } from "../types/weather";

interface Props {
  data: WeatherData | null;
  error?: string | null;
  loading: boolean;
}

const WeatherResult: React.FC<Props> = ({ data, error, loading }) => {
  if (loading) {
    return <div style={{ padding: 20, textAlign: "center" }}>Đang tải...</div>;
  }
  if (error) {
    return (
      <div style={{ padding: 20, color: "#c00", textAlign: "center" }}>
        {error}
      </div>
    );
  }
  if (!data) {
    return (
      <div style={{ padding: 20, textAlign: "center", color: "#555" }}>
        Chưa có dữ liệu thời tiết
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h3 style={{ margin: 0 }}>{data.city}</h3>
      <div style={{ marginTop: 10 }}>
        <p style={{ margin: "6px 0" }}>
          <strong>Nhiệt độ:</strong> {data.tempC}°C
        </p>
        {data.feelsLikeC && (
          <p style={{ margin: "6px 0" }}>
            <strong>Cảm giác như:</strong> {data.feelsLikeC}°C
          </p>
        )}
        {data.humidity && (
          <p style={{ margin: "6px 0" }}>
            <strong>Độ ẩm:</strong> {data.humidity}%
          </p>
        )}
        {data.description && (
          <p style={{ margin: "6px 0" }}>
            <strong>Mô tả:</strong> {data.description}
          </p>
        )}
      </div>
    </div>
  );
};

export default WeatherResult;
