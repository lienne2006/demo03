// src/components/Inventory/InventoryDashboard/InventoryDashboard.js
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './InventoryDashboard.module.css';

// Dữ liệu giả định (Mô phỏng dữ liệu từ Backend)

const categories = [
  { name: 'Gỏi & gỏi cuốn', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'Buger', image: 'https://i.pinimg.com/736x/8b/36/9f/8b369fefca44952ef36cc09f830c00e7.jpg' },
  { name: 'Tráng miệng', image: 'https://i.pinimg.com/736x/6c/aa/34/6caa34f61d0ce0077d2c14c5bc3ee171.jpg' },
  { name: 'Nước uống', image: 'https://i.pinimg.com/736x/a7/ee/f2/a7eef27fb01bda1966c99ff81524d040.jpg' },
];

const popularItems = [
  { id: 1, name: 'Chocolate Brownie', price: '15.00', image: 'https://i.pinimg.com/1200x/cc/ae/ab/ccaeabf7766f4f303dba162bc08c907e.jpg', description: 'Dark chocolate, walnuts, fudge swirl. Comes with vanilla ice cream.' },
  { id: 2, name: 'Big Buger', price: '10.00', image: 'https://i.pinimg.com/1200x/43/87/2a/43872a6a74cbe0a791b12eb4c2ee4335.jpg', description: 'Premium beef patty, cheddar, lettuce, tomato, special sauce.' },
  { id: 3, name: 'Macarons', price: '12.00', image: 'https://i.pinimg.com/736x/fb/36/b5/fb36b54eb9ec4fe7a9f9e739b771c520.jpg', description: 'Assorted flavors: pistachio, strawberry, and chocolate.' },
];

// DỮ LIỆU ĐÃ CẬP NHẬT: Thêm image và description cho các mục còn lại
const allFoodItems = [
  ...popularItems, // Thêm 3 item phổ biến vào danh sách tổng
  { id: 4, name: 'Classic Cheesecake', price: '8.50', image: 'https://i.pinimg.com/736x/29/c9/79/29c979f59e3baeffa11459e768022e60.jpg', description: 'Rich cream cheese filling on a graham cracker crust.' },
  { id: 5, name: 'Virgin Mojito', price: '6.00', image: 'https://i.pinimg.com/1200x/1b/49/90/1b4990583a177efa447525794c0d7598.jpg', description: 'Refreshing mix of lime, mint, and soda.' },
];

// Component con: Hiển thị một Item
// Bỏ isPopular và hiển thị mô tả nếu có
const ItemCard = ({ item }) => (
  <div className={styles.itemCard}>
    {/* 🎯 HIỂN THỊ ẢNH MÓN ĂN 🎯 */}
    <img 
        src={item.image} 
        alt={item.name} 
        className={styles.itemImage} 
    />
    <div className={styles.itemDetails}>
      <h4 className={styles.itemName}>{item.name}</h4>
      
      {/* 🎯 HIỂN THỊ MÔ TẢ NẾU TỒN TẠI (áp dụng cho mọi item) */}
      {item.description && (
        <p className={styles.itemDescription}>
          {item.description}
        </p>
      )}
      
      <div className={styles.itemFooter}>
        <button className={styles.editButton}>Edit info</button>
        <span className={styles.itemPrice}>${item.price}</span>
      </div>
    </div>
  </div>
);

const InventoryDashboard = () => {
  return (
    <div className={styles.dashboardContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Inventory Management</h1>
      </header>

      {/* --- All Categories Section --- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>All Categories</h2>
        <div className={styles.categoriesGrid}>
          {categories.map((cat, index) => (
            <div key={index} className={styles.categoryCard}>
              <img src={cat.image} alt={cat.name} className={styles.categoryImage} />
              <span className={styles.categoryName}>{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- Most Popular Section --- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Most popular</h2>
        <div className={styles.itemsGrid}>
          {popularItems.map((item) => (
            <ItemCard key={item.id} item={item} /> // Bỏ isPopular=true
          ))}
        </div>
      </section>

      {/* --- All Foods Section --- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>All foods</h2>
        <div className={styles.itemsGrid}>
          {allFoodItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default InventoryDashboard;