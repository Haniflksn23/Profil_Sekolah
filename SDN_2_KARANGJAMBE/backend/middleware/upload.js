const multer = require("multer");
const path = require("path");

// ======================
// STORAGE
// ======================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, "uploads/file");
    } else {
      cb(null, "uploads/foto");
    }
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + "-" + file.fieldname + ext);
  },
});

// ======================
// FILE FILTER
// ======================
const fileFilter = (req, file, cb) => {
  const fotoTypes = /jpg|jpeg|png/;
  const pdfType = /pdf/;

  const ext = path.extname(file.originalname).toLowerCase();
  const mime = file.mimetype;

  if (mime === "application/pdf" && pdfType.test(ext)) {
    cb(null, true);
  } else if (mime.startsWith("image/") && fotoTypes.test(ext)) {
    cb(null, true);
  } else {
    cb(new Error("File harus JPG, JPEG, PNG, atau PDF"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
});

module.exports = upload;
