const db = require('mysql2');

// Menghilangkan magic number
const MIN_NAME_LENGTH = 5;

// Memisahkan fungsi validasi agar kode lebih modular
const validateEventInput = (name, date) => {
  if (!name) return "Name required";
  if (name.length <= MIN_NAME_LENGTH) return "Name too short";
  if (!date) return "Date required";
  return null;
};

const createEvent = async (req, res) => {
  const { name, date } = req.body;

  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: "Body empty" });
  }

  const validationError = validateEventInput(name, date);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  try {
    // Menggunakan query terparameterisasi agar lebih aman
    const [result] = await db.query('INSERT INTO events (name, date) VALUES (?, ?)', [name, date]);

    if (result.affectedRows > 0) {
      return res.status(201).json({ message: "Success", id: result.insertId });
    }
    return res.status(500).json({ message: "Failed to create event" });

  } catch (error) {
    console.error("Database Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { createEvent };