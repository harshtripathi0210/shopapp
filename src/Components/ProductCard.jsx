const ProductCard = ({ product }) => {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover mb-2" />
      <h2 className="font-bold">{product.name}</h2>
      <p className="text-gray-600">{product.category}</p>
      <p className="text-blue-600 font-semibold">₹{product.price}</p>
    </div>
  );
};

export default ProductCard;
