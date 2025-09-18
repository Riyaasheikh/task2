import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import ProductItem from "../Components/ProductItem";
import { assets } from "../assets/assets";
import Title from "../Components/Title";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [filters, setFilter] = useState([]);
  const [showfilter, setShowFilter] = useState(true);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relevant");
  
  const Toggle = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };
  
  const toggleSubtitle = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setSubCategory((prev) => [...prev, e.target.value]);
    }
  };
  
  useEffect(() => {
    setFilter(products);
  }, [products]);

  const ApplyFilter = () => {
    let productsCopy = [...products];
    
    // Apply search filter with safety check
    if (showSearch && search) {
      const searchTerm = typeof search === 'string' ? search.toLowerCase() : String(search).toLowerCase();
      productsCopy = productsCopy.filter(item =>
        item.name?.toLowerCase().includes(searchTerm)
      );
    }
    
    // Apply category filter
    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category)
      );
    }
    
    // Apply subCategory filter
    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(item.subCategory)
      );
    }

    setFilter(productsCopy);
  };
  
  const sortProduct = () => {
    let filterproducts = [...filters];
    switch (sortType) {
      case "low-high":
        setFilter(filterproducts.sort((a, b) => a.price - b.price));
        break;
      case "high-low":
        setFilter(filterproducts.sort((a, b) => b.price - a.price));
        break;
      default:
        ApplyFilter();
        break;
    }
  };
  
  useEffect(() => {
    ApplyFilter();
  }, [category, subCategory, search, showSearch]);
  
  useEffect(() => {
    sortProduct();
  }, [sortType]);

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      <div className="min-w-60">
        <p
          className="my-2 text-xl flex items-center cursor-pointer gap-2"
          onClick={() => setShowFilter(!showfilter)}
        >
          FILTERS
          <img
            className={`h-3 sm:hidden ${showfilter ? "rotate-90" : ""}`}
            src={assets.dropdown_icon}
            alt="Dropdown"
          />
        </p>
        <div>
          <div
            className={`border border-gray-300 pl-5 py-3 mt-6 ${
              showfilter ? "" : "hidden"
            }`}
          >
            <p className="mb-3 text-sm font-medium">CATEGORIES</p>
            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              <p className="flex gap-2">
                <input type="checkbox" value={"Men"} onChange={Toggle} />
                Mens
              </p>
              <p className="flex gap-2">
                <input type="checkbox" value={"Women"} onChange={Toggle} />
                Womens
              </p>
              <p className="flex gap-2">
                <input type="checkbox" value={"Kids"} onChange={Toggle} />
                Kids
              </p>
            </div>
          </div>
          
          <div
            className={`border border-gray-300 pl-5 py-3 my-5 ${
              showfilter ? "" : "hidden"
            }`}
          >
            <p className="mb-3 text-sm font-medium">Type</p>
            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              <p className="flex gap-2">
                <input
                  type="checkbox"
                  value={"Topwear"}
                  onChange={toggleSubtitle}
                />
                Topwear
              </p>
              <p className="flex gap-2">
                <input
                  type="checkbox"
                  value={"Bottomwear"} 
                  onChange={toggleSubtitle}
                />
                Bottomwear
              </p>
              <p className="flex gap-2">
                <input
                  type="checkbox"
                  value={"Winterwear"}
                  onChange={toggleSubtitle}
                />
                Winterwear
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"ALL "} text2={"COLLECTIONS"} />
          <select
            onChange={(e) => setSortType(e.target.value)}
            className="border-2 border-gray-300 text-sm px-2"
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low-High</option>
            <option value="high-low">Sort by: High-Low</option>
          </select>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {filters.map((item, index) => (
  <ProductItem
    key={index}
    id={item._id} // Use _id instead of id
    image={item.image}
    name={item.name}
    price={item.price}
  />
))}
        </div>
        {filters.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            No products found matching your search criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;