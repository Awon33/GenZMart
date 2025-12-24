// routes/categories.js
const express = require('express');
const queryDatabase = require('../db');
const router = express.Router();

// Get all categories
router.get('/', (req, res) => {
  const query = "SELECT * FROM Categories";
  queryDatabase(query, (err, rows) => {
    if (err) {
      res.status(500).send('Server error');
    } else {
      res.json(rows);
    }
  });
});

// Get category by ID
router.get('/:id', (req, res) => {
  const query = `SELECT * FROM Categories WHERE CategoryID = ${req.params.id}`;
  queryDatabase(query, (err, rows) => {
    if (err) {
      res.status(500).send('Server error');
    } else {
      res.json(rows);
    }
  });
});

// Create a new category
router.post('/', (req, res) => {
  const { CategoryName, Description } = req.body;
  const query = `INSERT INTO Categories (CategoryName, Description) VALUES ('${CategoryName}', '${Description}')`;
  queryDatabase(query, (err, result) => {
    if (err) {
      res.status(500).send('Server error');
    } else {
      res.status(201).send('Category created');
    }
  });
});

// Update a category
router.put('/:id', (req, res) => {
  const { CategoryName, Description } = req.body;
  const query = `UPDATE Categories SET CategoryName = '${CategoryName}', Description = '${Description}' WHERE CategoryID = ${req.params.id}`;
  queryDatabase(query, (err, result) => {
    if (err) {
      res.status(500).send('Server error');
    } else {
      res.send('Category updated');
    }
  });
});

// Delete a category
router.delete('/:id', (req, res) => {
  const query = `DELETE FROM Categories WHERE CategoryID = ${req.params.id}`;
  queryDatabase(query, (err, result) => {
    if (err) {
      res.status(500).send('Server error');
    } else {
      res.send('Category deleted');
    }
  });
});

module.exports = router;
