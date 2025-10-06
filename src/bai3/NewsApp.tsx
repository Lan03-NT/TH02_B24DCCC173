import React, { useEffect, useState } from "react";
import axios from "axios";
import type { NewsItem, NewsResponse } from "../types/news";

const card: React.CSSProperties = {
  background: "#fff",
  borderRadius: 12,
  padding: 16,
  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  display: "grid",
  gridTemplateColumns: "140px 1fr",
  gap: 16,
};

const NewsApp: React.FC = () => {
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextUrl, setNextUrl] = useState<string | null>(null);

  const fetchArticles = async (
    url = "https://api.spaceflightnewsapi.net/v4/articles?limit=10"
  ) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get<NewsResponse>(url);
      setArticles(res.data.results);
      setNextUrl(res.data.next);
    } catch {
      setError("Không thể tải dữ liệu tin tức");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  if (loading) return <p style={{ padding: 20 }}>Đang tải tin tức...</p>;
  if (error) return <p style={{ padding: 20, color: "#c00" }}>{error}</p>;

  return (
    <div style={{ maxWidth: 900, margin: "24px auto", padding: 20 }}>
      <h2 style={{ marginTop: 0 }}>Tin tức vũ trụ (Spaceflight News)</h2>

      <div style={{ display: "grid", gap: 16 }}>
        {articles.map((n) => (
          <div key={n.id} style={card}>
            {n.image_url ? (
              <img
                src={n.image_url}
                alt={n.title}
                style={{
                  width: "100%",
                  height: 120,
                  objectFit: "cover",
                  borderRadius: 8,
                }}
                loading="lazy"
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: 120,
                  borderRadius: 8,
                  background: "#f2f2f2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  color: "#777",
                }}
              >
                No image
              </div>
            )}

            <div>
              <h3 style={{ margin: "0 0 8px" }}>{n.title}</h3>
              <p style={{ margin: "0 0 8px", color: "#555" }}>
                {n.summary?.length > 220
                  ? n.summary.slice(0, 220) + "…"
                  : n.summary}
              </p>
              <p style={{ margin: "0 0 12px", fontSize: 13, color: "#666" }}>
                Nguồn: <b>{n.news_site}</b> •{" "}
                {new Date(n.published_at).toLocaleString()}
              </p>
              <a
                href={n.url}
                target="_blank"
                rel="noreferrer"
                style={{ color: "#0d6efd" }}
              >
                Đọc chi tiết →
              </a>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <button
          onClick={() => fetchArticles()}
          style={{ padding: "8px 12px", marginRight: 8 }}
        >
          Tải lại
        </button>
        <button
          onClick={() => nextUrl && fetchArticles(nextUrl)}
          disabled={!nextUrl}
          style={{ padding: "8px 12px", opacity: nextUrl ? 1 : 0.6 }}
        >
          Trang tiếp theo
        </button>
      </div>
    </div>
  );
};

export default NewsApp;
