// frontend/src/pages/AdminDashboard.js
import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import API from "../services/api";
import "chart.js/auto";

const AdminDashboard = () => {
  const [data, setData] = useState({ labels: [], datasets: [] });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // 📊 Fetch analytics data
  const fetchAnalytics = async () => {
    try {
      const res = await API.get("/admin/analytics"); // backend route
      setData({
        labels: res.data.categories,
        datasets: [
          {
            label: "Books Sold",
            data: res.data.sales,
            backgroundColor: [
              "rgba(75,192,192,0.6)",
              "rgba(255,99,132,0.6)",
              "rgba(54,162,235,0.6)",
              "rgba(255,206,86,0.6)",
            ],
          },
        ],
      });
    } catch (err) {
      console.error("Analytics fetch failed", err);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  // 📁 Upload CSV
  const handleUpload = async () => {
    if (!file) return alert("Please select a CSV file first!");
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      await API.post("/books/upload", form); // backend route using multer
      alert("📚 Books uploaded successfully!");
      fetchAnalytics(); // Refresh chart
    } catch (err) {
      console.error(err);
      alert("Upload failed. Please check file format.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">📊 Admin Dashboard</h2>

      {/* Chart Section */}
      <div className="card p-4 mb-4 shadow-sm">
        <h5>Sales Analytics</h5>
        <Bar data={data} />
      </div>

      {/* Upload Section */}
      <div className="card p-4 shadow-sm">
        <h5>Bulk Upload Books (CSV)</h5>
        <p className="text-muted mb-2">
          Upload a CSV file with columns like: title, author, genre, price, imageURL
        </p>
        <input
          type="file"
          accept=".csv"
          className="form-control mb-3"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button
          className="btn btn-primary"
          onClick={handleUpload}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
