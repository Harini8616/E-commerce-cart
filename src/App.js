import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

export default function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div>
      <Header
        cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <ProductList cart={cart} setCart={setCart} searchTerm={searchTerm} />
      <Cart cart={cart} setCart={setCart} />
    </div>
  );
}
