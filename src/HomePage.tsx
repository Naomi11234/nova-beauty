import type { Item } from "./items";
import FeaturedItemsGrid from "./FeaturedItemsGrid";
import HeroBanner from "./HeroBanner";

type HomePageProps = {
  products: Item[];
  favoriteIds: number[];
  toggleFavorite: (id: number) => void;
  addToCart: (id: number) => void;
  openProduct: (id: number) => void;
};

export default function HomePage({ products, favoriteIds, toggleFavorite, addToCart, openProduct }: HomePageProps) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-5 py-8 sm:px-8 sm:py-12">
      <HeroBanner />
      <section className="grid grid-cols-1 gap-3 rounded-2xl border border-[#eddee1] bg-[#fffaf7] p-3 shadow-sm sm:grid-cols-3">
        <div className="rounded-xl bg-[#fff4eb] px-4 py-4 text-center">
          <p className="font-bold text-slate-900">מבצעי עונה</p>
          <p className="mt-1 text-sm text-slate-600">מחירים מיוחדים לכל קולקציה</p>
        </div>
        <div className="rounded-xl bg-[#f1f3e9] px-4 py-4 text-center">
          <p className="font-bold text-slate-900">איסוף מהיר</p>
          <p className="mt-1 text-sm text-slate-600">מבחר מדויק ונגיש</p>
        </div>
        <div className="rounded-xl bg-[#f7edf0] px-4 py-4 text-center">
          <p className="font-bold text-slate-900">בחירה מחוייכת</p>
          <p className="mt-1 text-sm text-slate-600">מוצרים שנבחרו במיוחד עבורכם</p>
        </div>
      </section>
      <FeaturedItemsGrid
        products={products.filter(product => product.image)}
        favoriteIds={favoriteIds}
        toggleFavorite={toggleFavorite}
        addToCart={addToCart}
        openProduct={openProduct}
      />
    </main>
  );
}