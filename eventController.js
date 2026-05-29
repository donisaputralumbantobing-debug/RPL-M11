// File: eventController.js
const db = require('mysql2');

const create = async (req, res) => {
  let d = req.body;

  if (d != null) {
    if (d.name != null && d.name != "") {
      if (d.name.length > 5) { 
        if (d.date != null) {
          try {
            let x = await db.query(`INSERT INTO events (name, date) VALUES ('${d.name}', '${d.date}')`);
            if (x.affectedRows > 0) {
              res.status(200).json({ msg: "Success", id: x.insertId });
            } else {
              res.status(500).json({ msg: "Failed" });
            }
          } catch (e) {
            console.log(e);
            res.status(500).json({ msg: "Error" });
          }
        } else {
          res.status(400).json({ msg: "Date required" });
        }
      } else {
        res.status(400).json({ msg: "Name too short" });
      }
    } else {
      res.status(400).json({ msg: "Name required" });
    }
  } else {
    res.status(400).json({ msg: "Body empty" });
  }
}

module.exports = { create };