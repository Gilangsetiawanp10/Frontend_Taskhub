import React from "react";
import api from "../api/axios";

export default function TaskList({ tasks, getTasks }) {
  const token = localStorage.getItem("token");

  const handleSelesai = async (id) => {
    try {
      await api.put(
        `/tasks/${id}/selesaikan`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      getTasks();
    } catch {
      alert("Gagal menandai tugas sebagai selesai.");
    }
  };

  const formatDate = (d) => {
    if (!d) return "-";
    try {
      return new Date(d).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return d;
    }
  };

  const priorityClass = (p) =>
    p === "tinggi"
      ? "bg-red-100 text-red-800"
      : p === "sedang"
      ? "bg-amber-100 text-amber-800"
      : "bg-green-100 text-green-800";

  return (
    <div className="space-y-3">
      {tasks.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          Belum ada tugas — tambahkan tugas pertama Anda.
        </div>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 rounded-xl border border-gray-100 bg-white/80 shadow-sm transition hover:shadow-md`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-md font-semibold text-gray-800 truncate">
                        {task.judul}
                      </h4>
                      <div
                        className={`text-xs font-medium px-2 py-1 rounded-full ${priorityClass(
                          task.prioritas
                        )}`}
                      >
                        {task.prioritas.charAt(0).toUpperCase() +
                          task.prioritas.slice(1)}
                      </div>
                    </div>
                    {task.deskripsi && (
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                        {task.deskripsi}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-indigo-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1z" />
                    </svg>
                    <span>{formatDate(task.tanggal_deadline)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        task.selesai
                          ? "bg-green-100 text-green-800"
                          : "bg-indigo-50 text-indigo-700"
                      }`}
                    >
                      {task.selesai ? "Selesai" : "Aktif"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!task.selesai ? (
                  <button
                    onClick={() => handleSelesai(task.id)}
                    className="inline-flex items-center gap-2 bg-indigo-600 text-white px-3 py-2 rounded-lg shadow-sm hover:bg-indigo-700 transition text-sm"
                  >
                    Tandai Selesai
                  </button>
                ) : (
                  <button
                    disabled
                    className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 px-3 py-2 rounded-lg text-sm"
                  >
                    Sudah Selesai
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
