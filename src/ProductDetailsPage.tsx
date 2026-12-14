import { ArrowRight } from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";
import type { Item } from "./items";
import NotFoundPage from "./NotFoundPage";

type ProductDetailsPageProps = {
  products: Item[];
  favoriteIds: number[];
  toggleFavorite: (id: number) => void;
  cartQuantities: Record<number, number>;
  addToCart: (id: number) => void;
  removeFromCart: (id: number) => void;
  clearFromCart: (id: number) => void;
};

export default function ProductDetailsPage({
  products,
  favoriteIds,
  toggleFavorite,
  cartQuantities,
  addToCart,
  removeFromCart,
  clearFromCart,
}: ProductDetailsPageProps) {
  const { id } = useParams();
  const { state } = useLocation();
  const returnPath = state?.fromManagement ? "/manage-products" : "/products";
  const returnLabel = state?.fromManagement ? "חזרה לניהול מוצרים" : "חזרה לרשימת המוצרים";
  const item = products.find((product) => String(product.id) === id);
  const baseUrl = import.meta.env.BASE_URL;

  if (!item) {
    return <NotFoundPage returnPath={returnPath} returnLabel={returnLabel} />;
  }

  const isFavorite = favoriteIds.includes(item.id);
  const cartQuantity = cartQuantities[item.id] ?? 0;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
      <Link to={returnPath} className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-[#70233f]">
        <ArrowRight className="h-4 w-4" />
        {returnLabel}
      </Link>

      <article className="grid overflow-hidden rounded-[2rem] border border-[#eddee1] bg-white shadow-[0_16px_50px_rgba(112,35,63,0.08)] md:grid-cols-2">
        {item.image && (
          <div className="grid min-h-72 md:min-h-[420px] place-items-center bg-[linear-gradient(145deg,#fffaf5_0%,#f7ede8_55%,#efdfe2_100%)] p-8">
            <img
              src={`${baseUrl}${item.image}`}
              alt={`${item.title} בגוון ${item.shade}`}
              className="h-full max-h-[430px] w-full object-contain drop-shadow-[0_18px_18px_rgba(112,35,63,0.16)]"
            />
          </div>
        )}

        <div className={`flex flex-col justify-center p-7 sm:p-10 ${item.image ? "" : "md:col-span-2"}`}>
          <p className="mb-2 text-sm font-bold text-[#70233f]">{item.brand}</p>
          <h1 className="text-3xl font-black text-[#35151f] sm:text-4xl">{item.title}</h1>
          <p className="mt-4 leading-7 text-slate-600">{item.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#fff6f2] p-4">
              <dt className="text-xs text-slate-500">קטגוריה</dt>
              <dd className="mt-1 font-bold text-[#35151f]">{item.category}</dd>
            </div>
            <div className="rounded-xl bg-[#fff6f2] p-4">
              <dt className="text-xs text-slate-500">גוון</dt>
              <dd className="mt-1 font-bold text-[#35151f]">{item.shade}</dd>
            </div>
            <div className="rounded-xl bg-[#fff6f2] p-4">
              <dt className="text-xs text-slate-500">מזהה מוצר</dt>
              <dd className="mt-1 font-bold text-[#35151f]">{item.id}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#eddee1] pt-6">
            <span className="text-2xl font-black text-[#35151f]">{item.price} ₪</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => toggleFavorite(item.id)}
                aria-pressed={isFavorite}
                className={`h-12 rounded-full border px-5 font-bold ${
                  isFavorite
                    ? "border-[#70233f] bg-[#70233f] text-white"
                    : "border-[#eddee1] bg-white text-[#70233f]"
                }`}
              >
                {isFavorite ? "♥ במועדפים" : "♡ למועדפים"}
              </button>
              {cartQuantity > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex h-12 items-center rounded-full border border-[#70233f] bg-[#fff7f3] px-2">
                    <button type="button" onClick={() => removeFromCart(item.id)} className="grid h-8 w-8 place-items-center rounded-full text-xl font-bold text-[#70233f]" aria-label="הפחתת כמות">
                      −
                    </button>
                    <span className="min-w-8 text-center font-black text-[#35151f]" aria-live="polite">{cartQuantity}</span>
                    <button type="button" onClick={() => addToCart(item.id)} className="grid h-8 w-8 place-items-center rounded-full text-xl font-bold text-[#70233f]" aria-label="הוספת כמות">
                      +
                    </button>
                  </div>
                  <button type="button" onClick={() => clearFromCart(item.id)} className="h-12 rounded-full border border-red-200 px-4 font-bold text-red-700 transition hover:bg-red-50">
                    הסרה מהסל
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => addToCart(item.id)}
                  className="h-12 rounded-full bg-[#70233f] px-6 font-bold text-white transition hover:bg-[#4e1528]"
                >
                  הוספה לסל
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}