export default function Header({ cartCount, searchTerm, setSearchTerm }) {
    return (
        <header className="bg-blue-600 text-white p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-2xl font-bold">ShopKart</h1>

            <input
                type="text"
                placeholder="Search products..."
                className="p-2 rounded w-full sm:w-1/3 text-black"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="flex items-center gap-4">
                <span>🛒 Cart: {cartCount}</span>
                <button className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-200">
                    Login
                </button>
            </div>
        </header>
    );
}
