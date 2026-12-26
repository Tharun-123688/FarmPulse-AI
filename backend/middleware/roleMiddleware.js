/**
 * Role-based access control middleware layered cleanly after `protect`.
 */
export function authorizeRoles(...allowedRoles) {
  const allowed = new Set(allowedRoles)
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.',
      })
    }

    if (!allowed.has(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access restricted. Only ${Array.from(allowed).join('/')} accounts can perform this action.`,
      })
    }

    return next()
  }
}
