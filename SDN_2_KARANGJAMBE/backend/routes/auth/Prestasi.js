const express = require("express");
const router = express.Router();
const upload = require("../../middleware/upload");
const connection = require("../../config/db");

// =========================
// GET ALL PRESTASI
// =========================
router.get("/", (req, res) => {
  const sql = `
    SELECT * FROM prestasi
    ORDER BY tahun DESC, created_at DESC
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Gagal mengambil data prestasi" });
    }

    res.json(results);
  });
});

// =========================
// GET PRESTASI BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM prestasi WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(404).json({ message: "Prestasi tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE PRESTASI
// =========================
router.post("/", upload.single("foto"), (req, res) => {
  const foto = req.file ? `/uploads/foto/${req.file.filename}` : null;

  const {
    nama_prestasi,
    jenis,
    tingkat,
    peraih,
    nama_peraih,
    kelas,
    tahun,
    deskripsi,
  } = req.body;

  const sql = `
    INSERT INTO prestasi
    (nama_prestasi,jenis,tingkat,peraih,nama_peraih,kelas,tahun,deskripsi,foto)
    VALUES (?,?,?,?,?,?,?,?,?)
  `;

  connection.query(
    sql,
    [
      nama_prestasi,
      jenis,
      tingkat,
      peraih,
      nama_peraih,
      kelas,
      tahun,
      deskripsi,
      foto,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Prestasi berhasil ditambahkan" });
    },
  );
});

// =========================
// UPDATE PRESTASI
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    nama_prestasi,
    jenis,
    tingkat,
    peraih,
    nama_peraih,
    kelas,
    tahun,
    deskripsi,
    foto,
  } = req.body;

  const sql = `
    UPDATE prestasi SET
      nama_prestasi = ?,
      jenis = ?,
      tingkat = ?,
      peraih = ?,
      nama_peraih = ?,
      kelas = ?,
      tahun = ?,
      deskripsi = ?,
      foto = ?
    WHERE id = ?
  `;

  connection.query(
    sql,
    [
      nama_prestasi,
      jenis,
      tingkat,
      peraih,
      nama_peraih,
      kelas,
      tahun,
      deskripsi,
      foto,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Prestasi tidak ditemukan" });
      }

      res.json({ message: "Prestasi berhasil diperbarui" });
    },
  );
});

// =========================
// DELETE PRESTASI
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM prestasi WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Prestasi tidak ditemukan" });
    }

    res.json({ message: "Prestasi berhasil dihapus" });
  });
});

module.exports = router;
