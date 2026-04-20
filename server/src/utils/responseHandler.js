const responseHandler = {
  success: (res, data, message = 'Success', statusCode = 200) => {
    res.status(statusCode).json({
      success: true,
      message,
      data,
      timestamp: new Date().toISOString(),
    });
  },

  error: (res, message = 'Error', statusCode = 500, error = null) => {
    res.status(statusCode).json({
      success: false,
      message,
      error: error || null,
      timestamp: new Date().toISOString(),
    });
  },

  created: (res, data, message = 'Resource created successfully') => {
    this.success(res, data, message, 201);
  },

  notFound: (res, message = 'Resource not found') => {
    this.error(res, message, 404);
  },

  unauthorized: (res, message = 'Unauthorized') => {
    this.error(res, message, 401);
  },

  forbidden: (res, message = 'Forbidden') => {
    this.error(res, message, 403);
  },

  badRequest: (res, message = 'Bad request') => {
    this.error(res, message, 400);
  },

  validationError: (res, errors) => {
    res.status(400).json({
      success: false,
      message: 'Validation error',
      errors,
      timestamp: new Date().toISOString(),
    });
  },
};

module.exports = responseHandler;
