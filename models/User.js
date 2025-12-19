const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    age: Number,
    password: String,
    role: {
        type: String,
        enum: ["admin", "seller", "buyer"]
    }
});

module.exports = mongoose.model("User", userSchema);
