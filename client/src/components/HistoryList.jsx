import { useEffect, useState } from "react";
import api from "../api/axios";

function formatBytes(bytes) {
  if (!bytes) return "0 B";

  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return (bytes / Math.pow(k, i)).toFixed(2) + " " + sizes[i];
}

function ratioText(file) {
  const { originalSize, compressedSize, operation } = file;

  if (!originalSize) return "";

  if (operation === "compress") {
    const saved = ((1 - compressedSize / originalSize) * 100).toFixed(1);
    return `Saved ${saved}%`;
  }

  const expanded = ((compressedSize / originalSize - 1) * 100).toFixed(1);
  return `Expanded ${expanded}%`;
}

function displayName(file) {
  if (file.operation === "decompress") {
    return file.originalName.endsWith(".huff")
      ? file.originalName
      : file.originalName + ".huff";
  }
  return file.originalName;
}

function HistoryList({ refresh }) {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get("/files/history");
        setFiles([...res.data].reverse());
      } catch {
        console.error("Failed to fetch history");
      }
    };

    fetchHistory();
  }, [refresh]);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h3 className="text-2xl font-bold mb-6 text-white">
        📜 Compression History
      </h3>

      {files.length === 0 ? (
        <p className="text-gray-400">No history yet</p>
      ) : (
        <div className="space-y-4">
          {files.map((file) => (
            <div
              key={file._id}
              className="bg-gray-900 border border-gray-700 rounded-xl p-5 shadow-lg"
            >
              <div className="flex justify-between items-center">
                <p className="text-lg font-semibold text-white truncate">
                  {displayName(file)}
                </p>

                <span className="text-xs bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full">
                  {file.operation === "compress"
                    ? "Compressed"
                    : "Decompressed"}
                </span>
              </div>

              {file.operation === "decompress" && (
                <p className="text-xs text-gray-400 mt-1">
                  From: {file.originalName.replace(/\.huff$/, "")}
                </p>
              )}

              <div className="mt-3 text-sm text-gray-300 space-y-1">
                <p>
                  Input:{" "}
                  <span className="text-gray-100 font-medium">
                    {formatBytes(file.originalSize)}
                  </span>
                </p>

                <p>
                  Output:{" "}
                  <span className="text-green-400 font-medium">
                    {formatBytes(file.compressedSize)}
                  </span>
                </p>

                <p>
                  {file.operation === "compress"
                    ? "Compression:"
                    : "Expansion:"}{" "}
                  <span className="text-purple-400 font-semibold">
                    {ratioText(file)}
                  </span>
                </p>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                {new Date(file.date).toLocaleString()}
              </p>

              <div className="mt-4 flex justify-end">
                <a
                  href={file.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-lg"
                >
                  ⬇ Download
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HistoryList;