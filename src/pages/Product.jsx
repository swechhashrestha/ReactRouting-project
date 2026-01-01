import React from 'react'
import { useState, useEffect } from 'react';
import './Product.css'
function Product() {
  const[product,setProduct]=useState([]);
  const getProduct= async ()=>{
    let res= await fetch('https://dummyjson.com/products')
    res= await res.json();
    console.log(res.products);
    setProduct(res.products);
  }
  useEffect(()=>{
    getProduct();
  }, []);
  return (
    <div>
      {product?.length > 0 ? (
        <div className='if_parent'>
          {
            product.map((item)=>{
              return (
                <div key={item.id} className='box'>
                  <img src={item.thumbnail} alt="thumbnail"/>
                  <h1>{item.title}</h1>
                  <p>Rs.{item.price}</p>
                  </div>
              )
            })
          }
        </div>):(
        <div className='else'>Loading....... </div>
        )}
    </div>
  )
}

export default Product
