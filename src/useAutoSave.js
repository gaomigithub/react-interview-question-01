// src/useAutoSave.js

import { useEffect, useRef } from "react";

export const useAutoSave = (onSave, products, delay = 2000) => {
  useEffect(() => {
    console.log("检测到 products 变化，2秒后将触发自动保存...");

    const handler = setTimeout(() => {
      console.log(
        "%c[自动保存] 开始执行保存...",
        "color: blue; font-weight: bold;"
      );
      onSave(products);
    }, delay);
  }, [products, onSave, delay]);
};
