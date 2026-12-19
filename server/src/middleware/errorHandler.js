/**
 * Global error handling middleware.
 * Catches all errors and returns a consistent JSON response.
 */
export function errorHandler(err, req, res, next) {
  // Malformed JSON / oversized bodies from express.json() carry a 4xx status
  const isClientError = !err.isOperational && err.status >= 400 && err.status < 500;
  const statusCode = err.statusCode || (isClientError ? err.status : 500);
  const message = err.isOperational
    ? err.message
    : isClientError
      ? 'Invalid request.'
      : 'Internal server error';

  // Log non-operational errors (unexpected bugs)
  if (!err.isOperational && !isClientError) {
    console.error('💥 Unexpected Error:', err);
  }

  // Stack traces stay in server logs only; never send internals to the client.
  res.status(statusCode).json({ success: false, message });
}

export default errorHandler;
