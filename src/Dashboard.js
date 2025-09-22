// src/Dashboard.js

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { fetchProducts, saveProducts } from "./api";
import { useAutoSave } from "./useAutoSave";
import ProductItem from "./ProductItem";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchProducts().then((data) => {
      setProducts(data);
    });
  }, []);

  const handleQuantityChange = (productId, newQuantity) => {
    const newProducts = products.map((p) => {
      if (p.id === productId) {
        return { ...p, quantity: newQuantity };
      }
      return p;
    });
    setProducts(newProducts);
  };

  const handleSaveAll = useCallback(() => {
    console.log(
      "%c[手动保存] 开始执行保存...",
      "color: green; font-weight: bold;"
    );
    saveProducts(products);
  }, [products]);

  useAutoSave(saveProducts, products);

  const filteredProducts = useMemo(() => {
    console.log("计算筛选列表...");
    if (filter === "all") return products;
    return products.filter((p) => p.category === filter);
  }, [products, filter]);

  const totalPrice = useMemo(() => {
    console.log("%c正在计算总价...", "color: orange;");
    return products.reduce((total, p) => total + p.price * p.quantity, 0);
  }, [products]);

  return (
    <div className="dashboard">
      <h1>商品库存管理</h1>

      <div className="toolbar">
        <select onChange={(e) => setFilter(e.target.value)} value={filter}>
          <option value="all">所有分类</option>
          <option value="fruit">水果</option>
          <option value="vegetable">蔬菜</option>
        </select>
        <button onClick={handleSaveAll} className="save-all-btn">
          全部保存
        </button>
        <div className="total-price">总价: ${totalPrice.toFixed(2)}</div>
      </div>

      <div className="product-list">
        {filteredProducts.map((product, index) => (
          <ProductItem
            key={index}
            product={product}
            onQuantityChange={handleQuantityChange}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
