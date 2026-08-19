const db = require("../config/db");

// 1. CREATE - Menambah Siswa Baru
exports.createSiswa = (req, res) => {
  const { nama, alamat, tgl_lahir, jurusan } = req.body;
  const query =
    "INSERT INTO data_siswa (nama, alamat, tgl_lahir, jurusan) VALUES (?, ?, ?, ?)";

  db.query(query, [nama, alamat, tgl_lahir, jurusan], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res
      .status(201)
      .json({ message: "Siswa berhasil ditambahkan", id: result.insertId });
  });
};

// 2. READ - Mengambil Semua Data Siswa
exports.getAllSiswa = (req, res) => {
  const query = "SELECT * FROM data_siswa";

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// 3. READ - Mengambil Satu Data Siswa Berdasarkan ID
exports.getSiswaById = (req, res) => {
  const query = "SELECT * FROM data_siswa WHERE id = ?";

  db.query(query, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0)
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    res.json(result[0]);
  });
};

// 4. UPDATE - Mengubah Data Siswa
exports.updateSiswa = (req, res) => {
  const { nama, alamat, tgl_lahir, jurusan } = req.body;
  const query =
    "UPDATE data_siswa SET nama = ?, alamat = ?, tgl_lahir = ?, jurusan = ? WHERE id = ?";

  db.query(
    query,
    [nama, alamat, tgl_lahir, jurusan, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Siswa tidak ditemukan" });
      res.json({ message: "Data siswa berhasil diperbarui" });
    },
  );
};

// 5. DELETE - Menghapus Data Siswa
exports.deleteSiswa = (req, res) => {
  const query = "DELETE FROM data_siswa WHERE id = ?";

  db.query(query, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    res.json({ message: "Siswa berhasil dihapus" });
  });
};
