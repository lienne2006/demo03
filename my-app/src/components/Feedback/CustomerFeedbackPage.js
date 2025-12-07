// src/components/Feedback/CustomerFeedbackPage.js
import React from 'react';
import styles from './CustomerFeedbackPage.module.css';
import ReviewSummaryCard from './ReviewSummaryCard';
import ReviewCard from '../CustomerReview/ReviewCard'; // Tái sử dụng ReviewCard đã có

// --- Dữ liệu giả định ---

const summaryData = [
];

const reviewData = [
  { name: 'Jons Sena', time: '2 days', text: 'Very good', rating: 4.5, avatarUrl: 'https://i.pravatar.cc/150?img=53', dishImageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop' },
  { name: 'Sofia', time: '2 days', text: 'Yummy', rating: 4.0, avatarUrl: 'https://i.pravatar.cc/150?img=54', dishImageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop' },
  { name: 'Anandreansyah', time: '2 days', text: 'hah not bad', rating: 4.5, avatarUrl: 'https://i.pravatar.cc/150?img=55', dishImageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop' },
  { name: 'Anandreansyah', time: '2 days', text: 'the best', rating: 4.5, avatarUrl: 'https://i.pravatar.cc/150?img=56', dishImageUrl: 'https://images.unsplash.com/photo-1565299624942-43400a40d75a?w=600&h=400&fit=crop' },
  { name: 'Anandreansyah', time: '2 days', text: 'omg', rating: 4.5, avatarUrl: 'https://i.pravatar.cc/150?img=57', dishImageUrl: 'https://images.unsplash.com/photo-1616421946399-bf6b7617c46f?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'Anandreansyah', time: '2 days', text: 'Hoymaa', rating: 4.5, avatarUrl: 'https://i.pravatar.cc/150?img=58', dishImageUrl: 'https://images.unsplash.com/photo-1587314153093-6c8a5a415a78?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
];

const CustomerFeedbackPage = () => {
  return (
    <div className={styles.feedbackPage}>
      <header className={styles.header}>
        <h1 className={styles.title}>Customer Feedback</h1>
        <div className={styles.filter}>

        </div>
      </header>

      {/* --- Detail Reviews Section --- */}
      <section className={styles.reviewsListContainer}>
        <div className={styles.reviewsHeader}>
        </div>
        
        <div className={styles.reviewsGrid}>
          {reviewData.map((review, index) => (
            <ReviewCard key={index} review={review} /> 
          ))}
        </div>
      </section>
    </div>
  );
};

export default CustomerFeedbackPage;