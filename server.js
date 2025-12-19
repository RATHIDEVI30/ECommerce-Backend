require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");
const { swaggerUi, swaggerSpec } = require("./docs/swagger");

const app = express(); 
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* ✅ NO auth middleware here */
app.use("/api/products", productRoutes);
app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec));

app.get("/",(res,req)=>{
    res.send("running");
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

