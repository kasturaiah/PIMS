const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const db = require('../models/database');
const router = express.Router();

const upload = multer({ dest: 'uploads/' });

// GET /api/products
router.get('/', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET /api/products/search?name=query
router.get('/search', (req, res) => {
  const { name } = req.query;
  db.all('SELECT * FROM products WHERE name LIKE ?', [`%${name}%`], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// PUT /api/products/:id
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, unit, category, brand, stock, status, image } = req.body;
  db.get('SELECT stock FROM products WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    const oldStock = row ? row.stock : 0;
    db.run('UPDATE products SET name=?, unit=?, category=?, brand=?, stock=?, status=?, image=? WHERE id=?',
      [name, unit, category, brand, stock, status, image, id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        db.run('INSERT INTO inventory_logs (productId, oldStock, newStock) VALUES (?, ?, ?)', [id, oldStock, stock]);
        res.json({ id, name, unit, category, brand, stock, status, image });
      });
  });
});

// POST /api/products/import
router.post('/import', upload.single('file'), (req, res) => {
  const results = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', () => {
      let added = 0, skipped = 0, duplicates = [];
      results.forEach((row) => {
        db.get('SELECT id FROM products WHERE LOWER(name) = LOWER(?)', [row.name], (err, existing) => {
          if (existing) {
            skipped++;
            duplicates.push({ name: row.name, existingId: existing.id });
          } else {
            db.run('INSERT INTO products (name, unit, category, brand, stock, status, image) VALUES (?, ?, ?, ?, ?, ?, ?)',
              [row.name, row.unit, row.category, row.brand, row.stock, row.status, row.image]);
            added++;
          }
        });
      });
      fs.unlinkSync(req.file.path); // Clean up
      res.json({ added, skipped, duplicates });
    });
});

// GET /api/products/export
router.get('/export', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const csvData = rows.map(row => `${row.name},${row.unit},${row.category},${row.brand},${row.stock},${row.status},${row.image}`).join('\n');
    res.header('Content-Type', 'text/csv');
    res.attachment('products.csv');
    res.send('name,unit,category,brand,stock,status,image\n' + csvData);
  });
});

// GET /api/products/:id/history
router.get('/:id/history', (req, res) => {
  const { id } = req.params;
  db.all('SELECT * FROM inventory_logs WHERE productId = ? ORDER BY timestamp DESC', [id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;