// src/api.js

const mockData = [
  { id: 1, name: "苹果 (Apple)", category: "fruit", price: 5, quantity: 20 },
  { id: 2, name: "香蕉 (Banana)", category: "fruit", price: 3, quantity: 50 },
  {
    id: 3,
    name: "胡萝卜 (Carrot)",
    category: "vegetable",
    price: 2,
    quantity: 100,
  },
  {
    id: 4,
    name: "西兰花 (Broccoli)",
    category: "vegetable",
    price: 4,
    quantity: 30,
  },
];

export const fetchProducts = () => {
  console.log("API: 正在获取商品列表...");
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("API: 商品列表获取成功。");
      resolve(mockData);
    }, 500);
  });
};

export const saveProducts = (products) => {
  const startTime = new Date().toLocaleString();
  console.log(`--- API: 正在保存数据  ---`, products);
  return new Promise((resolve) => {
    // 生成 1000~4000 的随机延迟时间
    const delay = Math.floor(Math.random() * (4000 - 1000 + 1)) + 1000;
    setTimeout(() => {
      console.log(
        `--- API: 数据保存成功 开始时间: ${startTime} & 结束时间: ${new Date().toLocaleString()} ---`
      );
      console.log(`--- API: 数据} ---`, products);
      resolve({ success: true });
    }, delay);
  });
};
