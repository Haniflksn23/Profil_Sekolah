const express = require("express");
const router = express.Router();
const connection = require("../../config/db");

// =========================
// GET ALL KEGIATAN
// =========================
router.get("/", (req, res) => {
  const sql = `
    SELECT * FROM agenda_kegiatan
    ORDER BY tanggal_mulai DESC
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Gagal mengambil data kegiatan" });
    }

    res.json(results);
  });
});

// =========================
// GET KEGIATAN BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM agenda_kegiatan WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(404).json({ message: "Kegiatan tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE KEGIATAN
// =========================
router.post("/", (req, res) => {
  const {
    judul_kegiatan,
    deskripsi,
    tanggal_mulai,
    tanggal_selesai,
    lokasi,
    penanggung_jawab,
  } = req.body;

  const sql = `
    INSERT INTO agenda_kegiatan (
      judul_kegiatan, deskripsi,
      tanggal_mulai, tanggal_selesai,
      lokasi, penanggung_jawab
    ) VALUES (?,?,?,?,?,?)
  `;

  connection.query(
    sql,
    [
      judul_kegiatan,
      deskripsi,
      tanggal_mulai,
      tanggal_selesai,
      lokasi,
      penanggung_jawab,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Kegiatan sekolah berhasil ditambahkan",
        id: result.insertId,
      });
    },
  );
});

// =========================
// UPDATE KEGIATAN BY ID
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    judul_kegiatan,
    deskripsi,
    tanggal_mulai,
    tanggal_selesai,
    lokasi,
    penanggung_jawab,
  } = req.body;

  const sql = `
    UPDATE agenda_kegiatan SET
      judul_kegiatan = ?,
      deskripsi = ?,
      tanggal_mulai = ?,
      tanggal_selesai = ?,
      lokasi = ?,
      penanggung_jawab = ?
    WHERE id = ?
  `;

  connection.query(
    sql,
    [
      judul_kegiatan,
      deskripsi,
      tanggal_mulai,
      tanggal_selesai,
      lokasi,
      penanggung_jawab,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Kegiatan tidak ditemukan" });
      }

      res.json({ message: "Kegiatan sekolah berhasil diperbarui" });
    },
  );
});

// =========================
// DELETE KEGIATAN
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM agenda_kegiatan WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Kegiatan tidak ditemukan" });
    }

    res.json({ message: "Kegiatan sekolah berhasil dihapus" });
  });
});

module.exports = router;
