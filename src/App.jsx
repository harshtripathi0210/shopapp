import { useState } from "react";
import { products as productData } from "./data/products";
import ProductList from "./Components/ProductList";
import SearchBar from "./Components/SearchBar";
import Filter from "./Components/Filter";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");

  const filteredProducts = productData.filter((product) => {
    return (
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (category === "" || product.category === category)
    );
  });

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">ShopApp</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Filter category={category} setCategory={setCategory} />
      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;

// function App() {
//   return <h1 className="text-3xl font-bold text-center mt-10">Hello ShopApp!</h1>;
// }

// export default App;
