const express = require("express");
const router = express.Router();
const connection = require("../../config/db");

// =========================
// GET ALL HARI NASIONAL
// =========================
router.get("/", (req, res) => {
  const sql = `
    SELECT * FROM hari_nasional
    ORDER BY tanggal ASC
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res
        .status(500)
        .json({ message: "Gagal mengambil data hari nasional" });
    }

    res.json(results);
  });
});

// =========================
// GET HARI NASIONAL BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM hari_nasional WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res
        .status(404)
        .json({ message: "Data hari nasional tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE HARI NASIONAL
// =========================
router.post("/", (req, res) => {
  const { nama_hari, tanggal, deskripsi } = req.body;

  const sql = `
    INSERT INTO hari_nasional (nama_hari, tanggal, deskripsi)
    VALUES (?, ?, ?)
  `;

  connection.query(sql, [nama_hari, tanggal, deskripsi], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Hari nasional berhasil ditambahkan",
      id: result.insertId,
    });
  });
});

// =========================
// UPDATE HARI NASIONAL BY ID
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nama_hari, tanggal, deskripsi } = req.body;

  const sql = `
    UPDATE hari_nasional SET
      nama_hari = ?,
      tanggal = ?,
      deskripsi = ?
    WHERE id = ?
  `;

  connection.query(sql, [nama_hari, tanggal, deskripsi, id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "Data hari nasional tidak ditemukan" });
    }

    res.json({ message: "Hari nasional berhasil diperbarui" });
  });
});

// =========================
// DELETE HARI NASIONAL
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM hari_nasional WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "Data hari nasional tidak ditemukan" });
    }

    res.json({ message: "Hari nasional berhasil dihapus" });
  });
});

module.exports = router;
