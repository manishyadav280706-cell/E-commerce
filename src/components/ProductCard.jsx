import React from 'react'
import {useDispatch} from "react-redux";
import {addToCart} from "../features/cartSlice";

const ProductCard = ({product}) => {
    const dispatch = useDispatch();
    
    const handleAddToCart = () => {
        dispatch(addToCart(product));
        alert("Product added to cart 🛒")
    }
  return (
    <div className='w-64 rounded-xl border border-slate-700 bg-slate-900 p-4 text-white shadow-lg'>
        <img className='h-40 w-full object-contain mb-3' src={product.image} alt={product.title} />

        <h2 className='text-sm font-semibold line-clamp-2'>{product.title}</h2>

        <p className='text-green-400 font-bold mt-2'>{product.price}</p>

        <button onClick={handleAddToCart} className='mt-4 w-full rounded-lg bg-sky-500 py-2 text-sm font-medium hover:bg-sky-600 transition'>Add to Cart</button>
    </div>
  )
}

export default ProductCard


