const db = require("../config/dbConfig");
const { parseQuery } = require("../services/nlpService");

exports.searchProducts = (req, res) => {
    const q = req.query.q;

    if (!q) {
        return res.status(400).json({ message: "Query required" });
    }

    const filters = parseQuery(q);

    



    let sql = `
    SELECT p.* FROM products p
    JOIN categories c ON p.category_id = c.id
    WHERE 1=1
  `;

    let params = [];

    // CATEGORY
    if (filters.category) {
        sql += " AND c.name = ?";
        params.push(filters.category);
    }

    // PRICE
    if (filters.max_price) {
        sql += " AND p.price <= ?";
        params.push(filters.max_price);
    }

    // COLOR
    if (filters.color) {
        sql += " AND p.color = ?";
        const colorFormatted =
            filters.color.charAt(0).toUpperCase() + filters.color.slice(1);
        params.push(colorFormatted);
    }

    // MIN PRICE (se jyada)
    if (filters.min_price) {
        sql += " AND p.price >= ?";
        params.push(filters.min_price);
    }

    // FEATURES
    if (filters.features.length > 0) {
        filters.features.forEach(feature => {
            sql += " AND p.tags LIKE ?";
            params.push(`%${feature}%`);
        });
    }

    // SORTING
    if (req.query.sort === "low") {
        sql += " ORDER BY p.price ASC";
    } else if (req.query.sort === "high") {
        sql += " ORDER BY p.price DESC";
    }

    // PAGINATION
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const offset = (page - 1) * limit;

    sql += " LIMIT ? OFFSET ?";
    params.push(limit, offset);

    db.query(sql, params, (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (results.length === 0) {
            return res.json({ message: "No products found" });
        }

        res.json(results);
    });
};