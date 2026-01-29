const express = require("express");
const router = express.Router();
const upload = require("../../middleware/upload");
const connection = require("../../config/db");

// =========================
// GET ALL PENGUMUMAN
// =========================
router.get("/", (req, res) => {
  const sql = `
    SELECT * FROM pengumuman
    ORDER BY tanggal_publish DESC, created_at DESC
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res
        .status(500)
        .json({ message: "Gagal mengambil data pengumuman" });
    }

    res.json(results);
  });
});

// =========================
// GET PENGUMUMAN BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM pengumuman WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(404).json({ message: "Pengumuman tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE PENGUMUMAN
// =========================
router.post("/", upload.single("file_pengumuman"), (req, res) => {
  const file = req.file ? `/uploads/file/${req.file.filename}` : null;

  const { judul, isi, kategori, tanggal_publish } = req.body;

  const sql = `
    INSERT INTO pengumuman
    (judul,isi,kategori,tanggal_publish,file_pengumuman)
    VALUES (?,?,?,?,?)
  `;

  connection.query(
    sql,
    [judul, isi, kategori || "Umum", tanggal_publish, file],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Pengumuman berhasil ditambahkan" });
    },
  );
});

// =========================
// UPDATE PENGUMUMAN
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { judul, isi, kategori, tanggal_publish, file_pengumuman } = req.body;

  const sql = `
    UPDATE pengumuman SET
      judul = ?,
      isi = ?,
      kategori = ?,
      tanggal_publish = ?,
      file_pengumuman = ?
    WHERE id = ?
  `;

  connection.query(
    sql,
    [judul, isi, kategori, tanggal_publish, file_pengumuman, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Pengumuman tidak ditemukan" });
      }

      res.json({ message: "Pengumuman berhasil diperbarui" });
    },
  );
});

// =========================
// DELETE PENGUMUMAN
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM pengumuman WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Pengumuman tidak ditemukan" });
    }

    res.json({ message: "Pengumuman berhasil dihapus" });
  });
});

module.exports = router;
