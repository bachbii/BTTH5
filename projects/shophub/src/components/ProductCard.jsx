import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
    const { addToCart } = useContext(CartContext);

    return (
        <div className="product-card">
            <div className="product-image-container">
                <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.title} className="product-image" />
                </Link>
                <span className="product-category">{product.category}</span>
            </div>
            <div className="product-info">
                <Link to={`/product/${product.id}`} className="product-title-link" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <h3 className="product-title" title={product.title}>{product.title}</h3>
                </Link>
                <div className="product-rating">
                    ⭐️ {product.rating?.rate || 4.5} ({product.rating?.count || 120})
                </div>
                <div className="product-footer">
                    <span className="product-price">
                        ${product.price.toFixed(2)}
                    </span>
                    <button 
                        onClick={() => addToCart(product)} 
                        className="btn btn-primary btn-sm"
                    >
                        🛒 Thêm
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
