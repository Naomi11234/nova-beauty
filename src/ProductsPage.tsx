import { useState } from "react";
import type { Item } from "./items";
import ProductCard from "./ProductCard";

type ProductsPageProps = {
  products: Item[];
  favoriteIds: number[];
  toggleFavorite: (id: number) => void;
  addToCart: (id: number) => void;
  openProduct: (id: number) => void;
};

export default function ProductsPage({
  products,
  favoriteIds,
  toggleFavorite,
  addToCart,
  openProduct,
}: ProductsPageProps) {
  const [search, setSearch] = useState("");
  const baseUrl = import.meta.env.BASE_URL;
  const filteredItems = products.filter((item) =>
    `${item.title} ${item.brand}`.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-2 text-sm font-bold text-[#70233f]">הקולקציה המלאה</p>
          <h1 className="text-3xl font-black text-[#35151f] sm:text-4xl">כל המוצרים</h1>
        </div>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="חיפוש מוצר או מותג..."
          className="h-12 w-full rounded-full border border-[#e7d8dc] bg-white px-5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#70233f] sm:w-72"
        />
      </div>

      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item) => (
            <ProductCard
              key={item.id}
              {...item}
              id={item.id}
              image={item.image ? `${baseUrl}${item.image}` : undefined}
              isFavorite={favoriteIds.includes(item.id)}
              onToggleFavorite={() => toggleFavorite(item.id)}
              onAddToCart={addToCart}
              onViewDetails={() => openProduct(item.id)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#e7d8dc] bg-white py-16 text-center">
          <p className="font-bold text-[#35151f]">לא נמצאו מוצרים מתאימים</p>
        </div>
      )}
    </main>
  );
}