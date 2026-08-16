//add not found case

import React from "react";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 30000 },
  { id: 3, name: "Headphones", price: 2000 },
  { id: 4, name: "Keyboard", price: 1500 }
];

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((product) => product.id == id);
  if (!product) {
    return <h2>Product not found</h2>;
  }
  
  return (
    <div>
      <h2>Product Details</h2>
      <p>Name: {product.name}</p>
      <p>Price: {product.price}</p>
    </div>
  );
}

function Que_2() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/p/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Que_2;