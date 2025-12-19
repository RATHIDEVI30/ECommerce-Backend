const express = require("express");
const Cart = require("../models/Cart");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const router = express.Router();

// BUYER → ADD TO CART


router.post("/add", (req, res) => {
    res.json({ message: "Add to cart working" });
});

// BUYER → VIEW CART
router.get("/", auth, role("buyer"), async (req, res) => {
    const cart = await Cart.findOne({ buyerId: req.user.id });
    res.json(cart);
});
/**
 * @swagger
 * /cart/add:
 *   post:
 *     summary: Add product to cart
 *     tags: [Cart]
 *     description: Add a product to buyer cart
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: string
 *                 example: 64f1abc123456
 *               quantity:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       200:
 *         description: Product added to cart
 *         content:
 *           application/json:
 *             example:
 *               message: Add to cart working
 */

/**
 * @swagger
 * /cart:
 *   get:
 *     summary: View cart
 *     tags: [Cart]
 *     description: Buyer can view their cart
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cart fetched successfully
 *         content:
 *           application/json:
 *             example:
 *               buyerId: 64f1abc123456
 *               items:
 *                 - productId: 64f1prod123
 *                   quantity: 2
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (Only buyer can access)
 */



module.exports = router;
