const express = require("express");
const app = express();

app.use(express.json());

// Data sementara di memori
let mhs = [{ id: 1, nama: "Sari" }];
let nextId = 2; // counter id terpisah, supaya id tidak kembar setelah DELETE

app.get("/", (req, res) => {
  res.send("Halo, Mahasiswa!");
});

// READ semua data -> 200
app.get("/mahasiswa", (req, res) => {
  res.json(mhs);
});

// READ satu data -> 200 / 404
app.get("/mahasiswa/:id", (req, res) => {
  const m = mhs.find((x) => x.id == req.params.id);
  if (!m) return res.status(404).json({ pesan: "Tidak ada" });
  res.json(m);
});

// CREATE -> 201 / 400
app.post("/mahasiswa", (req, res) => {
  if (!req.body || !req.body.nama) {
    return res.status(400).json({ pesan: "Field 'nama' wajib diisi" });
  }
  const baru = { id: nextId++, ...req.body };
  mhs.push(baru);
  res.status(201).json(baru);
});

// UPDATE -> 200 / 400 / 404
app.put("/mahasiswa/:id", (req, res) => {
  const m = mhs.find((x) => x.id == req.params.id);
  if (!m) return res.status(404).json({ pesan: "Tidak ada" });
  if (!req.body || !req.body.nama) {
    return res.status(400).json({ pesan: "Field 'nama' wajib diisi" });
  }
  m.nama = req.body.nama;
  res.json(m);
});

// DELETE -> 200 / 404
app.delete("/mahasiswa/:id", (req, res) => {
  const index = mhs.findIndex((x) => x.id == req.params.id);
  if (index === -1) return res.status(404).json({ pesan: "Tidak ada" });
  mhs.splice(index, 1);
  res.json({ pesan: "Data berhasil dihapus" });
});

app.listen(3000, () => {
  console.log("Jalan di :3000");
});