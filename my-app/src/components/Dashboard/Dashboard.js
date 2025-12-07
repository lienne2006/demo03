import React from 'react';
import styles from './Dashboard.module.css';
import Header from '../Layout/Header'; 
import StatCard from './StatCard';
import OrderCard from './OrderCard';

// Dữ liệu giả cho Stat Cards
const statData = [
];

// Dữ liệu giả cho Order Cards (ĐÃ THÊM customerAvatarUrl khác nhau cho mỗi order)
const orderData = [
  { id: 1123, status: 'delivered', date: '28/11/24', time: '12:00', name: 'Khách 1', total: 40.00, customerAvatarUrl: 'https://i.pravatar.cc/150?img=21', highlighted: false },
  { id: 1180, status: 'delivered', date: '28/11/24', time: '12:00', name: 'Khách 2', total: 40.00, customerAvatarUrl: 'https://i.pravatar.cc/150?img=22', highlighted: false },
  // Dòng highlight trong ảnh
  { id: 1124, status: 'in progress', date: '28/11/24', time: '12:00', name: 'Khách 3', total: 40.00, customerAvatarUrl: 'https://i.pravatar.cc/150?img=23', highlighted: true }, 
  { id: 1125, status: 'in progress', date: '28/11/24', time: '12:00', name: 'Khách 4', total: 40.00, customerAvatarUrl: 'https://i.pravatar.cc/150?img=24', highlighted: false },
  { id: 1126, status: 'in progress', date: '28/11/24', time: '12:00', name: 'Khách 5', total: 40.00, customerAvatarUrl: 'https://i.pravatar.cc/150?img=25', highlighted: false },
  { id: 1127, status: 'in progress', date: '28/11/24', time: '12:00', name: 'Khách 6', total: 40.00, customerAvatarUrl: 'https://i.pravatar.cc/150?img=26', highlighted: false },
];

const Dashboard = () => {
  const filterOptions = [
    { label: '10 Apr 2025 - 10 May 2025', value: 'current' },
    { label: 'Last 30 days', value: 'last30' },
  ];

  return (
    <div className={styles.dashboard}>
      
      {/* HEADER COMPONENT */}
      <Header
        title="Dashboard"
        subtitle="Hi,ADMIN . Welcome back!"
        filterLabel="Filter Periode"
        filterOptions={filterOptions}
      />
      
      {/* ➡️ THẺ THỐNG KÊ */}
      <section className={styles.statsGrid}>
        {statData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </section>

      {/* DANH SÁCH ĐƠN HÀNG */}
      <section className={styles.recentOrders}>
        <div className={styles.ordersHeader}>
          <button className={styles.filterButton}>Filter Order</button>
        </div>
        
        <div className={styles.ordersList}>
          {orderData.map((order) => (
            // Truyền Order object xuống OrderCard
            <OrderCard key={order.id} order={order} /> 
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;