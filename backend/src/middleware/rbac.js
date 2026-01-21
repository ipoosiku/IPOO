/* ==========================================
   RBAC (Role-Based Access Control) MIDDLEWARE
   Controls access based on user roles
   ========================================== */

const ROLES = {
  ADMIN: 'admin',
  SELLER: 'seller',
  BUYER: 'buyer',
};

const PERMISSIONS = {
  admin: ['read_users', 'write_users', 'read_orders', 'write_orders', 'read_products', 'write_products', 'read_analytics', 'manage_system'],
  seller: ['read_orders', 'write_orders', 'read_products', 'write_products', 'read_own_analytics'],
  buyer: ['read_products', 'read_orders', 'write_orders'],
};

function requireAuth(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required',
    });
  }

  try {
    // TODO: Verify JWT token here
    // For now, extract from token payload
    req.user = {
      id: '1',
      role: 'buyer', // Should come from token
      email: 'user@example.com',
    };
    next();
  } catch (error) {
    console.error('❌ Auth error:', error.message);
    return res.status(401).json({
      success: false,
      error: 'Invalid token',
    });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    if (!roles.includes(req.user.role)) {
      console.warn(`⚠️ Unauthorized access attempt: ${req.user.id} trying to access ${req.originalUrl}`);
      return res.status(403).json({
        success: false,
        error: `Access denied. Required roles: ${roles.join(', ')}`,
      });
    }

    next();
  };
}

function requirePermission(permission) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const userPermissions = PERMISSIONS[req.user.role] || [];

    if (!userPermissions.includes(permission)) {
      console.warn(`⚠️ Permission denied: ${req.user.id} (${req.user.role}) trying to ${permission}`);
      return res.status(403).json({
        success: false,
        error: `Permission denied. Required: ${permission}`,
      });
    }

    next();
  };
}

module.exports = {
  ROLES,
  PERMISSIONS,
  requireAuth,
  requireRole,
  requirePermission,
};
