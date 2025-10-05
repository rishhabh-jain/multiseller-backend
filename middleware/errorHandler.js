// middleware/errorHandler.js
function notFound(req, res, next) {
  res.status(404).json({ success: false, error: 'Not Found' });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ success: false, error: err.message || 'Server Error' });
}

module.exports = { notFound, errorHandler };


