import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { backendUrl, currency } from '../App';
import { toast } from "react-toastify";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) return;
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/list`,
        {},
        { headers: { Authorization: `Bearer ${token}` } } // ✅ FIXED
      );
      setOrders(response.data.orders.reverse());
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      toast.error("Failed to fetch orders");
    }
  };

  useEffect(() => {
    fetchAllOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const statusHandler = async (event, orderId) => {
    const newStatus = event.target.value;
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/status`,
        { orderId, status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } } // ✅ FIXED
      );

      if (response.data.success) {
        await fetchAllOrders();
        toast.success("Status updated successfully");
      } else {
        toast.error(response.data.message || "Failed to update status");
      }
    } catch (e) {
      console.log(e);
      toast.error(e.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">All Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="border p-4 rounded-lg mb-4 shadow">
            <div className="mb-2">
              <p><strong>Order ID:</strong> {order._id}</p>
              <p><strong>Address:</strong> {order.address.city}, {order.address.state}, {order.address.pincode}</p>
              <p><strong>Phone:</strong> {order.address.phone}</p>
            </div>
            <div className="mb-2">
              <p><strong>Items:</strong> {order.items.length}</p>
              <p><strong>Method:</strong> {order.paymentMethod}</p>
              <p><strong>Payment:</strong> {order.payment ? 'Done' : 'Pending'}</p>
              <p><strong>Date:</strong> {new Date(order.date).toLocaleDateString()}</p>
            </div>
            <p><strong>Amount:</strong> {currency}{order.amount}</p>

            <select
              className="mt-2 p-2 border rounded bg-white"
              value={order.status}
              onChange={(event) => statusHandler(event, order._id)}
            >
              <option value="Order Placed">Order Placed</option>
              <option value="Packing">Packing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
