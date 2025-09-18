import React, { useContext, useEffect, useState } from 'react'
import Title from './Title'
import { ShopContext } from '../Context/ShopContext'
import ProductItem from './ProductItem'

const RelatedProduct = ({category, subCategory}) => {
    const [related, setRelated] = useState([])
    const { products } = useContext(ShopContext)
    
    useEffect(() => {
        if (products.length > 0) {
            let productsCopy = [...products];
            // Filter by category and subCategory
            productsCopy = productsCopy.filter((item) => 
                category === item.category && subCategory === item.subCategory
            );
            setRelated(productsCopy.slice(0, 5))
        }
    }, [products, category, subCategory])

    return (
        <div className="mt-12">
            <Title text1={'RELATED'} text2={"PRODUCTS"}/>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-6">
                {related.map((item, index) => (
                    <ProductItem 
                        key={index} 
                        id={item._id} 
                        name={item.name} 
                        image={item.image} 
                        price={item.price}
                    />
                ))}
            </div>
            {related.length === 0 && (
                <div className="text-center py-6 text-gray-500">
                    No related products found.
                </div>
            )}
        </div>
    )
}

export default RelatedProduct