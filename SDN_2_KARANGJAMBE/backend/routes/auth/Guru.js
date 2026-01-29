const express = require("express");
const router = express.Router();
const upload = require("../../middleware/upload");
const connection = require("../../config/db");

// =========================
// GET ALL GURU
// =========================
router.get("/", (req, res) => {
  const sql = "SELECT * FROM guru ORDER BY nama ASC";

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Gagal mengambil data" });
    }

    res.json(results);
  });
});

// =========================
// GET GURU BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM guru WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(404).json({ message: "Data guru tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE GURU
// =========================
router.post("/", upload.single("foto"), (req, res) => {
  const foto = req.file ? `/uploads/foto/${req.file.filename}` : null;

  const {
    nama,
    nip,
    jabatan,
    jenis_kelamin,
    tempat_lahir,
    tanggal_lahir,
    pendidikan_terakhir,
    mata_pelajaran,
  } = req.body;

  const sql = `
    INSERT INTO guru
    (nama,nip,jabatan,jenis_kelamin,tempat_lahir,tanggal_lahir,pendidikan_terakhir,mata_pelajaran,foto)
    VALUES (?,?,?,?,?,?,?,?,?)
  `;

  connection.query(
    sql,
    [
      nama,
      nip,
      jabatan,
      jenis_kelamin,
      tempat_lahir,
      tanggal_lahir,
      pendidikan_terakhir,
      mata_pelajaran,
      foto,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Guru berhasil ditambahkan", id: result.insertId });
    },
  );
});

// =========================
// UPDATE GURU BY ID
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    nama,
    nip,
    jabatan,
    jenis_kelamin,
    tempat_lahir,
    tanggal_lahir,
    pendidikan_terakhir,
    mata_pelajaran,
    foto,
  } = req.body;

  const sql = `
    UPDATE guru SET
      nama = ?,
      nip = ?,
      jabatan = ?,
      jenis_kelamin = ?,
      tempat_lahir = ?,
      tanggal_lahir = ?,
      pendidikan_terakhir = ?,
      mata_pelajaran = ?,
      foto = ?
    WHERE id = ?
  `;

  connection.query(
    sql,
    [
      nama,
      nip,
      jabatan,
      jenis_kelamin,
      tempat_lahir,
      tanggal_lahir,
      pendidikan_terakhir,
      mata_pelajaran,
      foto,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Data guru tidak ditemukan" });
      }

      res.json({ message: "Data guru berhasil diperbarui" });
    },
  );
});

// =========================
// DELETE GURU
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM guru WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data guru tidak ditemukan" });
    }

    res.json({ message: "Data guru berhasil dihapus" });
  });
});

module.exports = router;
