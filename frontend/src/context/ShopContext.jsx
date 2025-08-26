/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/exhaustive-deps */
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState, createContext } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "$";
  const delivery_fee = 10;
  const backendURL = import.meta.env.VITE_BACKEND_URL;

  const [token, setToken] = useState("");
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(true);
  const [cartitems, setcartitems] = useState({});
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // ---------------- CART FUNCTIONS ----------------
  const addToCart = async (itemId, size) => {
    if (!size) return toast.error("Select product size");

    let cartData = structuredClone(cartitems);
    cartData[itemId] = cartData[itemId] || {};
    cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;

    setcartitems(cartData);

    if (token) {
      try {
        await axios.post(
          `${backendURL}/api/cart/add`,
          { itemId, size },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (error) {
        console.error(error);
        toast.error("Failed to update cart");
      }
    } else {
      localStorage.setItem("cart", JSON.stringify(cartData)); // guest user
    }
  };

  const updateQuantity = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartitems);
    cartData[itemId][size] = quantity;
    setcartitems(cartData);

    if (token) {
      try {
        await axios.post(
          `${backendURL}/api/cart/update`,
          { itemId, size, quantity },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (error) {
        console.error(error);
        toast.error("Failed to update quantity");
      }
    } else {
      localStorage.setItem("cart", JSON.stringify(cartData)); // guest user
    }
  };

  const getCartCount = () => {
    return Object.values(cartitems).reduce((count, sizes) => {
      return (
        count +
        Object.values(sizes).reduce((sum, qty) => sum + (qty || 0), 0)
      );
    }, 0);
  };

  const getCartAmount = () => {
    return Object.entries(cartitems).reduce((total, [itemId, sizes]) => {
      const itemInfo = products.find((p) => p._id === itemId);
      if (!itemInfo) return total;
      return (
        total +
        Object.entries(sizes).reduce(
          (sum, [, qty]) => sum + itemInfo.price * qty,
          0
        )
      );
    }, 0);
  };

  const getUserCart = async (userToken) => {
    try {
      const response = await axios.post(
        `${backendURL}/api/cart/get`,
        {},
        { headers: { Authorization: `Bearer ${userToken}` } }
      );

      if (response.data.success) {
        setcartitems(response.data.cartData || {});
      } else {
        toast.error("Failed to fetch cart");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error fetching cart");
    }
  };

  // ---------------- PRODUCT FETCH ----------------
  const getProductData = async () => {
    try {
      const response = await axios.get(`${backendURL}/api/product/list`);
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error fetching products");
    }
  };

  // ---------------- USE EFFECTS ----------------
  useEffect(() => {
    getProductData();
  }, []);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");

    if (savedToken) {
      setToken(savedToken);
      getUserCart(savedToken); // ✅ only from backend if logged in
    } else {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        setcartitems(JSON.parse(savedCart)); // ✅ only guest user
      }
    }
  }, []);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    }
  }, [token]);

  // ---------------- CONTEXT VALUE ----------------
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
