import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../services/api";
import { CartContext } from "../context/CartContext";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorBanner from "../components/ErrorBanner";

function ProductDetail() {
    const { id } = useParams();
    const { addToCart } = useContext(CartContext);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchDetail = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await api.getProductById(id);
            setProduct(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDetail();
    }, [id]);

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorBanner message={error} onRetry={fetchDetail} />;
    if (!product) return <ErrorBanner message="Không tìm thấy sản phẩm." />;

    return (
        <div className="product-detail-page fade-in">
            <Link to="/shop" className="btn btn-secondary" style={{ marginBottom: '24px' }}>
                ⬅️ Quay lại Cửa hàng
            </Link>
            
            <div className="detail-container">
                <div className="detail-image-box">
                    <img src={product.image} alt={product.title} className="detail-image" />
                </div>
                <div className="detail-info">
                    <span className="detail-category">{product.category}</span>
                    <h1 className="detail-title">{product.title}</h1>
                    <div className="product-rating" style={{ marginBottom: '16px', fontSize: '1.1rem' }}>
                        ⭐️ {product.rating?.rate || 4.5} ({product.rating?.count || 120} đánh giá)
                    </div>
                    <div className="detail-price">${product.price.toFixed(2)}</div>
                    <p className="detail-description">{product.description}</p>
                    <button 
                        onClick={() => addToCart(product)} 
                        className="btn btn-primary btn-large"
                        style={{ alignSelf: 'flex-start' }}
                    >
                        🛒 Thêm vào giỏ hàng
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;
