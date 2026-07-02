const Product = require("../model/productModel");
const cloudinary = require("../config/cloudinary");

const createProduct = async (req, res) => {
    try {
        
        let imageUrl = null; // Initialize imageUrl as null
        console.log("Image URL:", imageUrl);
        // Check if an image file is uploaded
        if (req.file) {
            // Upload the image to Cloudinary
            const result = await cloudinary.uploader.upload(`data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,{
                folder: "products", // Optional: specify a folder in Cloudinary
            }
        );
            imageUrl = result.secure_url; // Get the secure URL of the uploaded image
        }
        const product = await Product.create({ ...req.body, image: imageUrl });
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const editProducts = async (req, res) => {
    try {
        let data = { ...req.body };
        // Check if an image file is uploaded
        if (req.file) {
            // Upload the image to Cloudinary
            const result = await cloudinary.uploader.upload(`data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`, {
                folder: "products", // Optional: specify a folder in Cloudinary
            });
            data.image = result.secure_url; // Get the secure URL of the uploaded image
        }
        const product = await Product.findOneAndUpdate(
        { name: req.params.name },
        data
        );

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    res.status(200).json({
        message: "Product updated successfully",
        product,
    });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findOneAndDelete({ name: req.params.name });

        if (!product) {
        return res.status(404).json({ message: "No product found" });
        }

        res.status(204).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createProduct, getProducts, editProducts, deleteProduct };
