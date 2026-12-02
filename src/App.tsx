import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import AppLayout from "./AppLayout";
import HomePage from "./HomePage";
import ProductsPage from "./ProductsPage";
import ProductDetailsPage from "./ProductDetailsPage";
import ManageProductsPage from "./ManageProductsPage";
export default function App() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [cartQuantities, setCartQuantities] = useState<Record<number, number>>({});
  const navigate = useNavigate();
  const cartCount = Object.values(cartQuantities).reduce((sum, quantity) => sum + quantity, 0);

  function toggleFavorite(id: number) {
    setFavoriteIds(previous => previous.includes(id)
      ? previous.filter(itemId => itemId !== id)
      : [...previous, id]);
  }

  function addToCart(id: number) {
    setCartQuantities(previous => ({
      ...previous,
      [id]: (previous[id] ?? 0) + 1,
    }));
  }

  function removeFromCart(id: number) {
    setCartQuantities(previous => {
      const quantity = previous[id] ?? 0;
      if (quantity <= 1) {
        const next = { ...previous };
        delete next[id];
        return next;
      }
      return { ...previous, [id]: quantity - 1 };
    });
  }

  function clearFromCart(id: number) {
    setCartQuantities(previous => {
      const next = { ...previous };
      delete next[id];
      return next;
    });
  }

  return (
    <AppLayout favoriteCount={favoriteIds.length} cartCount={cartCount}>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              favoriteIds={favoriteIds}
              toggleFavorite={toggleFavorite}
              addToCart={(id) => addToCart(id)}
              openProduct={(id) => navigate(`/products/${id}`)}
            />
          }
        />
        <Route
          path="/products"
          element={
            <ProductsPage
              favoriteIds={favoriteIds}
              toggleFavorite={toggleFavorite}
              addToCart={(id) => addToCart(id)}
              openProduct={(id) => navigate(`/products/${id}`)}
            />
          }
        />
        <Route
          path="/manage-products"
          element={
            <ManageProductsPage />
          }
        />
        <Route
          path="/products/:id"
          element={
            <ProductDetailsPage
              favoriteIds={favoriteIds}
              toggleFavorite={toggleFavorite}
              cartQuantities={cartQuantities}
              addToCart={(id) => addToCart(id)}
              removeFromCart={removeFromCart}
              clearFromCart={clearFromCart}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}