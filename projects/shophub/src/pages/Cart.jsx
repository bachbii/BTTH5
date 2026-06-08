import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);

    if (cart.length === 0) {
        return (
            <div className="cart-page empty-cart fade-in">
                <h2>🛒 Giỏ hàng của bạn</h2>
                <div className="empty-cart-message" style={{ textAlign: 'center', padding: '48px' }}>
                    <p style={{ marginBottom: '24px', color: '#666' }}>Giỏ hàng hiện tại đang trống.</p>
                    <Link to="/shop" className="btn btn-primary">
                        🛍️ Quay lại Cửa hàng
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page fade-in">
            <h2>🛒 Giỏ hàng của bạn</h2>
            
            <div className="cart-container">
                <div className="cart-items-list">
                    {cart.map(item => (
                        <div key={item.id} className="cart-item">
                            <img src={item.image} alt={item.title} className="cart-item-image" />
                            <div className="cart-item-details">
                                <h4 className="cart-item-title">{item.title}</h4>
                                <p className="cart-item-price">${item.price.toFixed(2)}</p>
                            </div>
                            <div className="cart-item-actions">
                                <div className="quantity-controls">
                                    <button onClick={() => updateQuantity(item.id, -1)} className="btn-qty">-</button>
                                    <span className="qty-number">{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)} className="btn-qty">+</button>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} className="btn-remove">🗑</button>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="cart-summary">
                    <h3>Tổng kết đơn hàng</h3>
                    <div className="summary-row">
                        <span>Số lượng sản phẩm:</span>
                        <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                    </div>
                    <div className="summary-row total-row">
                        <span>Tổng tiền:</span>
                        <span className="total-amount">${cartTotal.toFixed(2)}</span>
                    </div>
                    <Link to="/checkout" className="btn btn-primary btn-block" style={{ textDecoration: 'none', textAlign: 'center' }}>
                        💳 Đi tới thanh toán
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Cart;
