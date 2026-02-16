const express = require('express');
const app = express();
const booksRouter = require('./routes/books');

const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/books', booksRouter);

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Books API is running successfully 🚀' });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
