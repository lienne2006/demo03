// src/components/Feedback/ReviewSummaryCard.js
import React from 'react';
import styles from './CustomerFeedbackPage.module.css'; // Dùng CSS chung

const ReviewSummaryCard = ({ title, value, unit, iconUrl, color }) => {
  return (
    <div className={styles.summaryCard} style={{ borderColor: color }}>
      <div className={styles.summaryHeader}>
        <img src={iconUrl} alt={title} className={styles.summaryIcon} />
        <span className={styles.summaryValue}>{value}{unit}</span>
      </div>
      <div className={styles.summaryTitle}>{title}</div>
    </div>
  );
};

export default ReviewSummaryCard;