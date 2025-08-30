const express = require("express");
const Product = require("../models/product.model");
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require("../controllers/product.controller");
const router = express.Router();

// get all products
router.get('/', getProducts);

// get a single product
router.get('/:id', getProduct);

// post product
router.post('/', createProduct);

//put/update product
router.put('/:id', updateProduct);

//Delete product
router.delete('/:id', deleteProduct);

module.exports = router; 
