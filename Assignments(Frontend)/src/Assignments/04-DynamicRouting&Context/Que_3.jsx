//go back button

import React from "react";
import { BrowserRouter, Routes, Route, useNavigate, useParams } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 30000 },
  { id: 3, name: "Headphones", price: 2000 },
  { id: 4, name: "Keyboard", price: 1500 }
];

function ProductList() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Product List</h2>
      {products.map((product) => (
        <p key={product.id} onClick={() => navigate(`/p/${product.id}`)} style={{ cursor: "pointer" }}>{product.name}</p>
      ))}
    </div>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((product) => product.id == id);

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div>
      <h2>Product Details</h2>

      <p>Name: {product.name}</p>
      <p>Price: {product.price}</p>

      <button onClick={() => navigate("/list")}>
        Back to List
      </button>
    </div>
  );
}

function Que_3() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/list" element={<ProductList />} />
        <Route path="/p/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Que_3;