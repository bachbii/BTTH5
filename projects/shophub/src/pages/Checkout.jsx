import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Checkout() {
    const { cart, cartTotal, clearCart } = useContext(CartContext);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [payment, setPayment] = useState("cod");
    const [success, setSuccess] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const tempErrors = {};
        if (!name.trim()) tempErrors.name = "Họ và tên không được để trống";
        if (!phone.trim()) {
            tempErrors.phone = "Số điện thoại không được để trống";
        } else if (!/^[0-9]{10,11}$/.test(phone.trim())) {
            tempErrors.phone = "Số điện thoại không hợp lệ (10-11 số)";
        }
        if (!address.trim()) tempErrors.address = "Địa chỉ nhận hàng không được để trống";
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            setSuccess(true);
        }
    };

    const handleBackHome = () => {
        clearCart();
        window.location.hash = "#/";
    };

    if (success) {
        return (
            <div className="checkout-page checkout-success fade-in">
                <div className="success-card">
                    <div className="success-icon">🎉</div>
                    <h2>Đặt hàng thành công!</h2>
                    <p className="success-msg">Cảm ơn bạn đã mua sắm tại ShopHub. Đơn hàng của bạn đang được xử lý.</p>
                    
                    <div className="order-summary-box">
                        <h4>Thông tin nhận hàng:</h4>
                        <p><strong>Người nhận:</strong> {name}</p>
                        <p><strong>Điện thoại:</strong> {phone}</p>
                        <p><strong>Địa chỉ:</strong> {address}</p>
                        <p><strong>Phương thức:</strong> {payment === "cod" ? "Thanh toán khi nhận hàng (COD)" : "Chuyển khoản ngân hàng"}</p>
                        <p className="order-total-price"><strong>Tổng thanh toán:</strong> ${cartTotal.toFixed(2)}</p>
                    </div>

                    <button onClick={handleBackHome} className="btn btn-primary">
                        Quay lại Trang chủ
                    </button>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="checkout-page empty-cart fade-in" style={{ textAlign: 'center', padding: '48px' }}>
                <h2>💳 Thanh toán đơn hàng</h2>
                <p style={{ margin: '24px 0', color: '#666' }}>Giỏ hàng trống. Không thể thực hiện thanh toán.</p>
                <Link to="/shop" className="btn btn-primary">
                    🛍️ Xem sản phẩm
                </Link>
            </div>
        );
    }

    return (
        <div className="checkout-page fade-in">
            <h2>💳 Thanh toán đơn hàng</h2>
            
            <div className="checkout-container">
                <form onSubmit={handleSubmit} className="checkout-form">
                    <h3>Thông tin giao hàng</h3>
                    
                    <div className="form-group">
                        <label>Họ và tên *</label>
                        <input 
                            type="text" 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            placeholder="Nguyễn Văn A"
                            className={errors.name ? "input-error" : ""}
                        />
                        {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                        <label>Số điện thoại *</label>
                        <input 
                            type="text" 
                            value={phone} 
                            onChange={(e) => setPhone(e.target.value)} 
                            placeholder="0912345678"
                            className={errors.phone ? "input-error" : ""}
                        />
                        {errors.phone && <span className="error-text">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                        <label>Địa chỉ nhận hàng *</label>
                        <textarea 
                            value={address} 
                            onChange={(e) => setAddress(e.target.value)} 
                            placeholder="Số nhà, Tên đường, Quận/Huyện, Tỉnh/Thành phố"
                            className={errors.address ? "input-error" : ""}
                            rows="3"
                        />
                        {errors.address && <span className="error-text">{errors.address}</span>}
                    </div>

                    <div className="form-group">
                        <label>Phương thức thanh toán *</label>
                        <div className="payment-options">
                            <label className="payment-label">
                                <input 
                                    type="radio" 
                                    name="payment" 
                                    value="cod" 
                                    checked={payment === "cod"}
                                    onChange={(e) => setPayment(e.target.value)}
                                />
                                Thanh toán khi nhận hàng (COD)
                            </label>
                            <label className="payment-label">
                                <input 
                                    type="radio" 
                                    name="payment" 
                                    value="bank" 
                                    checked={payment === "bank"}
                                    onChange={(e) => setPayment(e.target.value)}
                                />
                                Chuyển khoản ngân hàng
                            </label>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary btn-block btn-submit-order">
                        🚀 Xác nhận thanh toán đơn hàng (${cartTotal.toFixed(2)})
                    </button>
                </form>

                <div className="checkout-summary">
                    <h3>Giỏ hàng của bạn</h3>
                    <div className="checkout-items-list" style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '16px' }}>
                        {cart.map(item => (
                            <div key={item.id} className="checkout-item-row">
                                <span className="checkout-item-title">{item.title} (x{item.quantity})</span>
                                <span className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="summary-row total-row">
                        <span>Tổng cộng:</span>
                        <span className="total-amount">${cartTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;
