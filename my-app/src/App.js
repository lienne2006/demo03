import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Outlet, Link, Navigate } from 'react-router-dom';

// === IMPORT CÁC COMPONENTS CỦA BẠN ===
import Dashboard from './components/Dashboard/Dashboard';
import CustomerReview from './components/CustomerReview/CustomerReview';
// Đổi đường dẫn nếu cần thiết, ví dụ:
import Sidebar from './components/Layout/Sidebar'; 

// Components Inventory
import InventoryDashboard from './components/Inventory/InventoryDashboard/InventoryDashboard';
import AddNewInventory from './components/Inventory/AddNewInventory/AddNewInventory'; 
//Conponent Báo cáo tồn kho giả định
import CustomerFeedbackPage from './components/Feedback/CustomerFeedbackPage';
// === CSS ===
import styles from './App.module.css';
import './App.global.css'; 
// Component giả định
const StockReport = () => <h1>Báo cáo Tồn Kho</h1>;

// --- COMPONENT MỚI ---
const LoginPage = ({ onLogin }) => (
    <div style={{ padding: '50px', textAlign: 'center' }}>
        <h1>Trang Đăng Nhập</h1>
        <p>Đây là trang Đăng nhập. Sau khi Log out, bạn sẽ được chuyển về đây.</p>
        <button onClick={onLogin} style={{ padding: '10px 20px', fontSize: '16px' }}>
            Đăng nhập (Demo)
        </button>
    </div>
);

const ProfilePage = () => (
    <div style={{ padding: '50px', border: '1px solid #ccc', margin: '20px' }}>
        <h2>📝 Thông tin Tài khoản Admin</h2>
        <p><strong>Email:</strong> admin@example.com</p>
        <p><strong>Role:</strong> Super Admin</p>
        <p><strong>Cập nhật gần nhất:</strong> 2025-12-07</p>
        <Link to="/">Quay lại Dashboard</Link>
    </div>
);
// --- HẾT COMPONENT MỚI ---


// --- DỮ LIỆU SIDEBAR CHO LAYOUT ROMDOL ---
const sidebarItemsRomdol = [
    { path: '/', label: 'Dashboard', icon: '🏠' }, 
    { path: 'inventory', label: 'Quản lý Kho (Inventory)', icon: '🛒' }, 
    { path: 'orders', label: 'Quản lý đơn hàng', icon: '📦' },
    { path: 'menu', label: 'Thực đơn', icon: '🍔' },
    { path: 'revenue', label: 'Thống kê doanh thu', icon: '💰' },
    { path: 'feedback', label: 'Phản hồi của khách hàng', icon: '💬' },
    { path: 'detail', label: 'Chi tiết khách hàng', icon: '👤' },
];

// --- DỮ LIỆU SIDEBAR CHO LAYOUT KFC ---
const sidebarItemsKFC = [
    { path: '/', label: 'Customer Review Home', icon: '💬' },
    { path: 'settings', label: 'Cài đặt KFC', icon: '⚙️' },
    { path: 'analytics', label: 'Phân tích phản hồi', icon: '📊' },
];

// --- DỮ LIỆU SUB-SIDEBAR CHO TRANG INVENTORY ---
const inventorySubMenuItems = [
    { path: '', label: 'Tổng quan Kho', component: InventoryDashboard }, 
    { path: 'reports', label: 'Báo cáo tồn kho', component: StockReport },
];



