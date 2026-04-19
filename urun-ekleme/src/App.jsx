import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  const handleAddProduct = (product) => {
    setProducts((prev) => [...prev, { ...product, id: Date.now() }]);
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Ürün Yönetimi</h1>
      </header>
      <div className="app-body">
        <ProductForm onAdd={handleAddProduct} />
        <ProductList products={products} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
