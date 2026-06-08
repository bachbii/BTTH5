import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-page fade-in">
            <div className="hero-section">
                <h1>Chào mừng tới ShopHub</h1>
                <p>Khám phá bộ sưu tập sản phẩm chất lượng cao với giá cả tốt nhất thị trường.</p>
                <div className="hero-buttons">
                    <Link to="/shop" className="btn btn-primary btn-large">
                        🛍️ Cửa hàng ngay
                    </Link>
                    <Link to="/cart" className="btn btn-secondary btn-large">
                        🛒 Xem giỏ hàng
                    </Link>
                </div>
            </div>
            
            <div className="features-grid">
                <div className="feature-card">
                    <div className="feature-icon">⚡</div>
                    <h3>Giao hàng siêu tốc</h3>
                    <p>Cam kết giao hàng trong 24h đối với khu vực nội thành.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">🛡️</div>
                    <h3>Đảm bảo uy tín</h3>
                    <p>Hoàn tiền 100% nếu phát hiện sản phẩm lỗi hoặc hàng giả.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">💬</div>
                    <h3>Hỗ trợ 24/7</h3>
                    <p>Đội ngũ hỗ trợ nhiệt tình sẵn sàng phục vụ bạn mọi lúc.</p>
                </div>
            </div>
        </div>
    );
}

export default Home;
