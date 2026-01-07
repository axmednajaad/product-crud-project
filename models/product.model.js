const db = require('../config/db');

// Create products table if it doesn't exist
const createTable = async () => {
  try {
    await db.execute(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL,
        quantity INT NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('Products table ready');
  } catch (error) {
    console.error('Error creating products table:', error);
  }
};

// Initialize table on module load
createTable();

// Product model functions
const Product = {
  // Create a new product
  create: async (productData) => {
    try {
      const { name, description, price, quantity } = productData;
      const [result] = await db.execute(
        'INSERT INTO products (name, description, price, quantity) VALUES (?, ?, ?, ?)',
        [name, description, price, quantity]
      );
      return { id: result.insertId, ...productData };
    } catch (error) {
      throw error;
    }
  },

  // Get all products
  findAll: async () => {
    try {
      const [rows] = await db.execute('SELECT * FROM products ORDER BY created_at DESC');
      return rows;
    } catch (error) {
      throw error;
    }
  },

  // Get a single product by ID
  findById: async (id) => {
    try {
      const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Update a product
  update: async (id, productData) => {
    try {
      const { name, description, price, quantity } = productData;
      const [result] = await db.execute(
        'UPDATE products SET name = ?, description = ?, price = ?, quantity = ? WHERE id = ?',
        [name, description, price, quantity, id]
      );
      if (result.affectedRows === 0) {
        return null;
      }
      return await Product.findById(id);
    } catch (error) {
      throw error;
    }
  },

  // Delete a product
  delete: async (id) => {
    try {
      const [result] = await db.execute('DELETE FROM products WHERE id = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = Product;

