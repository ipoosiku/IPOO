/* ==========================================
   RATE LIMITING MIDDLEWARE
   Prevents abuse and DOS attacks
   ========================================== */

const requestCounts = new Map();
const WINDOW_SIZE = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = {
  default: 100,
  auth: 10,
  orders: 50,
  products: 200,
};

function getKey(req) {
  return req.ip || req.connection.remoteAddress;
}

function rateLimit(endpoint = 'default') {
  return (req, res, next) => {
    const key = getKey(req);
    const now = Date.now();
    const maxRequests = MAX_REQUESTS[endpoint] || MAX_REQUESTS.default;

    // Clean old entries
    if (requestCounts.has(key)) {
      const requests = requestCounts.get(key).filter(time => now - time < WINDOW_SIZE);
      requestCounts.set(key, requests);
    } else {
      requestCounts.set(key, []);
    }

    const requests = requestCounts.get(key);

    if (requests.length >= maxRequests) {
      console.warn(`⚠️ Rate limit exceeded for ${key}`);
      return res.status(429).json({
        success: false,
        error: 'Too many requests. Please try again later.',
        retryAfter: WINDOW_SIZE / 1000,
      });
    }

    requests.push(now);
    requestCounts.set(key, requests);

    // Set headers
    res.setHeader('X-RateLimit-Limit', maxRequests);
    res.setHeader('X-RateLimit-Remaining', maxRequests - requests.length);
    res.setHeader('X-RateLimit-Reset', new Date(now + WINDOW_SIZE).toISOString());

    next();
  };
}

// Cleanup old entries every 30 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, requests] of requestCounts.entries()) {
    const filtered = requests.filter(time => now - time < WINDOW_SIZE);
    if (filtered.length === 0) {
      requestCounts.delete(key);
    } else {
      requestCounts.set(key, filtered);
    }
  }
  console.log(`🧹 Rate limit cleanup: ${requestCounts.size} active IPs`);
}, 30 * 60 * 1000);

module.exports = rateLimit;
