import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import Title from "../Components/Title";
import { Link } from "react-router-dom";

const Cart = () => {
  const { products, currency, cart, UpdatQuantity, navigate } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const [subtotal, setSubtotal] = useState(0);

  useEffect(() => {
    const temp = [];
    let total = 0;
    
    for (const itemId in cart) {
      for (const size in cart[itemId]) {
        if (cart[itemId][size] > 0) {
          const product = products.find(p => p._id === itemId);
          if (product) {
            const itemTotal = product.price * cart[itemId][size];
            total += itemTotal;
            
            temp.push({
              _id: itemId,
              size: size,
              quantity: cart[itemId][size],
              product: product,
              itemTotal: itemTotal
            });
          }
        }
      }
    }
    
    setCartData(temp);
    setSubtotal(total);
  }, [cart, products]);

  if (cartData.length === 0) {
    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <Title text1={'MY'} text2={'CART'} />
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛒</div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-4">Your cart is empty</h3>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet</p>
            <Link 
              to="/collection" 
              className="bg-black text-white px-8 py-3 rounded-md hover:bg-gray-800 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <Title text1={'MY'} text2={'CART'} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-6">Cart Items ({cartData.length})</h2>
              
              {cartData.map((item, index) => (
                <div key={index} className="flex items-center border-b border-gray-200 py-4 last:border-b-0">
                  {/* Product Image */}
                  <div className="w-20 h-20 flex-shrink-0">
                    <img 
                      src={item.product.image?.[0]} 
                      alt={item.product.name}
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>
                  
                  {/* Product Details */}
                  <div className="ml-4 flex-1">
                    <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                    <p className="text-sm text-gray-500">Size: {item.size}</p>

                    {/* Quantity Controls */}
                    <div className="flex items-center mt-2">
                      <button
                        onClick={() => item.quantity > 1 && UpdatQuantity(item._id, item.size, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-l-md hover:bg-gray-300"
                      >
                        -
                      </button>
                      <div className="w-12 h-8 flex items-center justify-center bg-gray-100 border-t border-b">
                        {item.quantity}
                      </div>
                      <button
                        onClick={() => UpdatQuantity(item._id, item.size, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-r-md hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <p className="text-lg font-semibold text-gray-900 mt-2">
                      {currency}{item.product.price} × {item.quantity} = {currency}{item.itemTotal}
                    </p>
                  </div>
                  
                  {/* Remove Button */}
                  <button 
                    onClick={() => UpdatQuantity(item._id, item.size, 0)}
                    className="text-red-500 hover:text-red-700 ml-4 cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{currency}{subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">{currency}10.00</span>
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>{currency}{(subtotal + 10).toFixed(2)}</span>
                  </div>
                </div>
               
                <button onClick={() => navigate('/place-order')} className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition-colors mt-6">
                  Proceed to Checkout
                </button>
            
                <Link 
                  to="/collection" 
                  className="w-full text-center text-gray-600 hover:text-gray-800 block mt-4"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
