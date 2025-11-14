// reminder.js
import fetch from "node-fetch"; // untuk ambil data dari API

// Ambil token dari argumen command line
const token = process.argv[2];

if (!token) {
  console.log("❌ Harap masukkan token login Anda.");
  console.log("Contoh penggunaan:");
  console.log("   node reminder.js <token>");
  process.exit(1); 
}

// URL API
const API_URL = "http://localhost:8000/api/tasks/reminder"; 

async function getReminders() {
  try {
    // Fetch data dari API
    const response = await fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Gagal fetch API. Status: ${response.status}`);
    }

    const tasks = await response.json();

    if (tasks.length === 0) {
      console.log("✅ Tidak ada task dengan deadline besok.");
      return;
    }

    console.log(`🗓️ Task dengan deadline besok (${tasks.length}):`);
    console.log("──────────────────────────────────────────────");

    tasks.forEach((task) => {
      if (task.butuh_perhatian === true) {
        // \x1b[31m = merah, \x1b[0m = reset warna
        console.log(`\x1b[31mPERHATIAN:\x1b[0m ${task.judul} - Deadline Besok`);
      } else {
        console.log(`• ${task.judul} - Deadline Besok`);
      }
    });
  } catch (error) {
    console.error("❌ Terjadi kesalahan:", error.message);
  }
}

// Jalankan fungsi
getReminders();
