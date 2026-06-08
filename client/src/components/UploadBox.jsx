import { useState } from "react";
import api from "../api/axios";

function formatBytes(bytes) {
  if (!bytes) return "";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return (bytes / Math.pow(k, i)).toFixed(2) + " " + sizes[i];
}

function UploadBox({ endpoint, label, onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file || loading) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await api.post(endpoint, formData);

      // 🔥 Notify parent (Dashboard) to refresh history
      if (onUploadSuccess) {
        onUploadSuccess();
      }

      // Open processed file
      window.open(res.data.downloadUrl, "_blank");

      // Clear selected file after success
      setFile(null);

    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-blue-500/20 transition max-w-md">

      <h3 className="text-xl font-bold text-white mb-5">
        📤 {label}
      </h3>

      {/* File Picker */}
      <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-600 rounded-lg p-6 cursor-pointer hover:border-blue-500 transition">

        <span className="text-gray-400 text-sm mb-2">
          Click to choose a file
        </span>

        {file ? (
          <div className="text-center">
            <p className="text-white font-medium truncate max-w-xs">
              {file.name}
            </p>
            <p className="text-xs text-gray-400">
              {formatBytes(file.size)}
            </p>
          </div>
        ) : (
          <p className="text-gray-500 text-xs">
            Any supported file
          </p>
        )}

        <input
          type="file"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />
      </label>

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="w-full mt-5 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-400 text-white font-semibold py-2 rounded-lg transition"
      >
        {loading ? "Processing..." : "Upload & Process"}
      </button>
    </div>
  );
}

export default UploadBox;