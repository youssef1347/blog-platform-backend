const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String, minLength: 3, unique: true, required: true },
    email: { type: String, minLength: 3, unique: true, required: true },
    password: { type: String, minLength: 10, required: true },
    role: { type: String, enum: ['guest', 'user', 'admin'], default: 'user' },
}, { timestamps: true });

const user = new mongoose.model('users', userSchema);

module.exports = user;