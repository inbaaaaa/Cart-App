import {useEffect, useState,useContext} from 'react'
import './Cart.css'
import { appContext } from '../App.jsx';

export const Card = () => {

const {cart}= useContext(appContext);
  
  const [total,setTotal]=useState(0);

  useEffect(()=>{
    setTotal(cart.reduce((acc,curr)=>acc+parseInt(curr.amt),0));
  },[cart]);
  return (
  <>
  <h1>Cart Products</h1>

    <div className="container">
      
        
          {cart.map((items)=>(
          <div className="cart-products" key={items.id}>
            <div className="img" >
          <img src={items.pic} alt={items.name} />
        </div>

        <div className="cart-details">
          <h3>{items.name}</h3>
          <p>Price Rs: ₹ {items.amt }</p>
        </div>
        </div>
          ))
            }  
          
      </div>
      
      <h2>Total Price is Rs: ₹ {total}</h2>

  </>
  )
}
