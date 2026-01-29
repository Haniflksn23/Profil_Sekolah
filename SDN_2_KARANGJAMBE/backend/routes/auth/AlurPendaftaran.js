const express = require("express");
const router = express.Router();
const connection = require("../../config/db");

// =========================
// GET ALL ALUR PENDAFTARAN
// =========================
router.get("/", (req, res) => {
  const sql = `
    SELECT * FROM alur_pendaftaran
    ORDER BY urutan ASC
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res
        .status(500)
        .json({ message: "Gagal mengambil data alur pendaftaran" });
    }

    res.json(results);
  });
});

// =========================
// GET BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM alur_pendaftaran WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE ALUR
// =========================
router.post("/", (req, res) => {
  const { judul, deskripsi, urutan } = req.body;

  const sql = `
    INSERT INTO alur_pendaftaran (judul, deskripsi, urutan)
    VALUES (?, ?, ?)
  `;

  connection.query(sql, [judul, deskripsi, urutan], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Alur pendaftaran berhasil ditambahkan",
      id: result.insertId,
    });
  });
});

// =========================
// UPDATE ALUR BY ID
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { judul, deskripsi, urutan } = req.body;

  const sql = `
    UPDATE alur_pendaftaran SET
      judul = ?,
      deskripsi = ?,
      urutan = ?
    WHERE id = ?
  `;

  connection.query(sql, [judul, deskripsi, urutan, id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.json({ message: "Alur pendaftaran berhasil diperbarui" });
  });
});

// =========================
// DELETE ALUR
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM alur_pendaftaran WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.json({ message: "Alur pendaftaran berhasil dihapus" });
  });
});

module.exports = router;
