const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Product = require("./models/product.model");
const productRoute = require("./routes/product.route.js"); 

// middleware
app.use(express.json());
app.use(express.urlencoded({extended:false}));

//homepage route
app.get("/", (req, res) => {
  res.send("Hello from Node API!");
});

// routes
app.use("/api/products", productRoute);


mongoose
  .connect(
    "mongodb+srv://celz_db_user:NcxaPBrrn1zT4M6k@celz.eybqjmo.mongodb.net/Node-API?retryWrites=true&w=majority&appName=Celz"
  )
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(3000, () => {
      console.log("🚀 Server is running on port 3000");
    });
  })
  .catch((error) => {
    console.error("❌ Error connecting to MongoDB:", error.message);
  });


