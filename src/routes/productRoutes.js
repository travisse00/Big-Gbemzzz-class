const express = require("express");

const { createProduct, getProducts, editProducts, deleteProduct } = require("../controllers/productController");

const upload = require("../middleware/upload");

const router = express.Router();


router.post('/', upload.single("image"), createProduct);
router.get('/', getProducts);
router.put("/:name", upload.single("image"), editProducts);
router.delete("/:name", deleteProduct);

module.exports = router;