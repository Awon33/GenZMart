const express = require('express');
const queryDatabase = require('../db');
const router = express.Router();

router.get('/', (req, res) => {
  const query = "SELECT * FROM Orderitems";
  queryDatabase(query, (err, rows) => {
    if (err) {
      res.status(500).send('Server error');
    } else {
      res.json(rows);
    }
  });
});

module.exports = router;
