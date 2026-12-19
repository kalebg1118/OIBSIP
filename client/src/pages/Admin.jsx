
import { useEffect, useState } from "react";
import API from "../api/pizzaApi";

function Admin({ onLogout }) {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const handleAuthError = (err) => {
        if (
            err.response?.status === 401 ||
            err.response?.status === 403
        ) {
            sessionStorage.removeItem("adminToken");
            onLogout?.();
            return true;
        }

        return false;
    };

    const fetchOrders = async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const response = await API.get("/orders");
            setOrders(response.data.data || []);
            setError("");
        } catch (err) {
            if (!handleAuthError(err)) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load customer orders. Please try again."
                );
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            setMessage("");

            await API.put(`/orders/${orderId}`, {
                status: newStatus
            });

            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order._id === orderId
                        ? { ...order, status: newStatus }
                        : order
                )
            );

            setMessage("Order status updated successfully.");
        } catch (err) {
            if (!handleAuthError(err)) {
                setMessage(
                    err.response?.data?.message ||
                    "Failed to update order status."
                );
            }
        }
    };

    const deleteOrder = async (orderId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this order?"
        );

        if (!confirmed) return;

        try {
            setMessage("");

            const response = await API.delete(`/orders/${orderId}`);

            setOrders((previousOrders) =>
                previousOrders.filter((order) => order._id !== orderId)
            );

            setMessage(
                response.data.message || "Order deleted successfully."
            );
        } catch (err) {
            if (!handleAuthError(err)) {
                setMessage(
                    err.response?.data?.message ||
                    "Failed to delete order."
                );
            }
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
        (order) => order.status === "Pending"
    ).length;

    const preparingOrders = orders.filter(
        (order) => order.status === "Preparing"
    ).length;

    const deliveredOrders = orders.filter(
        (order) => order.status === "Delivered"
    ).length;

    const totalRevenue = orders
        .filter((order) => order.status === "Delivered")
        .reduce(
            (total, order) => total + Number(order.totalAmount || 0),
            0
        );

    const filteredOrders = orders.filter((order) => {
        const search = searchTerm.toLowerCase().trim();

        const matchesSearch =
            order.customerName?.toLowerCase().includes(search) ||
            order.phone?.toLowerCase().includes(search) ||
            order.address?.toLowerCase().includes(search) ||
            order._id?.toLowerCase().includes(search);

        const matchesStatus =
            statusFilter === "All" ||
            order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleString();
    };

    const formatMoney = (amount) => {
        return `${Number(amount || 0).toLocaleString()} ETB`;
    };

    const getStatusClass = (status) => {
        return `status-${String(status || "pending").toLowerCase()}`;
    };

    if (loading) {
        return (
            <div className="admin-loading">
                <div className="admin-loading-spinner"></div>
                <h2>Preparing your dashboard</h2>
                <p>Loading customer orders...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="admin-container">
                <div className="admin-error-panel">
                    <span className="admin-section-label">
                        PIZZA HOUSE ADMINISTRATION
                    </span>
                    <h2>Dashboard unavailable</h2>
                    <p>{error}</p>

                    <div className="admin-error-actions">
                        <button
                            className="admin-primary-btn"
                            onClick={() => fetchOrders()}
                        >
                            Try Again
                        </button>

                        <button
                            className="admin-secondary-btn"
                            onClick={onLogout}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <main className="admin-container">

            {/* Dashboard Header */}
            <section className="admin-header">
                <div className="admin-header-content">
                    <span className="admin-section-label">
                        PIZZA HOUSE / MANAGEMENT
                    </span>

                    <h1>
                        Admin <span>Dashboard</span>
                    </h1>

                    <p>
                        Manage customer orders, monitor deliveries,
                        and keep your pizza business running smoothly.
                    </p>
                </div>

                <div className="admin-header-actions">
                    <button
                        className="admin-refresh-btn"
                        onClick={() => fetchOrders(true)}
                        disabled={refreshing}
                    >
                        {refreshing ? "Refreshing..." : "↻ Refresh"}
                    </button>

                    <button
                        className="admin-logout-btn"
                        onClick={onLogout}
                    >
                        Logout
                    </button>
                </div>
            </section>

            {/* Statistics */}
            <section className="admin-stats-section">
                <div className="admin-section-heading">
                    <div>
                        <span className="admin-section-label">
                            BUSINESS OVERVIEW
                        </span>
                        <h2>Dashboard Overview</h2>
                    </div>
                </div>

                <div className="admin-stats">
                    <div className="stat-card stat-total">
                        <div className="stat-card-top">
                            <span className="stat-icon">▤</span>
                            <span className="stat-caption">ALL TIME</span>
                        </div>
                        <h3>Total Orders</h3>
                        <p>{totalOrders}</p>
                        <span className="stat-description">
                            All customer orders
                        </span>
                    </div>

                    <div className="stat-card stat-pending">
                        <div className="stat-card-top">
                            <span className="stat-icon">◷</span>
                            <span className="stat-caption">WAITING</span>
                        </div>
                        <h3>Pending Orders</h3>
                        <p>{pendingOrders}</p>
                        <span className="stat-description">
                            Awaiting preparation
                        </span>
                    </div>

                    <div className="stat-card stat-preparing">
                        <div className="stat-card-top">
                            <span className="stat-icon">♨</span>
                            <span className="stat-caption">IN PROGRESS</span>
                        </div>
                        <h3>Preparing</h3>
                        <p>{preparingOrders}</p>
                        <span className="stat-description">
                            Currently being prepared
                        </span>
                    </div>

                    <div className="stat-card stat-delivered">
                        <div className="stat-card-top">
                            <span className="stat-icon">✓</span>
                            <span className="stat-caption">COMPLETED</span>
                        </div>
                        <h3>Delivered Orders</h3>
                        <p>{deliveredOrders}</p>
                        <span className="stat-description">
                            Successfully delivered
                        </span>
                    </div>

                    <div className="stat-card stat-revenue">
                        <div className="stat-card-top">
                            <span className="stat-icon">₿</span>
                            <span className="stat-caption">DELIVERED</span>
                        </div>
                        <h3>Delivered Revenue</h3>
                        <p className="revenue-value">
                            {formatMoney(totalRevenue)}
                        </p>
                        <span className="stat-description">
                            Revenue from delivered orders
                        </span>
                    </div>
                </div>
            </section>

            {/* Orders Section */}
            <section className="admin-orders-section">

                <div className="admin-orders-heading">
                    <div>
                        <span className="admin-section-label">
                            ORDER MANAGEMENT
                        </span>
                        <h2>Customer Orders</h2>
                        <p>
                            Review orders and manage their delivery status.
                        </p>
                    </div>

                    <span className="admin-order-count">
                        {filteredOrders.length} ORDERS
                    </span>
                </div>

                {/* Feedback */}
                {message && (
                    <div className="admin-message" role="status">
                        <span>✦</span>
                        {message}
                        <button
                            onClick={() => setMessage("")}
                            aria-label="Dismiss message"
                        >
                            ×
                        </button>
                    </div>
                )}

                {/* Search and Filters */}
                <div className="admin-filter-panel">
                    <div className="admin-search-box">
                        <span>⌕</span>
                        <input
                            type="text"
                            placeholder="Search customer, phone, address or order ID..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                        />
                    </div>

                    <select
                        className="admin-status-filter"
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(event.target.value)
                        }
                    >
                        <option value="All">All Orders</option>
                        <option value="Pending">Pending</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>

                    <button
                        className="admin-clear-btn"
                        onClick={() => {
                            setSearchTerm("");
                            setStatusFilter("All");
                        }}
                    >
                        Clear Filters
                    </button>
                </div>

                <div className="admin-results-line">
                    Showing <strong>{filteredOrders.length}</strong> of{" "}
                    <strong>{totalOrders}</strong> customer orders
                </div>

                {/* Order Cards */}
                {filteredOrders.length === 0 ? (
                    <div className="admin-empty-state">
                        <span className="admin-empty-icon">✦</span>
                        <h3>No Orders Found</h3>
                        <p>
                            {orders.length === 0
                                ? "Customer orders will appear here when someone places an order."
                                : "Try changing your search or clearing the filters."}
                        </p>

                        {orders.length > 0 && (
                            <button
                                className="admin-secondary-btn"
                                onClick={() => {
                                    setSearchTerm("");
                                    setStatusFilter("All");
                                }}
                            >
                                Show All Orders
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="admin-order-list">
                        {filteredOrders.map((order) => (
                            <article
                                className="admin-order"
                                key={order._id}
                            >
                                <div className="admin-order-top">
                                    <div>
                                        <span className="admin-order-label">
                                            CUSTOMER ORDER
                                        </span>
                                        <h3>{order.customerName}</h3>
                                        <span className="admin-order-id">
                                            #{order._id}
                                        </span>
                                    </div>

                                    <span
                                        className={`admin-status-badge ${getStatusClass(order.status)}`}
                                    >
                                        {order.status}
                                    </span>
                                </div>

                                <div className="admin-order-details">
                                    <div className="admin-detail-item">
                                        <span>PHONE NUMBER</span>
                                        <strong>{order.phone || "Not provided"}</strong>
                                    </div>

                                    <div className="admin-detail-item">
                                        <span>ORDER DATE</span>
                                        <strong>{formatDate(order.createdAt)}</strong>
                                    </div>

                                    <div className="admin-detail-item admin-address">
                                        <span>DELIVERY ADDRESS</span>
                                        <strong>{order.address || "Not provided"}</strong>
                                    </div>
                                </div>

                                <div className="admin-items-section">
                                    <h4>Order Items</h4>

                                    <div className="admin-items-list">
                                        {(order.items || []).map((item, index) => (
                                            <div
                                                className="admin-order-item"
                                                key={item._id || index}
                                            >
                                                <div className="admin-item-name">
                                                    <span className="admin-item-number">
                                                        {String(index + 1).padStart(2, "0")}
                                                    </span>

                                                    <div>
                                                        <strong>
                                                            {item.pizza?.name || "Pizza unavailable"}
                                                        </strong>
                                                        <span>
                                                            Quantity: {item.quantity}
                                                        </span>
                                                    </div>
                                                </div>

                                                <strong className="admin-item-price">
                                                    {formatMoney(
                                                        Number(item.price || 0) *
                                                        Number(item.quantity || 0)
                                                    )}
                                                </strong>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="admin-order-bottom">
                                    <div className="admin-order-total">
                                        <span>ORDER TOTAL</span>
                                        <strong>
                                            {formatMoney(order.totalAmount)}
                                        </strong>
                                    </div>

                                    <div className="admin-order-controls">
                                        <div className="admin-status-control">
                                            <label htmlFor={`status-${order._id}`}>
                                                UPDATE STATUS
                                            </label>

                                            <select
                                                id={`status-${order._id}`}
                                                value={order.status}
                                                onChange={(event) =>
                                                    updateStatus(
                                                        order._id,
                                                        event.target.value
                                                    )
                                                }
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Preparing">Preparing</option>
                                                <option value="Delivered">Delivered</option>
                                                <option value="Cancelled">Cancelled</option>
                                            </select>
                                        </div>

                                        <button
                                            className="delete-order-btn"
                                            onClick={() => deleteOrder(order._id)}
                                        >
                                            Delete Order
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <footer className="admin-dashboard-footer">
                <span>✦</span>
                PIZZA HOUSE ADMINISTRATION
                <span>✦</span>
            </footer>
        </main>
    );
}

export default Admin;
