const express = require("express");
const app = express();
const cors = require("cors");
const siswaRoute = require("./routes/siswaRoute");
const port = 3000;

app.use(cors());
app.use(express.json());

app.use("/siswa", siswaRoute);

app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ error: err.message || "internal Server Error" });
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
