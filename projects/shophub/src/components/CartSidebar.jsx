import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function CartSidebar() {
    const { cart, removeFromCart, updateQuantity, cartTotal, isSidebarOpen, setIsSidebarOpen } = useContext(CartContext);

    return (
        <>
            <div 
                className={`cart-sidebar-overlay ${isSidebarOpen ? "open" : ""}`}
                onClick={() => setIsSidebarOpen(false)}
            ></div>
            <div className={`cart-sidebar ${isSidebarOpen ? "open" : ""}`}>
                <div className="cart-sidebar-header">
                    <h3>🛒 Giỏ hàng nhanh</h3>
                    <button onClick={() => setIsSidebarOpen(false)} className="btn-close-sidebar">
                        &times;
                    </button>
                </div>
                
                <div className="cart-sidebar-items">
                    {cart.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#666', marginTop: '40px' }}>Giỏ hàng của bạn đang trống.</p>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="sidebar-item">
                                <img src={item.image} alt={item.title} className="sidebar-item-image" />
                                <div className="sidebar-item-details">
                                    <h4 className="sidebar-item-title">{item.title}</h4>
                                    <p style={{ fontWeight: '700', color: 'var(--primary)' }}>${item.price.toFixed(2)}</p>
                                    <div className="quantity-controls" style={{ marginTop: '8px', width: 'fit-content' }}>
                                        <button onClick={() => updateQuantity(item.id, -1)} className="btn-qty">-</button>
                                        <span className="qty-number">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, 1)} className="btn-qty">+</button>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => removeFromCart(item.id)} 
                                    className="btn-remove"
                                    style={{ alignSelf: 'center' }}
                                >
                                    🗑
                                </button>
                            </div>
                        ))
                    )}
                </div>
                
                <div className="cart-sidebar-footer">
                    <div className="summary-row" style={{ fontWeight: '700' }}>
                        <span>Tổng tiền:</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <Link 
                        to="/cart" 
                        onClick={() => setIsSidebarOpen(false)} 
                        className="btn btn-primary btn-block"
                        style={{ textDecoration: 'none', marginBottom: '8px' }}
                    >
                        Xem chi tiết giỏ hàng
                    </Link>
                    <Link 
                        to="/checkout" 
                        onClick={() => setIsSidebarOpen(false)} 
                        className="btn btn-secondary btn-block"
                        style={{ textDecoration: 'none' }}
                    >
                        Tiến hành thanh toán
                    </Link>
                </div>
            </div>
        </>
    );
}

export default CartSidebar;
