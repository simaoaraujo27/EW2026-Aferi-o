const express = require('express');
const path = require('path');
const logger = require('morgan');

const indexRouter = require('./routes/index');

const app = express();

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);

// Error handler
app.use(function(err, req, res, next) {
  res.status(err.status || 500);
  res.render('error', { error: err, message: err.message });
});

const PORT = 16026;
app.listen(PORT, () => {
  console.log(`Interface Server running on port ${PORT}`);
});

module.exports = app;
