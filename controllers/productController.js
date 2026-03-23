const db = require("../config/dbConfig");

exports.getAllProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(results);
  });
};

exports.addProduct = (req, res) => {
  const { name, category_id, price, color, description, tags } = req.body;

  const sql = `
    INSERT INTO products (name, category_id, price, color, description, tags)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, category_id, price, color, description, tags], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({ message: "Product added successfully" });
  });
};