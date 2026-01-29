const express = require("express");
const router = express.Router();
const connection = require("../../config/db");

// =========================
// GET ALL / DEFAULT PROFILE
// =========================
router.get("/", (req, res) => {
  const sql = "SELECT * FROM profil_sekolah";

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Gagal mengambil data" });
    }

    res.json(results);
  });
});

// =========================
// GET PROFILE BY ID
// =========================
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM profil_sekolah WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.json(results[0]);
  });
});

// =========================
// CREATE PROFILE SEKOLAH
// =========================
router.post("/", (req, res) => {
  const data = req.body;

  const sql = `
    INSERT INTO profil_sekolah (
      nama_sekolah, npsn, alamat, desa, kecamatan,
      kabupaten, provinsi, kode_pos, email, no_telepon,
      deskripsi, sejarah, visi, misi
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
  `;

  connection.query(
    sql,
    [
      data.nama_sekolah,
      data.npsn,
      data.alamat,
      data.desa,
      data.kecamatan,
      data.kabupaten,
      data.provinsi,
      data.kode_pos,
      data.email,
      data.no_telepon,
      data.deskripsi,
      data.sejarah,
      data.visi,
      data.misi,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Profil sekolah berhasil ditambahkan",
        id: result.insertId,
      });
    },
  );
});

// =========================
// UPDATE PROFILE BY ID
// =========================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const data = req.body;

  const sql = `
    UPDATE profil_sekolah SET
      nama_sekolah = ?,
      npsn = ?,
      alamat = ?,
      desa = ?,
      kecamatan = ?,
      kabupaten = ?,
      provinsi = ?,
      kode_pos = ?,
      email = ?,
      no_telepon = ?,
      deskripsi = ?,
      sejarah = ?,
      visi = ?,
      misi = ?
    WHERE id = ?
  `;

  connection.query(
    sql,
    [
      data.nama_sekolah,
      data.npsn,
      data.alamat,
      data.desa,
      data.kecamatan,
      data.kabupaten,
      data.provinsi,
      data.kode_pos,
      data.email,
      data.no_telepon,
      data.deskripsi,
      data.sejarah,
      data.visi,
      data.misi,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Data tidak ditemukan" });
      }

      res.json({ message: "Profil sekolah berhasil diperbarui" });
    },
  );
});

// =========================
// DELETE PROFILE BY ID
// =========================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM profil_sekolah WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.json({ message: "Profil sekolah berhasil dihapus" });
  });
});

module.exports = router;
