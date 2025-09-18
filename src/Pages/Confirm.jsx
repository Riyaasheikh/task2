// src/Pages/Confirm.jsx
import React, { useContext, useEffect, useRef, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useParams, Link } from "react-router-dom";
import { gsap } from "gsap";
import Title from "../Components/Title";

const PartyPopper = ({ x = 0, y = 0, delay = 0 }) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const pieces = el.querySelectorAll('.piece');
    gsap.set(pieces, { y: 0, opacity: 1 });
    gsap.to(pieces, {
      duration: 1.2,
      delay,
      y: -120,
      rotation: () => Math.random() * 360,
      x: () => (Math.random() - 0.5) * 200,
      stagger: 0.02,
      ease: "power3.out",
      opacity: 0,
    });
  }, [delay]);
  return (
    <div ref={ref} style={{ position: 'absolute', left: x, top: y, pointerEvents: 'none' }}>
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className="piece"
          style={{
            width: 8,
            height: 12,
            background: `hsl(${Math.floor(Math.random() * 360)} 70% 55%)`,
            margin: 2,
            display: 'inline-block',
            transformOrigin: 'center center',
          }}
        />
      ))}
    </div>
  );
};

const Confirm = () => {
  const { id } = useParams();
  const { orders, currency } = useContext(ShopContext);
  const [order, setOrder] = useState(null);
  const containerRef = useRef(null);
  const [showPoppers, setShowPoppers] = useState(false);

  useEffect(() => {
    const found = orders.find(o => o.id === id);
    if (found) setOrder(found);
    else {
      // try to read from localStorage (in case direct link)
      try {
        const stored = JSON.parse(localStorage.getItem('shop_orders_v1') || '[]');
        const f = stored.find(o => o.id === id);
        if (f) setOrder(f);
      } catch (e) {
        console.error(e);
      }
    }
  }, [id, orders]);

  useEffect(() => {
    if (!order) return;
    // small entrance anim
    gsap.from(containerRef.current, { opacity: 0, y: 30, duration: 0.6 });
    // show poppers a couple times
    setShowPoppers(true);
    const t = setTimeout(() => setShowPoppers(false), 2200);
    return () => clearTimeout(t);
  }, [order]);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-lg">
          <h3 className="text-xl font-semibold mb-4">Order not found</h3>
          <p className="text-gray-600 mb-6">We couldn't find that order. Please check your order ID or contact support at <span className="font-medium">forever@123</span>.</p>
          <Link to="/" className="inline-block bg-black text-white py-2 px-4 rounded-md">Go Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto" ref={containerRef}>
        <Title text1={'ORDER'} text2={'CONFIRMED'} />

        <div className="bg-white rounded-lg shadow-md p-8 mt-6 relative overflow-hidden">
          {/* Poppers absolute elements */}
          {showPoppers && (
            <>
              <PartyPopper x="10%" y="-10px" delay={0} />
              <PartyPopper x="60%" y="10px" delay={0.2} />
              <PartyPopper x="35%" y="-20px" delay={0.45} />
            </>
          )}

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold mb-1">Thank you! Your order is confirmed.</h2>
            <p className="text-gray-600">We've sent the details to your email. Contact us at <span className="font-medium">forever@123</span> to see order details.</p>
          </div>

          <div className="mt-6 border-t pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm text-gray-500">Order ID</div>
              <div className="font-medium">{order.id}</div>
            </div>
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm text-gray-500">Placed</div>
              <div className="font-medium">{new Date(order.date).toLocaleString()}</div>
            </div>
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm text-gray-500">Payment</div>
              <div className="font-medium">{order.paymentMethod}</div>
            </div>

            <div className="mt-4">
              <h4 className="font-semibold mb-2">Items</h4>
              <div className="space-y-2">
                {order.items.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-12 h-12 overflow-hidden rounded-md mr-3">
                        <img src={it.image?.[0]} alt={it.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">{it.name}</div>
                        <div className="text-xs text-gray-500">Size: {it.size} · Qty: {it.quantity}</div>
                      </div>
                    </div>
                    <div className="font-medium">{currency}{it.itemTotal.toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t pt-4">
              <div className="flex justify-between text-gray-600 mb-2">
                <div>Subtotal</div>
                <div>{currency}{order.subtotal.toFixed(2)}</div>
              </div>
              <div className="flex justify-between text-gray-600 mb-2">
                <div>Delivery</div>
                <div>{currency}{order.deliveryFee.toFixed(2)}</div>
              </div>
              <div className="flex justify-between font-semibold text-lg">
                <div>Total</div>
                <div>{currency}{order.total.toFixed(2)}</div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link to="/collection" className="flex-1 text-center py-3 rounded-md bg-black text-white">Continue Shopping</Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Confirm;
