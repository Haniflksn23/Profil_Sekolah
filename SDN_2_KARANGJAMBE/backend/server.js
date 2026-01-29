const express = require("express");
const cors = require("cors");

require("./config/db");

const app = express();

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== ROUTES =====
app.use("/api", require("./routes"));

// ===== TEST SERVER =====
app.get("/", (req, res) => {
  res.send("Backend SDN 2 Karangjambe aktif 🚀");
});

// ===== RUN SERVER =====
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running di http://localhost:${PORT}`);
});
