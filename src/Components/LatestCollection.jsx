import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../Context/ShopContext"; // adjust path if needed
import Title from './Title'
import ProductItem from "./ProductItem";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [latestproducts, setLatestProducts] = useState([]);
  
  useEffect(() => {
    setLatestProducts(products.slice(0, 10));
  }, [products]); // include products as dependency in case it changes

  return (
    <div className="my-10">
      {/* Title Section */}
      <div className="text-center py-8 text-3xl">
        <Title text1={"LATEST"} text2={"COLLECTION"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Non odit facilis veniam neque exercitationem ab,
          laboriosam sit fuga aspernatur animi eius reiciendis similique hic dicta velit impedit praesentium, qui ullam.
        </p>
      </div>

      {/* Grid of Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {latestproducts.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default LatestCollection;
