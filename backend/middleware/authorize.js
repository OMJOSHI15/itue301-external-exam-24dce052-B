// Usage: authorize('doctor') or authorize('patient', 'admin'). Must run after authGuard.
module.exports = (...roles) =>
  function authorize(req, res, next) {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: `Access denied for role: ${req.user.role}` });
    }
    next();
  };
