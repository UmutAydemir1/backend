const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String },
    plan: { type: String, default: 'free', enum: ['free', 'premium'] },
    dailyCount: { type: Number, default: 0 },
    lastResetDate: { type: Date, default: Date.now },
    createdAt: { type: Date, default: Date.now },
});

// Method to check if limit is reached
UserSchema.methods.isLimitReached = function () {
    if (this.plan === 'premium') return false;

    const today = new Date();
    const lastReset = new Date(this.lastResetDate);

    // Reset if different day
    if (today.getDate() !== lastReset.getDate() ||
        today.getMonth() !== lastReset.getMonth() ||
        today.getFullYear() !== lastReset.getFullYear()) {
        this.dailyCount = 0;
        this.lastResetDate = today;
        return false;
    }

    return this.dailyCount >= 20;
};

// Method to increment count
UserSchema.methods.incrementCount = function () {
    if (this.plan === 'premium') return;

    const today = new Date();
    const lastReset = new Date(this.lastResetDate);

    if (today.getDate() !== lastReset.getDate() ||
        today.getMonth() !== lastReset.getMonth() ||
        today.getFullYear() !== lastReset.getFullYear()) {
        this.dailyCount = 1;
        this.lastResetDate = today;
    } else {
        this.dailyCount += 1;
    }
};

module.exports = mongoose.models.User || mongoose.model('User', UserSchema);
