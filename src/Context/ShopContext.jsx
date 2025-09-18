// src/Context/ShopContext.jsx
import React, { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = '$';
  const delivery_fee = 10;
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [cart, setCart] = useState({});
  const [orders, setOrders] = useState([]); // persisted
  const navigate = useNavigate();

  // load persisted orders on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('shop_orders_v1');
      if (stored) setOrders(JSON.parse(stored));
    } catch (e) {
      console.error('Failed to parse stored orders', e);
    }
  }, []);

  // persist orders whenever changed
  useEffect(() => {
    localStorage.setItem('shop_orders_v1', JSON.stringify(orders));
  }, [orders]);

  const UpdatQuantity = async (itemId, size, quantity) => {
    let CartData = structuredClone(cart);
    if (!CartData[itemId]) CartData[itemId] = {};
    CartData[itemId][size] = quantity;
    // remove size if zero
    if (CartData[itemId][size] === 0) delete CartData[itemId][size];
    // remove itemId if no sizes
    if (Object.keys(CartData[itemId]).length === 0) delete CartData[itemId];
    setCart(CartData);
  }

  const addToCart = (itemId, size) => {
    if (!size) {
      toast.error('Select Product Size');
      return;
    }
    let CartData = structuredClone(cart);
    if (CartData[itemId]) {
      if (CartData[itemId][size]) {
        CartData[itemId][size] += 1;
      } else {
        CartData[itemId][size] = 1;
      }
    } else {
      CartData[itemId] = {};
      CartData[itemId][size] = 1;
    }
    setCart(CartData);
  }

  const getCartCount = () => {
    let totalCount = 0;
    if (!cart || typeof cart !== 'object' || Object.keys(cart).length === 0) {
      return totalCount;
    }
    for (const itemId in cart) {
      const sizes = cart[itemId];
      for (const size in sizes) {
        const quantity = sizes[size];
        if (typeof quantity === 'number' && quantity > 0) {
          totalCount += quantity;
        }
      }
    }
    return totalCount;
  }

  // Place an order: returns the created order object
  const placeOrder = ({ paymentMethod = 'razorpay', customer = {} } = {}) => {
    // build order items from cart
    const items = [];
    let subtotal = 0;
    for (const itemId in cart) {
      for (const size in cart[itemId]) {
        const qty = cart[itemId][size];
        if (qty > 0) {
          const product = products.find(p => p._id === itemId);
          if (product) {
            const itemTotal = product.price * qty;
            subtotal += itemTotal;
            items.push({
              _id: itemId,
              name: product.name,
              image: product.image,
              price: product.price,
              size,
              quantity: qty,
              itemTotal,
            });
          }
        }
      }
    }

    if (items.length === 0) {
      toast.error('Your cart is empty.');
      return null;
    }

    const orderId = `ORD-${Date.now().toString().slice(-8)}`; // short unique-ish id
    const date = new Date().toISOString();
    const total = subtotal + delivery_fee;

    const newOrder = {
      id: orderId,
      date,
      status: 'processing',
      paymentMethod,
      items,
      subtotal,
      deliveryFee: delivery_fee,
      total,
      customer,
    };

    // save to orders and persist
    setOrders(prev => [newOrder, ...prev]);

    // clear cart
    setCart({});

    return newOrder;
  };

  // For debugging
  useEffect(() => {
    console.log('Cart:', cart);
    console.log('Orders:', orders);
  }, [cart, orders]);

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cart,
    addToCart,
    getCartCount,
    UpdatQuantity,
    navigate,
    orders,
    placeOrder,
    setOrders,
    setCart,
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
