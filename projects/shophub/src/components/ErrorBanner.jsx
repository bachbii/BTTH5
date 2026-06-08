function ErrorBanner({ message, onRetry }) {
    return (
        <div className="error-banner">
            <div className="error-icon">⚠️</div>
            <h3>Có lỗi xảy ra</h3>
            <p>{message || "Không thể kết nối đến máy chủ."}</p>
            {onRetry && (
                <button onClick={onRetry} className="btn btn-primary btn-retry">
                    Thử lại
                </button>
            )}
        </div>
    );
}

export default ErrorBanner;
