import React, { useState } from 'react'
import data from '../items.json'
import Product from './Product';
import './Home.css'
export const Home = () => {

  const [product] = useState(data);
  
  return (
    <>
    
    <div className="productitems">
      {product.map((items)=>(
        <Product key={items.id} items={items}/>
      ))}
    </div>
   </>
  )
}
