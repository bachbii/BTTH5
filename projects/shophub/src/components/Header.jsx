import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Header() {
    const { cartCount, toggleSidebar } = useContext(CartContext);
    const location = useLocation();

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    💎 ShopHub
                </Link>
                <ul className="nav-links">
                    <li>
                        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
                            Trang chủ
                        </Link>
                    </li>
                    <li>
                        <Link to="/shop" className={location.pathname === "/shop" ? "active" : ""}>
                            Cửa hàng
                        </Link>
                    </li>
                    <li>
                        <button 
                            onClick={toggleSidebar} 
                            className="btn btn-secondary nav-cart-btn"
                            style={{ position: 'relative', border: 'none', background: 'none', cursor: 'pointer' }}
                        >
                            🛒 Giỏ hàng
                            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Header;
