/**
 * Rewards system configuration and utilities
 */

const TIER_CONFIG = {
    Bronze: {
        name: 'Bronze',
        minPoints: 0,
        maxPoints: 1999,
        earningMultiplier: 1,
        instantDiscount: 0.5,
        pointsPerKsh: 100,
        freeDeliveryMonthly: 0,
        dealEarlyAccessHours: 0,
        birthdayBonus: 50,
        quarterlyBonus: 0,
        paymentTermsDays: 0
    },
    Silver: {
        name: 'Silver',
        minPoints: 2000,
        maxPoints: 4999,
        earningMultiplier: 1.5,
        instantDiscount: 1,
        pointsPerKsh: 100 / 1.5,
        freeDeliveryMonthly: 0,
        dealEarlyAccessHours: 2,
        birthdayBonus: 100,
        quarterlyBonus: 0,
        paymentTermsDays: 3
    },
    Gold: {
        name: 'Gold',
        minPoints: 5000,
        maxPoints: 9999,
        earningMultiplier: 2,
        instantDiscount: 1.5,
        pointsPerKsh: 100 / 2,
        freeDeliveryMonthly: 1,
        dealEarlyAccessHours: 4,
        birthdayBonus: 200,
        quarterlyBonus: 500,
        paymentTermsDays: 7
    },
    Platinum: {
        name: 'Platinum',
        minPoints: 10000,
        maxPoints: Infinity,
        earningMultiplier: 3,
        instantDiscount: 2,
        pointsPerKsh: 100 / 3,
        freeDeliveryMonthly: Infinity,
        dealEarlyAccessHours: 6,
        birthdayBonus: 500,
        quarterlyBonus: 1500,
        paymentTermsDays: 14
    }
};

const BONUS_POINTS = {
    ONBOARDING: {
        firstOrderCompleted: 500,
        profileCompleted: 200,
        firstReferral: 300
    },
    BEHAVIORAL: {
        sevenDayStreak: 100,
        thirtyDayStreak: 500,
        earlyMorningOrder: 50, // before 9 AM
        largeOrder10k: 200,
        largeOrder20k: 500
    },
    REFERRAL: {
        referralCodeUsed: 500,
        referredShopFiveOrders: 1000,
        referredShopReachesSilver: 2000
    },
    MILESTONE: {
        tierUpgrade: 500,
        hundredthOrder: 1000,
        birthdayMonth: 200,
        anniversary: 1000
    },
    ENGAGEMENT: {
        productReview: 20, // max 100/month
        shareOnWhatsApp: 30, // max 5/week
        completeMonthlySurvey: 100
    }
};

const REDEMPTION_TIERS = {
    500: { kshValue: 50, bonusPercentage: 10 },
    1000: { kshValue: 120, bonusPercentage: 12 }, // Most popular
    2000: { kshValue: 260, bonusPercentage: 13 },
    5000: { kshValue: 700, bonusPercentage: 14 },
    10000: { kshValue: 1500, bonusPercentage: 15 }
};

const DEAL_TYPES = {
    FLASH: {
        type: 'flash',
        name: 'Flash Deal',
        badge: '⚡ FLASH',
        backgroundColor: '#FF6B00',
        durationHours: { min: 2, max: 6 },
        discountRange: { min: 5, max: 10 },
        minimumOrderRange: { min: 6, max: 12 }
    },
    BULK_SAVER: {
        type: 'bulk_saver',
        name: 'Bulk Saver',
        badge: '📦 BULK SAVER',
        backgroundColor: '#10B981',
        durationHours: { min: 24, max: 48 },
        discountRange: { min: 3, max: 8 },
        minimumOrderRange: { min: 10, max: 30 }
    },
    CLEARANCE: {
        type: 'clearance',
        name: 'Clearance',
        badge: '🏷️ CLEARANCE',
        backgroundColor: '#8B5CF6',
        durationDays: { min: 3, max: 7 },
        discountRange: { min: 5, max: 15 },
        minimumOrderRange: { min: 5, max: 20 }
    },
    NEW_PRODUCT: {
        type: 'new_product',
        name: 'New Product',
        badge: '✨ NEW',
        backgroundColor: '#000000',
        durationDays: { min: 7, max: 14 },
        discountRange: { min: 8, max: 12 },
        minimumOrderRange: { min: 3, max: 6 }
    },
    CATEGORY_WEEKLY: {
        type: 'category_weekly',
        name: 'Weekly Category',
        badge: '🎯 FEATURED',
        backgroundColor: '#3B82F6',
        durationDays: 7,
        discountRange: { min: 5, max: 10 }
    }
};

const POINTS_EXPIRY_MONTHS = 12; // Points expire after 12 months of inactivity
const MIN_REDEMPTION_POINTS = 500;
const MAX_REDEMPTION_PERCENTAGE_OF_ORDER = 30;

module.exports = {
    TIER_CONFIG,
    BONUS_POINTS,
    REDEMPTION_TIERS,
    DEAL_TYPES,
    POINTS_EXPIRY_MONTHS,
    MIN_REDEMPTION_POINTS,
    MAX_REDEMPTION_PERCENTAGE_OF_ORDER
};
