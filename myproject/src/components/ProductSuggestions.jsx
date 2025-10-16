const ProductSuggestions = () => {
  const suggestions = ["Smartwatch", "Bluetooth Speaker", "Wireless Charger"];

  return (
    <div className="p-5 border rounded-lg mt-4">
      <h3 className="font-bold text-lg mb-2">You might also like</h3>
      <ul className="list-disc list-inside text-gray-700">
        {suggestions.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default ProductSuggestions;
