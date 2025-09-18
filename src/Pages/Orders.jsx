// src/Pages/PlaceOrder.jsx
import React, { useContext, useMemo, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import Title from "../Components/Title";
import { Link, useNavigate } from "react-router-dom";

const paymentOptions = [
  { id: 'razorpay', label: 'Razorpay', desc: 'Pay securely via Razorpay' },
  { id: 'stripe', label: 'Stripe', desc: 'Pay with card (Stripe)' },
  { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive your order' },
];

const Orders = () => {
  const { cart, products, currency, delivery_fee, orders, placeOrder } = useContext(ShopContext);
  const navigate = useNavigate();
  const [selectedPayment, setSelectedPayment] = useState('razorpay');

  // build current order items from cart
  const currentItems = useMemo(() => {
    const arr = [];
    for (const itemId in cart) {
      for (const size in cart[itemId]) {
        const qty = cart[itemId][size];
        if (qty > 0) {
          const product = products.find(p => p._id === itemId);
          if (product) {
            arr.push({
              _id: itemId,
              product,
              size,
              quantity: qty,
              itemTotal: product.price * qty
            });
          }
        }
      }
    }
    return arr;
  }, [cart, products]);

  const subtotal = useMemo(() => currentItems.reduce((s, i) => s + i.itemTotal, 0), [currentItems]);

  const handlePlaceOrder = () => {
    if (currentItems.length === 0) {
      return alert('Your cart is empty.');
    }
    const newOrder = placeOrder({ paymentMethod: selectedPayment });
    if (newOrder) {
      // navigate to confirm with id
      navigate(`/confirm/${newOrder.id}`, { replace: true });
    } else {
      alert('Failed to place order.');
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <Title text1={'PLACE'} text2={'ORDER'} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Payment + Checkout */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
              <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
              <div className="space-y-3">
                {paymentOptions.map(opt => (
                  <div
                    key={opt.id}
                    onClick={() => setSelectedPayment(opt.id)}
                    className={`flex items-center p-3 rounded-md cursor-pointer border transition ${
                      selectedPayment === opt.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="font-medium">{opt.label}</div>
                      <div className="text-sm text-gray-500">{opt.desc}</div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedPayment === opt.id ? 'border-blue-500' : 'border-gray-300'}`}>
                      {selectedPayment === opt.id && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{currency}{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">{currency}{delivery_fee.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>{currency}{(subtotal + delivery_fee).toFixed(2)}</span>
                  </div>
                </div>

                <button onClick={handlePlaceOrder} className="w-full mt-6 bg-black text-white py-3 rounded-md hover:bg-gray-800 transition">
                  Place Order
                </button>

                <Link to="/collection" className="block text-center text-gray-600 hover:text-gray-800 mt-4">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Current Order */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">Current Order</h3>

              {currentItems.length === 0 ? (
                <div className="text-center text-gray-600 py-12">
                  No items in your cart. <Link to="/collection" className="text-blue-600 underline">Shop now</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {currentItems.map((it, idx) => (
                    <div key={idx} className="flex items-center border-b last:border-0 pb-4">
                      <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                        <img src={it.product.image?.[0]} alt={it.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="ml-4 flex-1">
                        <div className="font-medium">{it.product.name}</div>
                        <div className="text-sm text-gray-500">Size: {it.size} · Qty: {it.quantity}</div>
                      </div>
                      <div className="font-semibold">{currency}{it.itemTotal.toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Order History */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">Order History</h3>
              {orders.length === 0 ? (
                <div className="text-gray-600">You have no previous orders yet.</div>
              ) : (
                <div className="space-y-3">
                  {orders.map((o) => (
                    <div key={o.id} className="flex items-center justify-between p-3 border rounded-md">
                      <div>
                        <div className="font-medium">{o.id} · <span className="text-sm text-gray-500">{new Date(o.date).toLocaleString()}</span></div>
                        <div className="text-sm text-gray-500">Status: <span className="font-medium">{o.status}</span></div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{currency}{o.total.toFixed(2)}</div>
                        <Link to={`/confirm/${o.id}`} className="text-sm text-blue-600 hover:underline">View</Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Orders;
