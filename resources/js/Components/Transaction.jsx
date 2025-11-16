import React, { useState } from "react";

export default function Transaction({ products = [] }) {
    const [cart, setCart] = useState([]);
    const [quantities, setQuantities] = useState({});

    const addToCart = (product) => {
        const quantity = quantities[product.id] || 1;
        const existingItem = cart.find(item => item.id === product.id);

        if (!product || !product.id) {
            alert("Invalid product!");
            return;
        }

        if (existingItem) {
            setCart(cart.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
            ));
        } else {
            setCart([...cart, { ...product, quantity }]);
        }
    };

    const removeFromCart = (index) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
    };

    const clearCart = () => {
        setCart([]);
    };

    const submitProducts = (e) => {
        e.preventDefault();
        if (cart.length === 0) {
            alert("Cart is empty!");
            return;
        }

        // Simulate checkout submission
        alert("Checkout successful!");
        clearCart();
    };

    const handleQuantityChange = (productId, value) => {
        const qty = Math.max(1, Number(value));
        setQuantities({ ...quantities, [productId]: qty });
        setCart(cart.map(item =>
            item.id === productId ? { ...item, quantity: qty } : item
        ));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-xl font-bold">Products</h1>
            <div className="space-y-4">
                {products.map(product => (
                    <div key={product.id} className="p-4 border rounded-lg shadow-sm space-y-2">
                        <div><strong>Name:</strong> {product.name}</div>
                        <div><strong>Price:</strong> ₱{product.price}</div>
                        {product.file_path && (
                            <img
                                src={`/${product.file_path}`}
                                alt={product.name}
                                style={{ width: "100px", height: "100px", objectFit: "cover" }}
                                onError={(e) => (e.target.style.display = "none")}
                            />
                        )}
                        <div>
                            <strong>Quantity:</strong>{" "}
                            <input
                                type="number"
                                min="1"
                                value={quantities[product.id] || 1}
                                onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                                className="border rounded px-2 py-1 w-20"
                            />
                        </div>
                        <button
                            onClick={() => addToCart(product)}
                            className="bg-[#4b2e17] text-white px-4 py-2 rounded hover:bg-[#3a2312] transition"
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>

            <h1 className="text-xl font-bold mt-6">Cart</h1>
            <div className="space-y-4">
                {cart.map((item, index) => (
                    <div key={index} className="p-4 border rounded-lg shadow-sm space-y-2">
                        <div><strong>Name:</strong> {item.name}</div>
                        <div><strong>Price:</strong> ₱{item.price}</div>
                        {item.file_path && (
                            <img
                                src={`/${item.file_path}`}
                                alt={item.name}
                                style={{ width: "100px", height: "100px", objectFit: "cover" }}
                                onError={(e) => (e.target.style.display = "none")}
                            />
                        )}
                        <div>
                            <strong>Quantity:</strong>{" "}
                            <input
                                type="number"
                                min="1"
                                value={quantities[item.id] || item.quantity}
                                onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                                className="border rounded px-2 py-1 w-20"
                            />
                        </div>
                        <button
                            onClick={() => removeFromCart(index)}
                            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                        >
                            Remove from Cart
                        </button>
                    </div>
                ))}
            </div>

            {cart.length > 0 && (
                <button
                    onClick={submitProducts}
                    className="bg-[#4b2e17] text-white px-6 py-2 rounded-xl hover:bg-[#3a2312] transition mt-4"
                >
                    Checkout
                </button>
            )}
        </div>
    );
}
