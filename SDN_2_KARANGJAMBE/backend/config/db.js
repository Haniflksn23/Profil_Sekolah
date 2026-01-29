const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_profil_sekolah",
  port: 3307,
});

connection.connect((err) => {
  if (err) {
    console.error("Koneksi database gagal ❌", err);
  } else {
    console.log("Database connected ✅");
  }
});

module.exports = connection;
