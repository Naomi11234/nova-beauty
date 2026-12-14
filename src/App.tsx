import { useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import AppLayout from "./AppLayout";
import HomePage from "./HomePage";
import ProductsPage from "./ProductsPage";
import ProductDetailsPage from "./ProductDetailsPage";
import ManageProductsPage from "./ManageProductsPage";
import NotFoundPage from "./NotFoundPage";
import { items } from "./items";

export default function App() {
  const [products, setProducts] = useState(items);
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

  function deleteProduct(id: number) {
    setProducts(previous => previous.filter(product => product.id !== id));
    setFavoriteIds(previous => previous.filter(productId => productId !== id));
    clearFromCart(id);
  }

  function openProduct(id: number) {
    navigate(`/products/${id}`);
  }

  const storefrontProps = { products, favoriteIds, toggleFavorite, addToCart, openProduct };

  return (
    <Routes>
      <Route element={<AppLayout favoriteCount={favoriteIds.length} cartCount={cartCount} />}>
        <Route index element={<HomePage {...storefrontProps} />} />
        <Route path="products" element={<ProductsPage {...storefrontProps} />} />
        <Route
          path="manage-products"
          element={<ManageProductsPage products={products} onDelete={deleteProduct} />}
        />
        <Route
          path="products/:id"
          element={
            <ProductDetailsPage
              products={products}
              favoriteIds={favoriteIds}
              toggleFavorite={toggleFavorite}
              cartQuantities={cartQuantities}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              clearFromCart={clearFromCart}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
