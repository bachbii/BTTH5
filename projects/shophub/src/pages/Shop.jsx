import { useState, useEffect } from "react";
import { api } from "../services/api";
import ProductCard from "../components/ProductCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorBanner from "../components/ErrorBanner";

function Shop() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");

    const fetchProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await api.getProducts();
            setProducts(data);
            setFilteredProducts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        let result = products;
        if (category !== "all") {
            result = result.filter(p => p.category === category);
        }
        if (search.trim() !== "") {
            result = result.filter(p => 
                p.title.toLowerCase().includes(search.toLowerCase())
            );
        }
        setFilteredProducts(result);
    }, [search, category, products]);

    const categories = [
        { key: "all", label: "Tất cả" },
        { key: "electronics", label: "Điện tử" },
        { key: "jewelery", label: "Trang sức" },
        { key: "men's clothing", label: "Thời trang nam" },
        { key: "women's clothing", label: "Thời trang nữ" }
    ];

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorBanner message={error} onRetry={fetchProducts} />;

    return (
        <div className="products-page fade-in">
            <h2 className="page-title">🛍️ Danh sách sản phẩm ShopHub</h2>
            
            <div className="filter-bar">
                <input 
                    type="text" 
                    placeholder="Tìm kiếm sản phẩm theo tên..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="search-input"
                />
                
                <div className="category-filters">
                    {categories.map(cat => (
                        <button
                            key={cat.key}
                            onClick={() => setCategory(cat.key)}
                            className={`btn-filter ${category === cat.key ? "active" : ""}`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="product-grid">
                {filteredProducts.map(p => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
}

export default Shop;
