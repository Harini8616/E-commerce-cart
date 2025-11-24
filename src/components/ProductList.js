import products from "../data/Product";

export default function ProductList({ cart, setCart, searchTerm }) {
    const filteredProducts = products.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const addToCart = (product) => {
        const exists = cart.find((item) => item.id === product.id);
        if (exists) {
            setCart(
                cart.map((item) =>
                    item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                )
            );
        } else {
            setCart([...cart, { ...product, qty: 1 }]);
        }
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6">
            {filteredProducts.map((product) => (
                <div
                    key={product.id}
                    className="border rounded-lg shadow hover:shadow-lg p-4 flex flex-col items-center bg-white"
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-32 h-32 mb-2"
                    />
                    <h3 className="font-semibold text-center">{product.name}</h3>
                    <p className="text-gray-700 mt-1">₹ {product.price}</p>
                    <p className="text-yellow-500">⭐ {product.rating}</p>
                    <button
                        onClick={() => addToCart(product)}
                        className="mt-3 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
                    >
                        Add to Cart
                    </button>
                </div>
            ))}
        </div>
    );
}
