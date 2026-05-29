// File: eventController.js
const db = require('mysql2');

const createEvent = async (req, res) => {
  let d = req.body;

  if (!d || Object.keys(d).length === 0) {
    return res.status(400).json({ msg: "Body empty" });
  }
  if (!d.name || d.name === "") {
    return res.status(400).json({ msg: "Name required" });
  }
  if (d.name.length <= 5) {
    return res.status(400).json({ msg: "Name too short" });
  }
  if (!d.date) {
    return res.status(400).json({ msg: "Date required" });
  }

  try {
    let x = await db.query(`INSERT INTO events (name, date) VALUES ('${d.name}', '${d.date}')`);
    if (x.affectedRows > 0) {
      return res.status(200).json({ msg: "Success", id: x.insertId });
    }
    return res.status(500).json({ msg: "Failed" });
  } catch (e) {
    console.log(e);
    return res.status(500).json({ msg: "Error" });
  }
};

module.exports = { createEvent };