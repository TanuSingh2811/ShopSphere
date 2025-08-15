 
 
import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const BestSeller = () => {
    const {products} = useContext(ShopContext)
    const[bestseller,setBestseller]=useState([])
    useEffect(()=>{
        const bestProducts = products.filter((item)=>(item.bestseller))
        setBestseller(bestProducts.slice(0,5))

    },[products])
  return (
    
    <div className='my-10'>
        <div className="text-3xl text-center py-8">
            <Title text1={"BEST"} text2={"SELLER"}/>
            
            <p className='w-3/4 m-auto  text-xs sm:text-sm md:text-base text-gray-600'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam modi, saepe quibusdam nostrum consequuntur minima labore, repellat itaque sit nesciunt iste enim animi ullam maxime cupiditate impedit voluptatibus voluptates. Fugiat.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {
            bestseller.map((item,index)=>{
              return  <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
            })
        }
      </div>
    </div>
  )
}

export default BestSeller
