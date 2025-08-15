import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";

const Cart = () => {
  const { products, currency, cartitems, updateQuantity, navigate } = useContext(ShopContext);
  const [cartdata, setcartdata] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const items in cartitems)
        for (const size in cartitems[items]) {
          if (cartitems[items][size] > 0) {
            tempData.push({
              _id: items,
              size: size,
              quantity: cartitems[items][size],
            });
          }
        }
      setcartdata(tempData);
    }
  }, [cartitems, products]);

  return (
    <div className="border-t pt-14 ">
      <div className="text-2xl mb-3 ">
        <Title text1={"Your"} text2={"Cart"} />
      </div>
      <div>
        {cartdata.map((item) => {
          const productdata = products.find((product) => product._id === item._id);

          // If productdata is not found, skip rendering this item
          if (!productdata) return null;

          return (
            <div
              key={`${item._id}-${item.size}`}
              className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4 "
            >
              <div className="flex items-start gap-6 ">
                <img className="w-16 sm:w-20" src={productdata.image?.[0]} alt={productdata.name} />
                <div>
                  <p className="text-xs sm:text-lg font-medium ">{productdata.name}</p>
                  <div className="flex items-center gap-5 mt-2">
                    <p>
                      {currency}
                      {productdata.price}
                    </p>
                    <div className="px-2 sm:px-3 sm:py-1 border bg-slate-50">
                      {item.size}
                    </div>
                  </div>
                </div>
              </div>
              <input
                className="border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1"
                type="number"
                min={1}
                defaultValue={item.quantity}
                onChange={(e) =>
                  e.target.value === "" || e.target.value === "0"
                    ? null
                    : updateQuantity(item._id, item.size, Number(e.target.value))
                }
              />
              <img
                onClick={() => updateQuantity(item._id, item.size, 0)}
                src={assets.bin_icon}
                alt="Delete"
                className="w-4 mr-4 sm:w-5 cursor-pointer"
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]">
          <CartTotal />
          <div className="w-full text-end ">
            <button
              onClick={() => navigate("/place-order")}
              className="bg-black text-white text-sm my-8 px-8 py-3 "
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
