import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productModel.js";

//Function to add product
const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,

      category,
      subCategory,
      sizes,
      bestseller,
      date,
    } = req.body;

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const images = [image1, image2, image3, image4].filter(
      (item) => item !== undefined
    );

    let imagesUrl = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );

    const productData = {
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      sizes: JSON.parse(sizes),
      bestseller: bestseller === "true" ? true : false,
      image: imagesUrl,
      date: Date.now(),
    };
    console.log(productData);
    const product = new productModel(productData);
    await product.save();
    res.json({ success: true, message: "PRODUCT ADDED" });
  } catch (err) {
    console.log(err);
    res.json({
      success: false,
      message: err.message,
    });
  }
};
//Function to remove Product
const removeProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "PRODUCT REMOVED" });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err.message });
  }
};
//Function to List Product
const listProduct = async (req, res) => {
  try {
    const products = await productModel.find({});

    // Optional: log length instead of full data for cleaner logs
    console.log("Total products fetched:", products.length);

    res.json({ success: true, products });
  } catch (err) {
    console.error("Error in listProduct:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

//Function from single product info
// Function for single product info
const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, product });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

export { addProduct, listProduct, singleProduct, removeProduct };
