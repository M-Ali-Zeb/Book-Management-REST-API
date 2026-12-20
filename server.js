require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const requestLogger = require('./middleware/requestLogger');
const bookRoutes = require('./routes/books');
const app = express();
app.use(express.json());
app.use(requestLogger);
app.get('/', (req,res) => res.status(200).json({success:true,message:'Online Bookstore Management API is running'}));
app.use('/api/books', bookRoutes);
app.use((req,res) => res.status(404).json({success:false,message:`Route not found: ${req.method} ${req.originalUrl}`}));
app.use((err,req,res,next) => {
  console.error(err);
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({success:false,message:err.message});
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err)
    return res.status(400).json({success:false,message:'Invalid JSON request body'});
  res.status(500).json({success:false,message:'Internal server error'});
});
const PORT = process.env.PORT || 3000;
const URI = process.env.MONGODB_URI;
if (!URI) { console.error('MONGODB_URI is missing in .env'); process.exit(1); }
mongoose.connect(URI).then(() => {
  console.log('Connected to MongoDB');
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}).catch(err => { console.error('MongoDB connection failed:',err.message); process.exit(1); });
