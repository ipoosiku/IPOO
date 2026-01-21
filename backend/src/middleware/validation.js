/* ==========================================
   REQUEST VALIDATION MIDDLEWARE
   Validates input data against schemas
   ========================================== */

// Simple validators
const validators = {
  phone: (value) => /^[0-9]{9}$/.test(value),
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  pin: (value) => /^[0-9]{4}$/.test(value),
  otp: (value) => /^[0-9]{4}$/.test(value),
  shopName: (value) => typeof value === 'string' && value.length >= 2 && value.length <= 100,
  address: (value) => typeof value === 'string' && value.length >= 5 && value.length <= 200,
  quantity: (value) => Number.isInteger(value) && value > 0 && value <= 1000,
  price: (value) => typeof value === 'number' && value >= 0 && value <= 1000000,
  productId: (value) => Number.isInteger(value) && value > 0,
};

// Validation schemas
const schemas = {
  register: {
    phone: { required: true, validator: 'phone' },
  },
  verifyOtp: {
    sessionId: { required: true, type: 'string' },
    otp: { required: true, validator: 'otp' },
  },
  login: {
    phone: { required: true, validator: 'phone' },
    pin: { required: true, validator: 'pin' },
  },
  createOrder: {
    items: { required: true, type: 'array', minLength: 1 },
    'items[].productId': { required: true, validator: 'productId' },
    'items[].quantity': { required: true, validator: 'quantity' },
    deliveryAddress: { required: true, validator: 'address' },
  },
  updateProfile: {
    shopName: { required: false, validator: 'shopName' },
    address: { required: false, validator: 'address' },
  },
};

function validateRequest(schemaName) {
  return (req, res, next) => {
    const schema = schemas[schemaName];

    if (!schema) {
      console.warn(`⚠️ Unknown schema: ${schemaName}`);
      return next();
    }

    const errors = [];

    // Validate each field in schema
    for (const [field, rules] of Object.entries(schema)) {
      const value = getNestedValue(req.body, field);

      // Check required
      if (rules.required && (value === undefined || value === null || value === '')) {
        errors.push(`${field} is required`);
        continue;
      }

      if (value !== undefined && value !== null) {
        // Check type
        if (rules.type && typeof value !== rules.type) {
          errors.push(`${field} must be ${rules.type}`);
          continue;
        }

        // Check array length
        if (rules.type === 'array' && rules.minLength && value.length < rules.minLength) {
          errors.push(`${field} must have at least ${rules.minLength} items`);
          continue;
        }

        // Check validator
        if (rules.validator && validators[rules.validator]) {
          if (!validators[rules.validator](value)) {
            errors.push(`${field} is invalid`);
          }
        }
      }
    }

    if (errors.length > 0) {
      console.warn(`❌ Validation error:`, errors);
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors,
      });
    }

    next();
  };
}

function getNestedValue(obj, path) {
  const keys = path.split('[').map(k => k.replace(/\]/g, ''));
  let value = obj;

  for (const key of keys) {
    if (value && typeof value === 'object') {
      value = value[key];
    } else {
      return undefined;
    }
  }

  return value;
}

function sanitizeInput(req, res, next) {
  // Remove potentially dangerous characters from strings
  const sanitize = (obj) => {
    if (typeof obj === 'string') {
      return obj
        .replace(/[<>]/g, '') // Remove angle brackets
        .trim();
    }

    if (Array.isArray(obj)) {
      return obj.map(sanitize);
    }

    if (typeof obj === 'object' && obj !== null) {
      const sanitized = {};
      for (const [key, value] of Object.entries(obj)) {
        sanitized[key] = sanitize(value);
      }
      return sanitized;
    }

    return obj;
  };

  req.body = sanitize(req.body);
  next();
}

module.exports = {
  validateRequest,
  sanitizeInput,
  validators,
  schemas,
};
