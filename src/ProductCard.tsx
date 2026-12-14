import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingBag } from "lucide-react";

type ProductCardProps = {
  id: number;
  title: string;
  description: string;
  image?: string;
  price: number;
  brand: string;
  shade: string;
  category?: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onAddToCart: (id: number) => void;
  onViewDetails?: () => void;
};

export default function ProductCard({
  id,
  title,
  description,
  image,
  price,
  brand,
  shade,
  category = "איפור",
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [added, setAdded] = useState(false);
  const detailsId = useId();

  function handleAddToCart() {
    onAddToCart(id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#eddee1] bg-white shadow-[0_8px_30px_rgba(112,35,63,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#dfbdc5] hover:shadow-[0_18px_40px_rgba(112,35,63,0.12)]">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-[#f1e4e6] bg-[linear-gradient(145deg,#fffaf5_0%,#f7ede8_55%,#efdfe2_100%)]">
        {image ? (
          <img
            src={image}
            alt={`${title} בגוון ${shade}`}
            className="h-full w-full object-contain p-3 drop-shadow-[0_12px_12px_rgba(74,37,46,0.12)] transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-[#70233f]">אין תמונה זמינה</div>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#70233f] shadow-sm">
          {category ?? "מוצר נבחר"}
        </span>
        <button
          type="button"
          aria-label={isFavorite ? "הסר ממועדפים" : "הוסף למועדפים"}
          aria-pressed={isFavorite}
          onClick={onToggleFavorite}
          className={`absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full border shadow-sm transition ${
            isFavorite
              ? "border-[#70233f] bg-[#70233f] text-white"
              : "border-stone-200 bg-white text-slate-500 hover:border-[#c9adb5] hover:text-[#70233f]"
          }`}
        >
          <Heart className="h-5 w-5" fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 text-xs font-semibold tracking-wide text-[#70233f]">{brand}</p>
        <h3 className="min-h-14 text-lg font-bold leading-7 text-slate-950">{title}</h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
          {description}
        </p>

        <div className="mt-auto pt-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-slate-500">מחיר</span>
            <span className="text-xl font-extrabold text-slate-950">{price} ₪</span>
          </div>

          <Button
            type="button"
            className={`h-12 w-full gap-2 text-base font-bold transition ${
              added
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-[#70233f] text-white shadow-md shadow-[#35151f]/10 hover:bg-[#4e1528]"
            }`}
            onClick={handleAddToCart}
            aria-live="polite"
          >
            <ShoppingBag className="h-5 w-5" />
            {added ? "נוסף לסל בהצלחה!" : "הוספה לסל"}
          </Button>

          <Button
            type="button"
            variant="ghost"
            className="mt-2 h-9 w-full text-sm text-slate-600 hover:bg-[#f3edf0] hover:text-[#70233f]"
            onClick={onViewDetails ?? (() => setShowDetails((open) => !open))}
          >
            {onViewDetails ? "לצפייה בפרטים" : showDetails ? "סגירת פרטים" : "לצפייה בפרטים"}
          </Button>

          <div
            id={detailsId}
            hidden={!showDetails}
            className="mt-2 rounded-xl border border-stone-200 bg-[#f5edef] p-3 text-sm leading-6 text-slate-700"
          >
            <p>מותג: {brand}</p>
            <p>גוון: {shade}</p>
          </div>
        </div>
      </div>
    </article>
  );
}