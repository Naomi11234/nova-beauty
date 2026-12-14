import type { Item } from "./items";
import ProductCard from "./ProductCard";

type FeaturedItemsGridProps = {
  products: Item[];
  favoriteIds: number[];
  toggleFavorite: (id: number) => void;
  addToCart: (id: number) => void;
  openProduct: (id: number) => void;
};

export default function FeaturedItemsGrid({ products, favoriteIds, toggleFavorite, addToCart, openProduct }: FeaturedItemsGridProps) {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section id="products" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-2 text-sm font-bold text-[#70233f]">המלצות NOVA</p>
          <h2 className="text-3xl font-black text-slate-950 sm:text-4xl">המוצרים הנבחרים שלנו</h2>
        </div>
        <p className="text-sm text-slate-500">בחירה מדויקת לשגרת היופי שלך</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map(item => (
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
    </section>
  );
}