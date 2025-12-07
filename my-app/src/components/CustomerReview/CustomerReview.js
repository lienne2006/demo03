import React from 'react';
import styles from './CustomerReview.module.css';
import StatCard from '../Dashboard/StatCard'; 
import ReviewCard from './ReviewCard';


const statData = [
];

// Dữ liệu review 
const reviewData = [
  { 
    name: 'Jons Sena', 
    time: '2 days', 
    text: 'Món ăn rất ngon, tôi sẽ quay lại!', 
    rating: 4.5, 
    avatarUrl: 'https://i.pravatar.cc/150?img=50', 
    dishImageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop' // URL ảnh món ăn riêng
  },
  { 
    name: 'Sofia', 
    time: '2 days', 
    text: 'Phục vụ nhanh chóng và chuyên nghiệp.', 
    rating: 4.0, 
    avatarUrl: 'https://i.pravatar.cc/150?img=51', 
    dishImageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop'
  },
  { 
    name: 'Andreamsyah', 
    time: '2 days', 
    text: 'Cần cải thiện chất lượng món tráng miệng.', 
    rating: 4.2, 
    avatarUrl: 'https://i.pravatar.cc/150?img=52', 
    dishImageUrl: 'https://images.unsplash.com/photo-1565299624942-43400a40d75a?w=600&h=400&fit=crop'
  },
];

const CustomerReview = () => {
  return (
    <div className={styles.customerReview}>
      <header className={styles.header}>
        <h2>Dashboard</h2>
        <div className={styles.filter}>
          <span>Lọc theo thời gian</span>
          <select>
            <option>2/11/2025 - 3/12/2025</option>
          </select>
        </div>
      </header>

      <section className={styles.statsGrid}>
        {statData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </section>

      <section className={styles.customerReviewSection}>
        <div className={styles.reviewHeader}>
          <h3>Customer Review</h3>
          <p>hú hú khẹc khẹc.</p>
          <div className={styles.navigation}>
            <button className={styles.arrow}>{'<'}</button>
            <button className={styles.arrow}>{'>'}</button>
          </div>
        </div>
        
        <div className={styles.reviewsList}>
          {reviewData.map((review, index) => (
            <ReviewCard key={index} review={review} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default CustomerReview;