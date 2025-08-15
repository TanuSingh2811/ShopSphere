/* eslint-disable no-case-declarations */
import React, { useState, useContext } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Placeorder = () => {
  const [method, setmethod] = useState("COD");

  const {
    navigate,
    backendURL,
    token,
    cartitems,
    setcartitems,
    getCartAmount,
    delivery_fee,
    products,
    userId,
  } = useContext(ShopContext);

  const [formdata, setFormdata] = useState({
    firstName: "",
    lastName: "",
    email: "",
    state: "",
    city: "",
    zipcode: "",
    country: "",
    street: "",
    phone: "",
  });

  // const initPay = (order) => {
  //   const options = {
  //     key: import.meta.env.VITE_RAZORPAY_KEY_ID,
  //     amount: order.amount,
  //     currency: order.currency,
  //     name: "Order Payment",
  //     description: "Order Payment",
  //     order_id: order.id,
  //     receipt: order.receipt,
  //     handler: async (response) => {
  //       console.log("Razorpay response:", response);
  //       try {
  //         const { data } = await axios.post(
  //           backendURL + "/api/order/verifyRazorpay",
  //           response,
  //           { headers: { token } }
  //         );

  //         if (data.success) {
  //           navigate("/orders");
  //           setcartitems({});
  //         }
  //       } catch (error) {
  //         console.log(error);
  //         toast.error("Payment verification failed");
  //       }
  //       toast.success("Payment Successful!");
  //       setcartitems({});
  //       navigate("/orders");
  //     },
  //     prefill: {
  //       name: `${formdata.firstName} ${formdata.lastName}`,
  //       email: formdata.email,
  //       contact: formdata.phone,
  //     },
  //     theme: {
  //       color: "#3399cc",
  //     },
  //   };

  //   const rzp = new window.Razorpay(options);
  //   rzp.open();
  // };

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setFormdata((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      let orderItems = [];

      for (const itemId in cartitems) {
        for (const size in cartitems[itemId]) {
          if (cartitems[itemId][size] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === itemId)
            );
            if (itemInfo) {
              itemInfo.size = size;
              itemInfo.quantity = cartitems[itemId][size];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      const orderData = {
        userId,
        address: formdata,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      };

      switch (method.toLowerCase()) {
        case "cod":
          const codRes = await axios.post(
            backendURL + "/api/order/place",
            orderData,
            { headers: { token } }
          );
          if (codRes.data.success) {
            setcartitems({});
            navigate("/orders");
          } else {
            toast.error(codRes.data.message);
          }
          break;

        case "stripe":
          const stripeRes = await axios.post(
            backendURL + "/api/order/stripe",
            orderData,
            { headers: { token } }
          );
          if (stripeRes.data.sessionUrl) {
            window.location.replace(stripeRes.data.sessionUrl);
          } else {
            toast.error(stripeRes.data.message || "Stripe session failed");
          }
          break;

        // case "razorpay":
        //   const razorRes = await axios.post(
        //     backendURL + "/api/order/razorpay",
        //     orderData,
        //     { headers: { token } }
        //   );
        //   if (razorRes.data.success) {
        //     initPay(razorRes.data.order);
        //   } else {
        //     toast.error(razorRes.data.message || "Razorpay order failed");
        //   }
        //   break;

        default:
          toast.error("Invalid payment method selected");
      }
    } catch (error) {
      console.error("Order submission failed:", error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t"
    >
      {/* Address Form */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={"Delivery"} text2={"Information"} />
        </div>

        <div className="gap-3 flex">
          <input required name="firstName" value={formdata.firstName} onChange={onChangeHandler} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" placeholder="First name" />
          <input required name="lastName" value={formdata.lastName} onChange={onChangeHandler} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" placeholder="Last name" />
        </div>

        <input required name="email" value={formdata.email} onChange={onChangeHandler} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="email" placeholder="Email Address" />
        <input required name="street" value={formdata.street} onChange={onChangeHandler} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" placeholder="Street" />
        <input required name="city" value={formdata.city} onChange={onChangeHandler} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" placeholder="City" />
        <input required name="state" value={formdata.state} onChange={onChangeHandler} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" placeholder="State" />

        <div className="gap-3 flex">
          <input required name="zipcode" value={formdata.zipcode} onChange={onChangeHandler} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" placeholder="Zipcode" />
          <input required name="country" value={formdata.country} onChange={onChangeHandler} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" placeholder="Country" />
        </div>

        <input required name="phone" value={formdata.phone} onChange={onChangeHandler} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" placeholder="Phone Number" />
      </div>

      {/* Cart Summary & Payment */}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>

        <div className="mt-12">
          <Title text1={"Payment"} text2={"Method"} />
          <div className="flex gap-3 flex-col lg:flex-row">
            <div onClick={() => setmethod("STRIPE")} className={`flex items-center gap-3 border p-2 px-3 cursor-pointer rounded-md ${method === "STRIPE" ? "bg-green-200" : ""}`}>
              <p className="min-w-3.5 h-3.5 border rounded-full"></p>
              <img className="h-5 mx-4" src={assets.stripe_logo} alt="stripe" />
            </div>

            {/* Razorpay button commented */}
            {/* <div onClick={() => setmethod("RAZORPAY")} className={`flex items-center gap-3 border p-2 px-3 cursor-pointer rounded-md ${method === "RAZORPAY" ? "bg-green-200" : ""}`}>
              <p className="min-w-3.5 h-3.5 border rounded-full"></p>
              <img className="h-5 mx-4" src={assets.razorpay_logo} alt="razorpay" />
            </div> */}

            <div onClick={() => setmethod("COD")} className={`flex items-center gap-3 border p-2 px-3 cursor-pointer rounded-md ${method === "COD" ? "bg-green-200" : ""}`}>
              <p className="min-w-3.5 h-3.5 border rounded-full"></p>
              <p className="text-gray-500 text-sm font-medium mx-4">CASH ON DELIVERY</p>
            </div>
          </div>

          <div className="w-full text-end mt-8">
            <button className="bg-black text-white text-sm my-8 px-8 py-3" type="submit">
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Placeorder;
