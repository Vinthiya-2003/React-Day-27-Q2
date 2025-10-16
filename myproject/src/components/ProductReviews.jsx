const ProductReviews = () => {
  const reviews = [
    { id: 1, name: "Alice", text: "Great sound quality!" },
    { id: 2, name: "Bob", text: "Battery lasts all day." },
    { id: 3, name: "Clara", text: "Very comfortable to wear." },
  ];

  return (
    <div className="p-5 border rounded-lg mt-4">
      <h3 className="font-bold text-lg mb-2">Customer Reviews</h3>
      {reviews.map(r => (
        <p key={r.id} className="text-gray-700 mb-1">
          <b>{r.name}:</b> {r.text}
        </p>
      ))}
    </div>
  );
};

export default ProductReviews;
