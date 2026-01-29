const express = require("express");
const router = express.Router();
const connection = require("../../config/db");

// =========================
// GET ALL PESERTA MAGANG
// =========================
router.get("/", (req, res) => {
  const sql = `
    SELECT * FROM peserta_magang
    ORDER BY created_at DESC
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res
        .status(500)
        .json({ message: "Gagal mengambil data peserta magang" });
    }

    res.json(results);
  });
});

// =========================
// GET PESERTA MAGANG BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM peserta_magang WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res
        .status(404)
        .json({ message: "Peserta magang tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE PESERTA MAGANG
// =========================
router.post("/", (req, res) => {
  const {
    nama_lengkap,
    nim_nis,
    asal_instansi,
    jurusan,
    jenjang,
    jenis_kegiatan,
    no_hp,
    email,
    alamat,
  } = req.body;

  const sql = `
    INSERT INTO peserta_magang
    (
      nama_lengkap,
      nim_nis,
      asal_instansi,
      jurusan,
      jenjang,
      jenis_kegiatan,
      no_hp,
      email,
      alamat
    )
    VALUES (?,?,?,?,?,?,?,?,?)
  `;

  connection.query(
    sql,
    [
      nama_lengkap,
      nim_nis,
      asal_instansi,
      jurusan,
      jenjang,
      jenis_kegiatan,
      no_hp,
      email,
      alamat,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Peserta magang berhasil ditambahkan",
        id: result.insertId,
      });
    },
  );
});

// =========================
// UPDATE PESERTA MAGANG
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    nama_lengkap,
    nim_nis,
    asal_instansi,
    jurusan,
    jenjang,
    jenis_kegiatan,
    no_hp,
    email,
    alamat,
  } = req.body;

  const sql = `
    UPDATE peserta_magang SET
      nama_lengkap = ?,
      nim_nis = ?,
      asal_instansi = ?,
      jurusan = ?,
      jenjang = ?,
      jenis_kegiatan = ?,
      no_hp = ?,
      email = ?,
      alamat = ?
    WHERE id = ?
  `;

  connection.query(
    sql,
    [
      nama_lengkap,
      nim_nis,
      asal_instansi,
      jurusan,
      jenjang,
      jenis_kegiatan,
      no_hp,
      email,
      alamat,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ message: "Peserta magang tidak ditemukan" });
      }

      res.json({ message: "Data peserta magang berhasil diperbarui" });
    },
  );
});

// =========================
// DELETE PESERTA MAGANG
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM peserta_magang WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "Peserta magang tidak ditemukan" });
    }

    res.json({ message: "Peserta magang berhasil dihapus" });
  });
});

module.exports = router;
