const express = require('express');
const mongoose = require('mongoose');
const Book = require('../models/Book');
const router = express.Router();
const validId = id => mongoose.Types.ObjectId.isValid(id);

// GET /api/books?author=...&genre=...&page=1&limit=10
router.get('/', async (req, res, next) => {
  try {
    const { author, genre } = req.query;
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
    const filter = {};
    if (author) filter.author = { $regex: String(author), $options: 'i' };
    if (genre) filter.genre = { $regex: String(genre), $options: 'i' };
    const [books, total] = await Promise.all([
      Book.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Book.countDocuments(filter)
    ]);
    res.status(200).json({ success: true, count: books.length,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }, data: books });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success:false, message:'Invalid book ID' });
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success:false, message:'Book not found' });
    res.status(200).json({ success:true, data:book });
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, author, price } = req.body;
    if (!title || !author || price === undefined || price === null || price === '')
      return res.status(400).json({ success:false, message:'title, author and price are required' });
    const book = await Book.create(req.body);
    res.status(201).json({ success:true, message:'Book created successfully', data:book });
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success:false, message:'Invalid book ID' });
    const { title, author, price } = req.body;
    if (!title || !author || price === undefined || price === null || price === '')
      return res.status(400).json({ success:false, message:'title, author and price are required for update' });
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new:true, runValidators:true });
    if (!book) return res.status(404).json({ success:false, message:'Book not found' });
    res.status(200).json({ success:true, message:'Book updated successfully', data:book });
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success:false, message:'Invalid book ID' });
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success:false, message:'Book not found' });
    res.status(200).json({ success:true, message:'Book deleted successfully', data:book });
  } catch (err) { next(err); }
});
module.exports = router;
