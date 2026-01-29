const express = require("express");
const router = express.Router();

// ===== AUTH / DATA SEKOLAH =====
router.use("/profil-sekolah", require("./auth/ProfilSekolah"));
router.use("/struktur-organisasi", require("./auth/StrukturOrganisasi"));
router.use("/guru", require("./auth/Guru"));
router.use("/agenda", require("./auth/AgendaKegiatan"));
router.use("/alur-pendaftaran", require("./auth/AlurPendaftaran"));
router.use("/hari-nasional", require("./auth/HariNasional"));
router.use("/pendaftaran-magang", require("./auth/PendaftaranMagang"));
router.use("/pengumuman", require("./auth/Pengumuman"));
router.use("/perlombaan", require("./auth/Perlombaan"));
router.use("/peserta-magang", require("./auth/PesertaMagang"));
router.use("/prestasi", require("./auth/Prestasi"));

module.exports = router;