// COMPONENT 3: SUB-LAYOUT CHO INVENTORY (Cấp trung gian)
function InventorySubLayout() {
    return (
        <div className={styles.inventoryLayout}>
            <h2>Quản lý Kho Hàng</h2>
            
            <nav className={styles.inventoryNav}>
                <ul>
                    {inventorySubMenuItems.map((item, index) => (
                        <li key={index}>
                            <Link to={item.path} className={styles.subLink}> 
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    {/* Link đến trang Add New độc lập (vẫn có Sidebar chính) */}
                    <li><Link to="add-new" className={styles.subLink}>+ Thêm mới</Link></li>
                </ul>
            </nav>
            
            <div className={styles.inventoryContent}>
                <Outlet />
            </div>
        </div>
    );
}

// ******************************************************
// COMPONENT 2: DASHBOARD LAYOUT (Cấp cao nhất - Luôn có Sidebar)
// ******************************************************
// Thêm user và onLogout vào props
function DashboardLayout({ sidebarItems, LogoText, TitleText, user, onLogout }) { 
    return (
        <div className={styles.appContainer}>
            {/* Truyền thêm user và onLogout vào Sidebar */}
            <Sidebar
                logo={LogoText}
                title={TitleText}
                items={sidebarItems} 
                user={user} 
                onLogout={onLogout} 
            />
            
            <main className={styles.mainContent}>
                <Outlet /> 
            </main>
        </div>
    );
}


// ******************************************************
// COMPONENT 1: HÀM APP() QUẢN LÝ STATE VÀ ROUTES
// ******************************************************
function LayoutManager() {
    const [layout, setLayout] = useState('romdol');
    const [isLoggedIn, setIsLoggedIn] = useState(true); // Thêm State đăng nhập
    const navigate = useNavigate();

    const currentSidebarItems = layout === 'romdol' ? sidebarItemsRomdol : sidebarItemsKFC;
    const currentLogo = layout === 'romdol' ? 'Romdol.' : 'KFC Logo';
    const currentTitle = layout === 'romdol' ? 'Modern Admin Dashboard' : 'KFC Review Panel';

    // Thông tin người dùng giả định
    const currentUser = {
        email: "admin@example.com",
        // 🎯 ẢNH AVATAR DÙNG CHO PHẦN FOOTER (Khu vực tài khoản)
        avatarUrl: "https://i.pinimg.com/736x/51/28/ae/5128ae9b2af0eb5e8786dbced97d568d.jpg", 
        // 🎯 ẢNH AVATAR DÙNG CHO PHẦN HEADER (Logo)
        headerAvatarUrl: "https://i.pinimg.com/736x/f1/92/4f/f1924f85cf987302f5ae3c9f93922f2f.jpg"
    };

    const handleToggleLayout = () => {
        const newLayout = layout === 'romdol' ? 'kfc' : 'romdol';
        setLayout(newLayout);
        navigate('/', { replace: true });
    };

    // --- HÀM XỬ LÝ ĐĂNG NHẬP/ĐĂNG XUẤT ---
    const handleLogin = () => {
        setIsLoggedIn(true);
        navigate('/', { replace: true });
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        // Có thể xóa token/session ở đây
        navigate('/login', { replace: true });
    };
    // ----------------------------------------

    // Component dùng để bảo vệ các route yêu cầu đăng nhập
    const ProtectedRoute = ({ children }) => {
        if (!isLoggedIn) {
            return <Navigate to="/login" replace />;
        }
        return children;
    };


    return (
        <>
            <Routes>
                {/* 🎯 ROUTE ĐĂNG NHẬP (Không cần Sidebar) 🎯 */}
                <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
                
                {/* ROUTE BỌC: Tất cả các trang bên dưới đều có Sidebar Chính (Yêu cầu đăng nhập) */}
                <Route 
                    path="/" 
                    element={
                        <ProtectedRoute>
                            <DashboardLayout 
                                sidebarItems={currentSidebarItems} 
                                LogoText={currentLogo} 
                                TitleText={currentTitle}
                                user={currentUser} // Truyền thông tin user
                                onLogout={handleLogout} // Truyền hàm log out
                            />
                        </ProtectedRoute>
                    }
                >
                    {/* Tuyến đường con được render bên trong <Outlet> của DashboardLayout */}
                    
                    {/* 🎯 ROUTE PROFILE (Nằm trong Layout chính) 🎯 */}
                    <Route path="profile" element={<ProfilePage />} /> 

                    {layout === 'romdol' ? (
                        <>
                            {/* index = / (Trang chủ Romdol) */}
                            <Route index element={<Dashboard />} /> 
                            <Route path="orders" element={<div>Trang Quản lý đơn hàng</div>} />
                            
                            {/* 🎯 TRANG ADD NEW VỚI SIDEBAR CHÍNH 🎯 */}
                            <Route path="inventory/add-new" element={<AddNewInventory />} />
                            
                            {/* CẤU TRÚC LAYOUT INVENTORY SUB-MENU */}
                            <Route path="inventory" element={<InventorySubLayout />}>
                                {inventorySubMenuItems.map((item, index) => (
                                    <Route 
                                        key={index}
                                        path={item.path} 
                                        element={<item.component />}
                                    />
                                ))}
                            </Route>

                            {/* ĐÃ CHỈNH SỬA: Sử dụng CustomerFeedbackPage */}
                            <Route path="feedback" element={<CustomerFeedbackPage />} />
                            <Route path="*" element={<h1>404 - Trang Romdol không tồn tại</h1>} />
                        </>
                    ) : (
                        // Tuyến đường con của Layout KFC
                        <>
                            <Route index element={<CustomerReview />} />
                            <Route path="settings" element={<div>Cài đặt KFC</div>} />
                            <Route path="analytics" element={<div>Phân tích Phản hồi</div>} />
                            <Route path="*" element={<h1>404 - Trang KFC không tồn tại</h1>} />
                        </>
                    )}
                </Route>
            </Routes>
            
            {/* Nút Toggle Layout (Chỉ hiển thị khi đã đăng nhập) */}
            {isLoggedIn && (
                <button
                    className={styles.toggleButton}
                    onClick={handleToggleLayout}
                    style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}
                >
                    Toggle Layout ({layout === 'romdol' ? 'Romdol' : 'KFC'})
                </button>
            )}
        </>
    );
}

// Hàm App Wrapper
function App() {
    return (
        <BrowserRouter>
            <LayoutManager />
        </BrowserRouter>
    );
}

export default App;