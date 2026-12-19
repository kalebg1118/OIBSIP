
import { useEffect, useState } from "react";
import { getPizzas, createOrder } from "../api/pizzaApi";

function Menu() {
    const [pizzas, setPizzas] = useState([]);
    const [cart, setCart] = useState([]);

    const [loading, setLoading] = useState(true);
    const [ordering, setOrdering] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [customer, setCustomer] = useState({
        customerName: "",
        phone: "",
        address: ""
    });

    // Load pizzas from backend
    useEffect(() => {
        const loadPizzas = async () => {
            try {
                const response = await getPizzas();
                setPizzas(response.data || []);
            } catch (err) {
                setError("Unable to load our menu. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        loadPizzas();
    }, []);

    // Calculate cart total
    const totalAmount = cart.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    );

    // Add pizza to cart
    const addToCart = (pizza) => {
        setCart((previousCart) => {
            const existing = previousCart.find(
                (item) => item._id === pizza._id
            );

            if (existing) {
                return previousCart.map((item) =>
                    item._id === pizza._id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...previousCart, { ...pizza, quantity: 1 }];
        });

        setMessage("");
    };

    // Change quantity
    const updateQuantity = (id, change) => {
        setCart((previousCart) =>
            previousCart
                .map((item) =>
                    item._id === id
                        ? { ...item, quantity: item.quantity + change }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Customer form changes
    const handleCustomerChange = (event) => {
        setCustomer({
            ...customer,
            [event.target.name]: event.target.value
        });
    };

    // Place order
    const handleOrder = async (event) => {
        event.preventDefault();

        if (cart.length === 0) {
            setError("Please add a pizza to your cart first.");
            return;
        }

        setOrdering(true);
        setError("");
        setMessage("");

        try {
            const orderData = {
                ...customer,
                items: cart.map((item) => ({
                    pizza: item._id,
                    quantity: item.quantity,
                    price: item.price
                })),
                totalAmount
            };

            const response = await createOrder(orderData);

            setMessage(
                response.message || "Your order was placed successfully!"
            );

            setCart([]);

            setCustomer({
                customerName: "",
                phone: "",
                address: ""
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to place your order. Please try again."
            );
        } finally {
            setOrdering(false);
        }
    };

    return (
        <main className="menu-page">

            {/* PAGE HEADER */}
            <section className="menu-heading">
                <p className="gold-text">THE PIZZA HOUSE COLLECTION</p>

                <h1>
                    DISCOVER OUR <span>MENU.</span>
                </h1>

                <p>
                    Exceptional flavors, carefully prepared.
                    Find your favorite pizza and enjoy every bite.
                </p>
            </section>

            {/* PIZZA MENU */}
            <section className="menu-section-premium">

                <div className="menu-section-title">
                    <div>
                        <p className="gold-text">MADE FOR PIZZA LOVERS</p>
                        <h2>OUR SIGNATURE PIZZAS</h2>
                    </div>

                    <span>{pizzas.length} PIZZAS</span>
                </div>

                {loading && (
                    <p className="menu-message">Preparing our menu...</p>
                )}

                {error && (
                    <p className="menu-error">{error}</p>
                )}

                {!loading && !error && pizzas.length === 0 && (
                    <p className="menu-message">
                        No pizzas are currently available.
                    </p>
                )}

                <div className="pizza-list">
                    {pizzas.map((pizza) => (
                        <article className="pizza-card" key={pizza._id}>

                            <div className="menu-pizza-image">
                                <img
                                    src={pizza.image}
                                    alt={pizza.name}
                                />

                                <span className="pizza-image-label">
                                    {pizza.category || "SIGNATURE"}
                                </span>
                            </div>

                            <div className="pizza-info">

                                <p className="gold-text">
                                    {pizza.category || "PIZZA HOUSE"}
                                </p>

                                <h2>{pizza.name}</h2>

                                <p>
                                    {pizza.description ||
                                        "Prepared with delicious ingredients and care."}
                                </p>

                                <div className="pizza-card-bottom">
                                    <h3>
                                        ETB {Number(pizza.price).toLocaleString()}
                                    </h3>

                                    <span
                                        className={
                                            pizza.available
                                                ? "available"
                                                : "unavailable"
                                        }
                                    >
                                        {pizza.available
                                            ? "Available"
                                            : "Unavailable"}
                                    </span>
                                </div>

                                <button
                                    className="add-cart-button"
                                    disabled={!pizza.available}
                                    onClick={() => addToCart(pizza)}
                                >
                                    ADD TO CART <span>+</span>
                                </button>

                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* SHOPPING CART */}
            <section className="shopping-section">

                <div className="shopping-heading">
                    <p className="gold-text">YOUR SELECTION</p>
                    <h2>YOUR SHOPPING CART</h2>
                    <p>Review your selection before placing your order.</p>
                </div>

                <div className="shopping-layout">

                    <div className="cart-items">

                        {cart.length === 0 ? (
                            <div className="empty-cart">
                                <span>🛒</span>
                                <h3>Your cart is empty</h3>
                                <p>
                                    Explore our menu and add your favorite pizza.
                                </p>
                            </div>
                        ) : (
                            cart.map((item) => (
                                <div className="cart-item" key={item._id}>

                                    <div className="cart-item-info">
                                        <h3>{item.name}</h3>
                                        <p>
                                            ETB {Number(item.price).toLocaleString()}
                                        </p>
                                    </div>

                                    <div className="quantity-controls">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(item._id, -1)
                                            }
                                        >
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(item._id, 1)
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <strong>
                                        ETB {(item.price * item.quantity).toLocaleString()}
                                    </strong>

                                </div>
                            ))
                        )}

                    </div>

                    {/* ORDER FORM */}
                    <div className="checkout-card">

                        <h3>ORDER SUMMARY</h3>

                        <div className="checkout-total">
                            <span>Total Amount</span>
                            <strong>
                                ETB {totalAmount.toLocaleString()}
                            </strong>
                        </div>

                        <form onSubmit={handleOrder}>

                            <h3>DELIVERY INFORMATION</h3>

                            <label>Full Name</label>
                            <input
                                type="text"
                                name="customerName"
                                value={customer.customerName}
                                onChange={handleCustomerChange}
                                placeholder="Enter your full name"
                                required
                            />

                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={customer.phone}
                                onChange={handleCustomerChange}
                                placeholder="Enter your phone number"
                                required
                            />

                            <label>Delivery Address</label>
                            <textarea
                                name="address"
                                value={customer.address}
                                onChange={handleCustomerChange}
                                placeholder="Enter your delivery address"
                                rows="4"
                                required
                            />

                            <button
                                type="submit"
                                className="gold-button checkout-button"
                                disabled={ordering || cart.length === 0}
                            >
                                {ordering
                                    ? "PLACING ORDER..."
                                    : "PLACE MY ORDER"}
                            </button>

                        </form>

                        {message && (
                            <p className="success-message">{message}</p>
                        )}

                        {error && (
                            <p className="menu-error">{error}</p>
                        )}

                    </div>

                </div>
            </section>

        </main>
    );
}

export default Menu;
