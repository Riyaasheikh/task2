import React, { useState, useEffect } from 'react';

const FavoriteButton = ({ productId }) => {
  // Initialize state from localStorage
  const [isFavorite, setIsFavorite] = useState(false);
  
  // Load favorite status from localStorage when component mounts
  useEffect(() => {
    const savedFavorite = localStorage.getItem(`favorite_${productId}`);
    if (savedFavorite !== null) {
      setIsFavorite(savedFavorite === 'true');
    }
  }, [productId]);

  // Toggle favorite status and save to localStorage
  const toggleFavorite = () => {
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState);
    localStorage.setItem(`favorite_${productId}`, newFavoriteState);
  };

  return (
    <button 
      onClick={toggleFavorite}
      className={`p-3 border rounded-md transition-all duration-300 ${
        isFavorite 
          ? 'border-red-300 bg-red-50' 
          : 'border-gray-300 hover:bg-gray-100'
      }`}
    >
      <svg 
        className={`w-6 h-6 transition-all duration-300 ${
          isFavorite 
            ? 'text-red-500 fill-current animate-bounce' 
            : 'text-gray-600'
        }`} 
        fill={isFavorite ? "currentColor" : "none"} 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth="2" 
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
        />
      </svg>
    </button>
  );
};

export default FavoriteButton;