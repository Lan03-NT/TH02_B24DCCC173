import React, { useState } from "react";
import axios from "axios";
import WeatherForm from "./WeatherForm";
import WeatherResult from "./WeatherResult";
import { WeatherData } from "../types/weather";

const WeatherApp: React.FC = () => {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (cityName: string) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      // encode city to be safe, call wttr.in json format
      const url = `https://wttr.in/${encodeURIComponent(cityName)}?format=j1`;
      const res = await axios.get(url);
      // wttr.in returns JSON with structure { current_condition: [ { temp_C, FeelsLikeC, humidity, weatherDesc: [{value}] } ], ... }
      const current = res.data?.current_condition?.[0];
      if (!current) {
        setError("Không tìm thấy dữ liệu thời tiết cho địa điểm này.");
        setLoading(false);
        return;
      }

      const weather: WeatherData = {
        city: cityName,
        tempC: current.temp_C ?? "",
        feelsLikeC: current.FeelsLikeC ?? "",
        humidity: current.humidity ?? "",
        description: Array.isArray(current.weatherDesc)
          ? current.weatherDesc[0]?.value ?? ""
          : "",
      };
      setData(weather);
    } catch (err: any) {
      // network or CORS or other errors
      console.error(err);
      setError("Lấy dữ liệu thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 1000, margin: "24px auto" }}>
      <div
        style={{
          background: "#fff",
          borderRadius: 8,
          padding: 28,
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        }}
      >
        <h1 style={{ margin: 0, fontSize: 40, color: "#111" }}>Thời tiết</h1>

        <div style={{ marginTop: 20 }}>
          <WeatherForm onSearch={fetchWeather} />
        </div>

        <div style={{ marginTop: 20, background: "#fafafa", borderRadius: 6 }}>
          <WeatherResult data={data} loading={loading} error={error} />
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;
