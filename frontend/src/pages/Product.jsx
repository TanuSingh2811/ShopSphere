import React, { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { useState } from "react";
import { assets } from "../assets/assets";
import RelatedProducts from "./RelatedProducts"

const Product = () => {
  const { ProductId } = useParams();
  const { products, currency,addToCart } = useContext(ShopContext);
  const [productdata, setproductdata] = useState(false);
  const [image, setimage] = useState("");
  const [size, setSize] = useState("");

  const fetchProductData = () => {
    const selectedProduct = products.find(
      (item) => item._id === ProductId || item._id.toString() === ProductId
    );

    if (selectedProduct) {
      setproductdata(selectedProduct);
      setimage(selectedProduct.image[0]);
    }
  };

  useEffect(() => {
    fetchProductData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ProductId, products]);

  return productdata ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* Product Data */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row ">
        {/* --------- Product Images */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row ">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal  sm:w-[18.7%]">
            {productdata.image.map((item, index) => (
              <img
                onClick={() => setimage(item)}
                src={item}
                key={index}
                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img className="w-full h-auto" src={image} alt="" />
          </div>
        </div>

        {/* --------- Product Info */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productdata.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />

            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className="pl-2">(122)</p>
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency}
            {productdata.price}
          </p>
          <p className="mt-5  text-gray-500 md:w-4/5 ">
            {productdata.description}
          </p>
          <div className="flex flex-col gap-4  my-8 ">
            <p>SELECT SIZE</p>
            <div className="flex gap-2">
              {productdata.sizes.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 bg-gray-100 ${
                    item === size ? "border-orange-500" : ""
                  }`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <button onClick={()=>{addToCart(productdata._id,size)}} className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700">
            ADD TO CART
          </button>
          <hr className="mt-8 sm:w-4/5" />
          <div className="flex flex-col gap-1 text-sm text-gray-500">
            <p>100% Original product.</p>
            <p>Cash on delivery is availiable</p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>
      </div>
      {/* REVIEWS */}
      <div className="mt-20">
        <div className="flex">
          <b className="px-5 border py-3 text-sm ">Description</b>
          <p className="px-5 border py-3 text-sm ">Reviews(122)</p>
        </div>
        <div className="flex flex-col gap-4 border py-6 text-sm text-gray-500">
          <p >An e-commerce website is an online platform that allows individuals or businesses to buy and sell products or services over the internet. It acts like a digital version of a physical store, where users can browse products, add them to a shopping cart, and make payments securely using various payment methods such as credit cards, UPI, or digital wallets. </p>
        <p>Most e-commerce websites include features like product listings with images and descriptions, user authentication (sign up and login), order tracking, and an admin panel to manage inventory, users, and orders. These websites are often built using technologies like React or Next.js for the frontend, Node.js or Express for the backend, and databases like MongoDB or MySQL for storing data. Popular examples of e-commerce platforms include Amazon, Flipkart, and Myntra. Building an e-commerce website as a developer helps in understanding full-stack development and key concepts like routing, API integration, state management, and payment gateways.</p>
        </div>
      </div>
      {/* DISPLAY RELATED PRODUCTS */}
      <RelatedProducts category={productdata.category} subCategory={productdata.subCategory}/>
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
