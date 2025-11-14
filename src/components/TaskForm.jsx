import React, { useState } from "react";
import api from "../api/axios";

export default function TaskForm({ getTasks }) {
  const [form, setForm] = useState({
    judul: "",
    deskripsi: "",
    tanggal_deadline: "",
    prioritas: "rendah",
  });
  const token = localStorage.getItem("token");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/tasks", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Task berhasil ditambahkan!");
      setForm({ judul: "", deskripsi: "", tanggal_deadline: "", prioritas: "rendah" });
      getTasks();
    } catch {
      alert("Gagal menambah task!");
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow">
      <h3 className="text-lg font-medium text-gray-800 mb-4">Tambah Task</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1" htmlFor="judul">
            Judul
          </label>
          <input
            id="judul"
            name="judul"
            placeholder="Contoh: Kerjakan laporan mingguan"
            value={form.judul}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white text-gray-800"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1" htmlFor="deskripsi">
            Deskripsi
          </label>
          <textarea
            id="deskripsi"
            name="deskripsi"
            placeholder="Detail tugas (opsional)"
            value={form.deskripsi}
            onChange={handleChange}
            rows="3"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white text-gray-800 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1" htmlFor="tanggal_deadline">
              Tanggal Deadline
            </label>
            <input
              id="tanggal_deadline"
              name="tanggal_deadline"
              type="date"
              value={form.tanggal_deadline}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white text-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1" htmlFor="prioritas">
              Prioritas
            </label>
            <select
              id="prioritas"
              name="prioritas"
              value={form.prioritas}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white text-gray-800"
            >
              <option value="rendah">Rendah</option>
              <option value="sedang">Sedang</option>
              <option value="tinggi">Tinggi</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() =>
              setForm({
                judul: "",
                deskripsi: "",
                tanggal_deadline: "",
                prioritas: "rendah",
              })
            }
            className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg shadow-sm hover:bg-gray-50 transition"
          >
            Reset
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
          >
            Tambah
          </button>
        </div>
      </form>
    </div>
  );
}
