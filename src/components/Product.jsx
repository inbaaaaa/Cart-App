
import  './Product.css' 
import { useContext } from 'react'
import { appContext } from '../App.jsx';


const Product = ({items}) => {
const {cart,setCart}= useContext(appContext);

    const Name =items.name.length > 21?items.name.substring(0,21)+"...":items.name;

    const addCart=()=>{
   setCart([...cart,items]);
    };
    const removeCart=()=>{
   setCart(cart.filter((e)=>e.id!==items.id));
     
    };
  return (
    <div className="product" >
        <div className="image"> 
            <img src={items.pic} alt={items.name} />
            </div>
        
        <div className="details">
            <h3>{Name}</h3>
         <p>Price Rs: ₹ {items.amt}</p>
        {cart.includes(items)?( <button className="remove" onClick={removeCart}>Remove from cart</button>):( <button onClick={addCart}>Add to cart</button>)}
        </div>
    </div>
  )
}

export default Product;