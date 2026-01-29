const express = require("express");
const router = express.Router();
const upload = require("../../middleware/upload");
const connection = require("../../config/db");

// =========================
// GET ALL PENDAFTARAN MAGANG
// =========================
router.get("/", (req, res) => {
  const sql = `
    SELECT * FROM pendaftaran_magang
    ORDER BY created_at DESC
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res
        .status(500)
        .json({ message: "Gagal mengambil data pendaftaran magang" });
    }

    res.json(results);
  });
});

// =========================
// GET BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM pendaftaran_magang WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res
        .status(404)
        .json({ message: "Data pendaftaran magang tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE PENDAFTARAN MAGANG
// =========================
router.post("/", upload.single("surat_pengantar"), (req, res) => {
  const surat = req.file ? `/uploads/file/${req.file.filename}` : null;

  const {
    peserta_id,
    tanggal_daftar,
    tanggal_mulai,
    tanggal_selesai,
    status,
    keterangan,
  } = req.body;

  const sql = `
    INSERT INTO pendaftaran_magang
    (peserta_id,tanggal_daftar,tanggal_mulai,tanggal_selesai,surat_pengantar,status,keterangan)
    VALUES (?,?,?,?,?,?,?)
  `;

  connection.query(
    sql,
    [
      peserta_id,
      tanggal_daftar,
      tanggal_mulai,
      tanggal_selesai,
      surat,
      status || "Diajukan",
      keterangan,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Pendaftaran magang berhasil" });
    },
  );
});

// =========================
// UPDATE PENDAFTARAN MAGANG
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    tanggal_mulai,
    tanggal_selesai,
    surat_pengantar,
    status,
    keterangan,
  } = req.body;

  const sql = `
    UPDATE pendaftaran_magang SET
      tanggal_mulai = ?,
      tanggal_selesai = ?,
      surat_pengantar = ?,
      status = ?,
      keterangan = ?
    WHERE id = ?
  `;

  connection.query(
    sql,
    [tanggal_mulai, tanggal_selesai, surat_pengantar, status, keterangan, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ message: "Data pendaftaran magang tidak ditemukan" });
      }

      res.json({ message: "Pendaftaran magang berhasil diperbarui" });
    },
  );
});

// =========================
// UPDATE STATUS SAJA (ADMIN)
// =========================
router.put("/status/:id", (req, res) => {
  const { id } = req.params;
  const { status, keterangan } = req.body;

  const sql = `
    UPDATE pendaftaran_magang SET
      status = ?,
      keterangan = ?
    WHERE id = ?
  `;

  connection.query(sql, [status, keterangan, id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Status pendaftaran berhasil diperbarui" });
  });
});

// =========================
// DELETE
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM pendaftaran_magang WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "Data pendaftaran magang tidak ditemukan" });
    }

    res.json({ message: "Pendaftaran magang berhasil dihapus" });
  });
});

module.exports = router;
