export default function Cart({ cart, setCart }) {
    const removeItem = (id) => {
        setCart(cart.filter((item) => item.id !== id));
    };

    const increaseQty = (id) => {
        setCart(
            cart.map((item) =>
                item.id === id ? { ...item, qty: item.qty + 1 } : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCart(
            cart.map((item) =>
                item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
            )
        );
    };

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <div className="bg-white shadow-md rounded p-4 w-full sm:w-80 fixed right-0 top-20 h-[80vh] overflow-y-auto">
            <h2 className="font-bold text-xl mb-4">Your Cart ({cart.length})</h2>

            {cart.length === 0 ? (
                <p className="text-gray-500">No items in cart</p>
            ) : (
                <>
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex justify-between items-center border-b py-2"
                        >
                            <div className="flex flex-col">
                                <span>{item.name}</span>
                                <span className="text-gray-600">
                                    ₹ {item.price} × {item.qty} = ₹ {item.price * item.qty}
                                </span>
                                <div className="flex gap-2 mt-1">
                                    <button
                                        onClick={() => decreaseQty(item.id)}
                                        className="bg-gray-300 px-2 rounded hover:bg-gray-400"
                                    >
                                        -
                                    </button>
                                    <span>{item.qty}</span>
                                    <button
                                        onClick={() => increaseQty(item.id)}
                                        className="bg-gray-300 px-2 rounded hover:bg-gray-400"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                            <button
                                onClick={() => removeItem(item.id)}
                                className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                            >
                                X
                            </button>
                        </div>
                    ))}

                    <h3 className="font-bold mt-4 text-lg">Total: ₹ {totalPrice}</h3>
                    <button className="w-full mt-2 bg-green-600 text-white py-2 rounded hover:bg-green-700">
                        Checkout
                    </button>
                </>
            )}
        </div>
    );
}
