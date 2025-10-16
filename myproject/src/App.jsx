import React, { Suspense, lazy } from "react";

const ProductDetails = lazy(() => import("./components/ProductDetails"));
const ProductReviews = lazy(() => import("./components/ProductReviews"));
const ProductSuggestions = lazy(() => import("./components/ProductSuggestions"));

function App() {
  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold text-center mb-5">🛍️ Product Page</h1>

      <Suspense fallback={<p>Loading Product Details...</p>}>
        <ProductDetails />
      </Suspense>

      <Suspense fallback={<p>Loading Reviews...</p>}>
        <ProductReviews />
      </Suspense>

      <Suspense fallback={<p>Loading Suggestions...</p>}>
        <ProductSuggestions />
      </Suspense>
    </div>
  );
}

export default App;
