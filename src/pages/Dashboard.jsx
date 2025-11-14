import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard({ setToken }) {
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all"); 
  const [priorityFilter, setPriorityFilter] = useState("all"); 
  const [deadlineFilter, setDeadlineFilter] = useState("all"); 
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const getTasks = async () => {
    const res = await api.get("/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(res.data);
  };

  const logout = async () => {
    await api.post("/logout", {}, { headers: { Authorization: `Bearer ${token}` } });
    localStorage.removeItem("token");
    if (setToken) setToken(null);
    navigate("/");
  };

  useEffect(() => {
    getTasks();
  }, []);

  const isSameDay = (d1, d2) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const filterByDeadline = (task, filter) => {
    if (!filter || filter === "all") return true;
    if (!task.tanggal_deadline) return false;
    const td = new Date(task.tanggal_deadline);
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (filter === "today") {
      return isSameDay(td, startOfToday);
    }
    if (filter === "week") {
      const end = new Date(startOfToday);
      end.setDate(end.getDate() + 7);
      return td >= startOfToday && td < end;
    }
    if (filter === "overdue") {
      // overdue and not finished
      return td < startOfToday && !task.selesai;
    }
    return true;
  };

  const filteredTasks = tasks.filter((t) => {
    const statusOk =
      statusFilter === "all" ? true : statusFilter === "aktif" ? !t.selesai : t.selesai;
    const priorityOk = priorityFilter === "all" ? true : t.prioritas === priorityFilter;
    const deadlineOk = filterByDeadline(t, deadlineFilter);
    return statusOk && priorityOk && deadlineOk;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-md">
              TH
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-gray-800">TaskHub+</h1>
              <p className="text-sm text-gray-500">Dashboard TaskHub+</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-50 transition"
            >
              Logout
            </button>
          </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="md:col-span-1 bg-white/90 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow">
            <h2 className="text-lg font-medium text-gray-800 mb-3">Buat Tugas Baru</h2>
            <div className="text-sm text-gray-500 mb-4">Tambahkan tugas dan atur prioritas Anda.</div>
            <TaskForm getTasks={getTasks} />
          </section>

          <section className="md:col-span-2 bg-white/90 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-medium text-gray-800">Daftar Tugas</h2>
                <p className="text-sm text-gray-500">Semua tugas Anda saat ini</p>
              </div>
              <div className="text-sm text-gray-500">
                {filteredTasks.length} dari {tasks.length} tugas
              </div>
            </div>

            {/* Filter bar */}
            <div className="mb-4 flex flex-col md:flex-row items-start md:items-center gap-3 justify-between">
              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="text-sm text-gray-600">Filter:</div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white text-gray-800 text-sm"
                >
                  <option value="all">Semua Status</option>
                  <option value="aktif">Aktif</option>
                  <option value="selesai">Selesai</option>
                </select>

                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white text-gray-800 text-sm"
                >
                  <option value="all">Semua Prioritas</option>
                  <option value="rendah">Rendah</option>
                  <option value="sedang">Sedang</option>
                  <option value="tinggi">Tinggi</option>
                </select>

                <select
                  value={deadlineFilter}
                  onChange={(e) => setDeadlineFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white text-gray-800 text-sm"
                >
                  <option value="all">Semua Deadline</option>
                  <option value="today">Hari Ini</option>
                  <option value="week">Minggu Ini</option>
                  <option value="overdue">Terlewat</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setStatusFilter("all");
                    setPriorityFilter("all");
                    setDeadlineFilter("all");
                  }}
                  className="px-3 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg shadow-sm hover:bg-gray-50 text-sm"
                >
                  Reset Filters
                </button>
                <button
                  onClick={() => getTasks()}
                  className="px-3 py-2 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-lg shadow-sm hover:bg-indigo-100 text-sm"
                >
                  Refresh
                </button>
              </div>
            </div>

            <div className="h-[60vh] overflow-auto pr-2">
              <TaskList tasks={filteredTasks} getTasks={getTasks} />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
