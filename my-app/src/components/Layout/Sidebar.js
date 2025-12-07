import React, { useState } from 'react'; // Bắt buộc phải import useState
import { Link, useLocation, useNavigate } from 'react-router-dom'; 

import styles from './Sidebar.module.css';

// Component Sidebar nhận các props: logo, title, items, user, onLogout
const Sidebar = ({ logo, title, items, user, onLogout }) => { 
  const location = useLocation();
  const navigate = useNavigate();
  // Khai báo state để quản lý trạng thái đóng/mở của dropdown menu
  const [isMenuOpen, setIsMenuOpen] = useState(false); 

  // Hàm xử lý Log out
  const handleLogoutClick = (e) => {
    e.preventDefault(); // Ngăn chặn hành vi mặc định của thẻ <a>
    onLogout(); // Gọi hàm onLogout được truyền từ App.js (để chuyển hướng về /login)
    setIsMenuOpen(false);
  };

  // Hàm chuyển đổi trạng thái mở/đóng menu (gọi khi click vào khu vực tài khoản)
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <aside className={styles.sidebar}> 
      <div className={styles.logoContainer}>
        {/* START: LOGIC CHO AVATAR Ở HEADER */}
        {/* Sử dụng user.headerAvatarUrl cho avatar ở trên cùng */}
        {user && user.headerAvatarUrl ? ( 
            <img 
                src={user.headerAvatarUrl} 
                alt="User Avatar" 
                className={styles.headerAvatar} // Class CSS cho avatar lớn
            />
        ) : (
            // Fallback: Nếu không có avatar, hiển thị logo text cũ
            <div className={`${styles.logo} ${logo === 'KFC Logo' ? styles.kfc : ''}`}>{logo}</div> 
        )}
        {/* END: LOGIC CHO AVATAR Ở HEADER */}
        {title && <span className={styles.title}>{title}</span>}
      </div>
      
      <nav className={styles.nav}>
        <ul>
          {items.map((item) => (
            <li 
              key={item.path} 
              className={location.pathname === item.path ? styles.active : ''}
            >
              <Link to={item.path} className={styles.link}>
                <span className={styles.icon}>{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* START: KHU VỰC TÀI KHOẢN NGƯỜI DÙNG (FOOTER) */}
      {user && (
        <div className={`${styles.userAccount} ${isMenuOpen ? styles.open : ''}`}>
          
          {/* Dropdown Menu Profile và Log out */}
          <ul className={styles.userMenu}>
            <li>
              {/* Profile chuyển hướng đến /profile */}
              <Link to="/profile" onClick={() => setIsMenuOpen(false)}>Profile</Link>
            </li>
            <li>
              {/* Log out gọi hàm xử lý */}
              <a href="#" onClick={handleLogoutClick}>Log out</a>
            </li>
          </ul>

          {/* Thông tin Avatar và Email, click để mở/đóng menu */}
          <div className={styles.userAccountContainer} onClick={toggleMenu} style={{padding: '20px 30px'}}>
            <img 
              src={user.avatarUrl} // Sử dụng user.avatarUrl cho avatar ở footer
              alt="Avatar" 
              className={styles.avatar} // Class CSS cho avatar nhỏ
            />
            <div className={styles.userInfo}>
              <p className={styles.userEmail}>{user.email}</p>
              <p className={styles.userStatus}>Admin</p>
            </div>
            {/* Icon mũi tên chỉ trạng thái menu */}
            <span className={styles.icon} style={{marginLeft: 'auto'}}>{isMenuOpen ? '▲' : '▼'}</span> 
          </div>
        </div>
      )}
      {/* END: KHU VỰC TÀI KHOẢN NGƯỜI DÙNG */}
    </aside>
  );
};

export default Sidebar;