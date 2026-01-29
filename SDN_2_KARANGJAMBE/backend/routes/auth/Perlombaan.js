const express = require("express");
const router = express.Router();
const connection = require("../../config/db");

// =========================
// GET ALL PERLOMBAAN
// =========================
router.get("/", (req, res) => {
  const sql = `
    SELECT * FROM perlombaan
    ORDER BY tanggal_mulai DESC, created_at DESC
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res
        .status(500)
        .json({ message: "Gagal mengambil data perlombaan" });
    }

    res.json(results);
  });
});

// =========================
// GET PERLOMBAAN BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM perlombaan WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res
        .status(404)
        .json({ message: "Data perlombaan tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE PERLOMBAAN
// =========================
router.post("/", (req, res) => {
  const {
    nama_lomba,
    penyelenggara,
    tingkat,
    kategori,
    tanggal_mulai,
    tanggal_selesai,
    lokasi,
    deskripsi,
    status,
  } = req.body;

  const sql = `
    INSERT INTO perlombaan
    (
      nama_lomba,
      penyelenggara,
      tingkat,
      kategori,
      tanggal_mulai,
      tanggal_selesai,
      lokasi,
      deskripsi,
      status
    )
    VALUES (?,?,?,?,?,?,?,?,?)
  `;

  connection.query(
    sql,
    [
      nama_lomba,
      penyelenggara,
      tingkat,
      kategori,
      tanggal_mulai,
      tanggal_selesai,
      lokasi,
      deskripsi,
      status || "Akan Datang",
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Data perlombaan berhasil ditambahkan",
        id: result.insertId,
      });
    },
  );
});

// =========================
// UPDATE PERLOMBAAN
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    nama_lomba,
    penyelenggara,
    tingkat,
    kategori,
    tanggal_mulai,
    tanggal_selesai,
    lokasi,
    deskripsi,
    status,
  } = req.body;

  const sql = `
    UPDATE perlombaan SET
      nama_lomba = ?,
      penyelenggara = ?,
      tingkat = ?,
      kategori = ?,
      tanggal_mulai = ?,
      tanggal_selesai = ?,
      lokasi = ?,
      deskripsi = ?,
      status = ?
    WHERE id = ?
  `;

  connection.query(
    sql,
    [
      nama_lomba,
      penyelenggara,
      tingkat,
      kategori,
      tanggal_mulai,
      tanggal_selesai,
      lokasi,
      deskripsi,
      status,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ message: "Data perlombaan tidak ditemukan" });
      }

      res.json({ message: "Data perlombaan berhasil diperbarui" });
    },
  );
});

// =========================
// DELETE PERLOMBAAN
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM perlombaan WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "Data perlombaan tidak ditemukan" });
    }

    res.json({ message: "Data perlombaan berhasil dihapus" });
  });
});

module.exports = router;
