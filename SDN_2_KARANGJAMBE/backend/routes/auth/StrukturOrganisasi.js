const express = require("express");
const router = express.Router();
const connection = require("../../config/db");

// =========================
// GET ALL STRUKTUR ORGANISASI
// =========================
router.get("/", (req, res) => {
  const sql = `
    SELECT * FROM struktur_organisasi
    ORDER BY urutan ASC
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Gagal mengambil data" });
    }

    res.json(results);
  });
});

// =========================
// GET BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM struktur_organisasi WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE DATA
// =========================
router.post("/", (req, res) => {
  const { nama, jabatan, urutan } = req.body;

  const sql = `
    INSERT INTO struktur_organisasi (nama, jabatan, urutan)
    VALUES (?, ?, ?)
  `;

  connection.query(sql, [nama, jabatan, urutan], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Data struktur organisasi berhasil ditambahkan",
      id: result.insertId,
    });
  });
});

// =========================
// UPDATE BY ID
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nama, jabatan, urutan } = req.body;

  const sql = `
    UPDATE struktur_organisasi SET
      nama = ?,
      jabatan = ?,
      urutan = ?
    WHERE id = ?
  `;

  connection.query(sql, [nama, jabatan, urutan, id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.json({ message: "Data berhasil diperbarui" });
  });
});

// =========================
// DELETE BY ID
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM struktur_organisasi WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.json({ message: "Data berhasil dihapus" });
  });
});

module.exports = router;
