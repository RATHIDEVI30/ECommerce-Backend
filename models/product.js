const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productId: String,
    name: String,
    quantity: Number,
    createdBy: String
});

module.exports = mongoose.model("product", productSchema);
