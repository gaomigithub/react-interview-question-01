// src/ProductItem.js

import React, { useState } from "react";

function ProductItem({ product, onQuantityChange }) {
  const [inputValue, setInputValue] = useState(product.quantity);

  const handleInputChange = (e) => {
    const newQuantity = e.target.value;
    setInputValue(newQuantity);
    onQuantityChange(product.id, Number(newQuantity) || 0);
  };

  const handleIncrement = () => {
    const newQuantity = (Number(inputValue) || 0) + 1;
    setInputValue(newQuantity);
    onQuantityChange(product.id, newQuantity);
  };

  console.log(`渲染商品: ${product.name}`);

  return (
    <div className="product-item">
      <span>
        {product.name} ({product.category}) - ${product.price}
      </span>
      <div className="controls">
        <input
          type="number"
          value={inputValue}
          onChange={handleInputChange}
          className="quantity-input"
        />
        <button onClick={handleIncrement}>增加库存</button>
      </div>
    </div>
  );
}

export default ProductItem;
