const express = require('express');
const router = express.Router();

// In-memory storage
let books = [];
let nextId = 1;

/**
 * GET /books
 * Get all books
 */
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    count: books.length,
    data: books
  });
});

/**
 * GET /books/:id
 * Get single book by ID
 */
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: 'Book not found'
    });
  }

  res.status(200).json({
    success: true,
    data: book
  });
});

/**
 * POST /books
 * Add new book
 */
router.post('/', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: 'Title and author are required'
    });
  }

  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim()
  };

  books.push(newBook);

  res.status(201).json({
    success: true,
    message: 'Book created successfully',
    data: newBook
  });
});

/**
 * PUT /books/:id
 * Update book by ID
 */
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author } = req.body;

  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Book not found'
    });
  }

  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: 'Title and author are required'
    });
  }

  books[bookIndex] = {
    id,
    title: title.trim(),
    author: author.trim()
  };

  res.status(200).json({
    success: true,
    message: 'Book updated successfully',
    data: books[bookIndex]
  });
});

/**
 * DELETE /books/:id
 * Delete book by ID
 */
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Book not found'
    });
  }

  const deletedBook = books.splice(bookIndex, 1);

  res.status(200).json({
    success: true,
    message: 'Book deleted successfully',
    data: deletedBook[0]
  });
});

module.exports = router;
