// Generate random OTP
const generateOTP = (length = 6) => {
    return Math.floor(Math.pow(10, length - 1) + Math.random() * 9 * Math.pow(10, length - 1))
        .toString()
        .substring(0, length);
};

// Generate order number
const generateOrderNumber = () => {
    return 'IPOO' + Date.now().toString().slice(-6);
};

// Format currency
const formatCurrency = (amount, currency = 'KES') => {
    return new Intl.NumberFormat('en-KE', {
        style: 'currency',
        currency: currency
    }).format(amount);
};

// Parse phone number to standard format
const parsePhoneNumber = (phone) => {
    if (phone.startsWith('+254')) {
        return '0' + phone.substring(4);
    }
    return phone;
};

// Calculate distance using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

// Paginate query
const paginate = (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;
    return { offset, limit };
};

module.exports = {
    generateOTP,
    generateOrderNumber,
    formatCurrency,
    parsePhoneNumber,
    calculateDistance,
    paginate
};
