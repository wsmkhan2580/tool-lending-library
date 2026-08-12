/**
 * Simple mock authorization middleware.
 *
 * In a production system this would validate a signed JWT and attach the
 * authenticated user to the request. For this project, it validates a
 * static token that must be supplied by the client via the
 * "Authorization: Bearer <token>" header. This is sufficient to
 * demonstrate protecting write operations (create, update, delete)
 * while keeping read operations public.
 */
const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized. Missing or malformed Authorization header.',
    });
  }

  const token = authHeader.split(' ')[1];
  const expectedToken = process.env.MOCK_AUTH_TOKEN;

  if (!token || token !== expectedToken) {
    return res.status(403).json({
      success: false,
      message: 'Forbidden. Invalid authorization token.',
    });
  }

  // Attach a mock authenticated user to the request for downstream use.
  req.user = { id: 'mock-user-id', role: 'member' };

  next();
};

module.exports = { protect };
