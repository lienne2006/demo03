import React from 'react';
import styles from './ReviewCard.module.css';

const StarRating = ({ rating }) => {
// ... (StarRating component giữ nguyên) ...
  const fullStars = Math.floor(rating);
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <span key={i} className={i < fullStars ? styles.filledStar : styles.emptyStar}>
        ★
      </span>
    );
  }
  return <div className={styles.rating}>{stars} {rating.toFixed(1)}</div>;
};

// Destructure thêm avatarUrl và dishImageUrl
const ReviewCard = ({ review }) => {
  const { name, time, text, rating, avatarUrl, dishImageUrl } = review; 
  return (
    <div className={styles.card}>
      <div className={styles.cardContent}>
        
        {/* 🎯 THAY THẾ AVATAR PLACEHOLDER BẰNG ẢNH 🎯 */}
        <div className={styles.avatarPlaceholder}>
          <img src={avatarUrl} alt={name} className={styles.avatarImage} /> 
        </div>
        
        <div className={styles.info}>
          <div className={styles.name}>{name}</div>
          <div className={styles.time}>{time} ago</div>
        </div>
        <p className={styles.text}>{text}</p>
        <StarRating rating={rating} />
      </div>
      
      {/* 🎯 THAY THẾ DISH IMAGE PLACEHOLDER BẰNG ẢNH MÓN ĂN 🎯 */}
      <div className={styles.imagePlaceholder}>
        <img src={dishImageUrl} alt="Dish" className={styles.dishImage} /> 
      </div>
    </div>
  );
};

export default ReviewCard;