export function notFoundHandler(req, res) {
  res.status(404).json({
    status: 'error',
    message: 'Requested endpoint was not found.',
  });
}

export function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 500;

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      status: 'error',
      message: 'Malformed JSON in request body.',
    });
  }

  if (statusCode >= 500) {
    console.error('[SMTMATRIX API Error]', err.message);
  }

  return res.status(statusCode).json({
    status: 'error',
    message:
      statusCode >= 500 && !err.publicMessage
        ? 'An internal server error occurred while processing your request.'
        : err.publicMessage || err.message,
  });
}
