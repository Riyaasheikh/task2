import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom' // ✅ import useNavigate
import { ShopContext } from '../Context/ShopContext';
import { assets } from '../assets/assets';
import FavoriteButton from '../Components/FavouriteItem'
import RelatedProduct from '../Components/RelatedProduct';

// ✅ Cart Popup Component
const CartPopup = ({ product, selectedSize, selectedColor, onClose }) => {
  const navigate = useNavigate(); // ✅ useNavigate inside the popup

  if (!product) return null;

  return (
    <div className="fixed inset-0 flex justify-end z-50">
      {/* Overlay */}
      <div 
        className="absolute inset-0  bg-opacity-50 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Popup Card */}
      <div className="relative w-full sm:w-96 bg-white shadow-xl h-full sm:h-auto sm:rounded-lg sm:my-10 flex flex-col">
        <button 
          className="absolute top-4 right-4 text-gray-600 hover:text-black"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="p-6 flex flex-col space-y-4">
          <h2 className="text-lg font-semibold text-green-600">✔ Item added to your cart</h2>

          {/* Product Info */}
          <div className="flex space-x-4">
            <img 
              src={product.image?.[0]} 
              alt={product.name} 
              className="w-20 h-28 object-cover rounded-md border"
            />
            <div className="flex flex-col justify-between text-sm text-gray-700">
              <p className="font-medium">{product.name}</p>
              {selectedSize && <p><span className="font-semibold">Size:</span> {selectedSize}</p>}
              {selectedColor && <p><span className="font-semibold">Color:</span> {selectedColor}</p>}
              <p><span className="font-semibold">Fabric:</span> Indian Silk</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col space-y-3">
            <button 
              onClick={() => navigate('/cart')} 
              className="w-full bg-gray-800 text-white py-2 rounded-md hover:bg-black"
            >
              View cart
            </button>
            <button 
              onClick={() => navigate('/order')} 
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
            >
              Check out
            </button>
            <button 
              className="w-full text-blue-600 underline py-2"
              onClick={onClose}
            >
              Continue shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


const Product = () => {
  const { productId } = useParams();
  const { products, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  // const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (products && productId) {
      const foundProduct = products.find(item => item._id === productId);
      if (foundProduct) {
        setProductData(foundProduct);
        if (foundProduct.image && foundProduct.image.length > 0) {
          setSelectedImage(foundProduct.image[0]);
        }
      }
    }
  }, [productId, products]);

  // const handleQuantityChange = (change) => {
  //   setQuantity(prev => Math.max(1, prev + change)); // ✅ can't go below 1
  // };

  const handleAddToCart = () => {
    if (!productData || !selectedSize) return;
    addToCart(productData._id, selectedSize); // ✅ pass quantity too
    setShowPopup(true);
  };

  if (!productData) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-10 border-t">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Product Images */}
        <div className="md:w-1/2">
          <div className="sticky top-8">
            <div className="mb-4 bg-white rounded-lg overflow-hidden shadow-lg">
              <img 
                src={selectedImage} 
                className="w-full h-96 object-cover"
                alt={productData.name}
              />
            </div>
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {productData.image?.map((img, index) => (
                <img 
                  key={index}
                  src={img} 
                  alt={`${productData.name} view ${index + 1}`}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 object-cover cursor-pointer rounded-md border-2 ${
                    selectedImage === img ? 'border-blue-500' : 'border-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{productData.name}</h1>
          
          <p className="text-2xl font-semibold text-gray-900 mb-6">${productData.price}</p>
          
          <p className="text-gray-700 mb-6">{productData.description || "Premium quality product."}</p>
          
          {/* Size */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-2">Size</h3>
            <div className="flex space-x-2">
              {productData.sizes.map((item,index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSize(item)}
                  className={`w-10 h-10 rounded-md border ${
                    selectedSize === item 
                      ? 'border-blue-500 bg-blue-50 text-blue-700' 
                      : 'border-gray-300 text-gray-700'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          
          {/* Color */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-2">Color</h3>
            <div className="flex space-x-2">
              {['Black', 'Blue', 'White', 'Gray'].map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded-md border ${
                    selectedColor === color 
                      ? 'border-blue-500 bg-blue-50 text-blue-700' 
                      : 'border-gray-300 text-gray-700'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
          
          {/* Quantity */}
         
          
          
          {/* Add to Cart */}
          <div className="flex space-x-4">
            <button 
              className={`flex-1 py-3 px-6 rounded-md transition-colors ${
                selectedSize 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed'
              }`}
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
            <FavoriteButton productId={productId}/>
          </div>
        </div>
      </div>

      {productData.category && (
        <RelatedProduct category={productData.category} subCategory={productData.subCategory}/>
      )}

      {/* ✅ Cart Popup */}
      {showPopup && (
        <CartPopup 
          product={productData} 
          selectedSize={selectedSize} 
          selectedColor={selectedColor} 
          onClose={() => setShowPopup(false)} 
        />
      )}
    </div>
  );
}

export default Product;
