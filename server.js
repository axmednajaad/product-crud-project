const express = require('express');
const productRoutes = require('./routes/product.routes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/products', productRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Product CRUD API',
    endpoints: {
      'GET /api/products': 'Get all products',
      'GET /api/products/:id': 'Get a single product',
      'POST /api/products': 'Create a new product',
      'PUT /api/products/:id': 'Update a product',
      'DELETE /api/products/:id': 'Delete a product'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api/products`);
});

module.exports = app;

