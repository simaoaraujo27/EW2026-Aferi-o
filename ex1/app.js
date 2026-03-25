const express = require('express');
const logger = require('morgan');
const mongoose = require('mongoose');

const mongoDB = process.env.MONGO_URL || 'mongodb://localhost:27017/autoRepair';
mongoose.connect(mongoDB);
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

const repairsRouter = require('./routes/repairs');

const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/repairs', repairsRouter);

const PORT = 16025;
app.listen(PORT, () => {
  console.log(`API Server running on port ${PORT}`);
});

module.exports = app;
