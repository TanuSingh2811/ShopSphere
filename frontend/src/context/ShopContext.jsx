/* eslint-disable react-hooks/exhaustive-deps */

import { useNavigate } from "react-router-dom";
import React, { useEffect } from "react";
import { createContext, useState } from "react";
//import { products } from "../assets/assets";
import { toast } from "react-toastify";
import axios from "axios";
// eslint-disable-next-line react-refresh/only-export-components
export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "$";
  const delivery_fee = 10;
  const backendURL = import.meta.env.VITE_BACKEND_URL;
  const [token, setToken] = useState("");
  const [search, setSearch] = useState(" ");
  const [showSearch, setShowSearch] = useState(true);
  const [cartitems, setcartitems] = useState({});
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error("Select product size");
      return;
    }
    let cartData = structuredClone(cartitems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    setcartitems(cartData);
    if(token){
      try{
        await axios.post(backendURL+"/api/cart/add",{itemId,size},{headers:{token}})
      }catch(error)
      {
console.log(error)
toast.error(error.message)
      }
    }
  };

  const getCartCount = () => {
    let totalCount = 0;

    for (let items in cartitems) {
      for (let size in cartitems[items]) {
        try {
          if (cartitems[items][size] > 0) {
            totalCount += cartitems[items][size];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }

    return totalCount;
  };

  const updateQuantity = async (itemId, size, quantity) => {
    let cartdata = structuredClone(cartitems);
    cartdata[itemId][size] = quantity;
    setcartitems(cartdata);
     if(token){
      try{
        await axios.post(backendURL+"/api/cart/update",{itemId,size,quantity},{headers:{token}})
      }catch(error)
      {
console.log(error)
toast.error(error.message)
      }
    }
  };
  const getUserCart = async (token) => {
  

  try {
    const response = await axios.post(
      backendURL + "/api/cart/get",
      {}, 
      {
        headers: {
          token: token, 
        },
      }
    );

    if (response.data.success) {
      setcartitems(response.data.cartData);
    } else {
      toast.error("Failed to fetch cart");
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
};

  const getCartAmount = () => {
  let totalAmount = 0;

  for (const item in cartitems) {
    const itemInfo = products.find((product) => product._id === item);

    if (!itemInfo) continue; 

    for (const size in cartitems[item]) {
      const quantity = cartitems[item][size];
      if (quantity > 0) {
        totalAmount += itemInfo.price * quantity;
      }
    }
  }

  return totalAmount;
};

useEffect(() => {
  console.log("cartitems before render", cartitems);
}, [cartitems]);

  const getProductDate = async () => {
    try {
      const response = await axios.get(backendURL + "/api/product/list");
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };
  useEffect(() => {
    getProductDate();
  }, []);
  useEffect(() => {
  const savedToken = localStorage.getItem("token");
  if (savedToken) {
    setToken(savedToken);
  }
}, []);

useEffect(() => {
  if (token) {
    getUserCart(token);
  }
}, [token]);

  const value = {
    getCartAmount,
    updateQuantity,
    navigate,
    cartitems,
    addToCart,
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    setcartitems,
    showSearch,
    getCartCount,
    setShowSearch,
    backendURL,
    token,
    setToken,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
