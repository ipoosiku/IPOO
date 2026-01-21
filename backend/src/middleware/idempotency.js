// Idempotency middleware to prevent duplicate orders
const idempotencyStore = new Map();
const EXPIRY_TIME = 24 * 60 * 60 * 1000; // 24 hours

// Cleanup old entries periodically
setInterval(() => {
    const now = Date.now();
    for (const [key, value] of idempotencyStore.entries()) {
        if (now - value.timestamp > EXPIRY_TIME) {
            idempotencyStore.delete(key);
        }
    }
}, 60 * 60 * 1000); // Every hour

exports.idempotencyMiddleware = (req, res, next) => {
    // Only apply to POST requests that create resources
    if (req.method !== 'POST') {
        return next();
    }

    const idempotencyKey = req.headers['idempotency-key'];
    
    if (!idempotencyKey) {
        // If no key provided, generate one from user + body
        return next();
    }

    // Create unique identifier: user_id + idempotency_key
    const userId = req.user?.user_id || 'anonymous';
    const storeKey = `${userId}:${idempotencyKey}`;

    // Check if request already processed
    if (idempotencyStore.has(storeKey)) {
        const cached = idempotencyStore.get(storeKey);
        console.log(`✅ Idempotent request detected - returning cached response for key: ${idempotencyKey}`);
        return res.status(cached.status).json(cached.response);
    }

    // Store original send to capture response
    const originalJson = res.json;
    
    res.json = function(data) {
        // Cache successful responses (2xx status codes)
        if (res.statusCode >= 200 && res.statusCode < 300) {
            idempotencyStore.set(storeKey, {
                status: res.statusCode,
                response: data,
                timestamp: Date.now()
            });
            console.log(`📝 Stored idempotent response for key: ${idempotencyKey}`);
        }
        
        // Call original json method
        return originalJson.call(this, data);
    };

    next();
};
