import { Link, NavLink } from "react-router-dom";

export default function Navbar({ favoriteCount, cartCount }: { favoriteCount: number; cartCount: number }) {
  return (
    <>
      <div className="bg-[#70233f] px-4 py-2 text-center text-xs font-semibold text-[#fff8ed] sm:text-sm">
        ✦  משלוח חינם בהזמנה מעל 149 ₪  ✦
      </div>
      <nav aria-label="תפריט ראשי" className="sticky top-0 z-50 border-b border-stone-200/90 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link to="/" className="text-xl font-black tracking-tight text-[#35151f]">
            NOVA <span className="font-medium text-[#70233f]">Beauty</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700 sm:gap-6">
            <NavLink to="/" className="transition hover:text-[#70233f]">בית</NavLink>
            <NavLink to="/products" className="transition hover:text-[#70233f]">מוצרים</NavLink>
            <a href="#about" className="transition hover:text-[#70233f]">אודות</a>
            <NavLink to="/manage-products" className="transition hover:text-[#70233f]">ניהול מוצרים</NavLink>
            <button type="button" className="flex h-10 items-center gap-2 rounded-full px-2 text-[#70233f] transition hover:bg-[#f3edf0]" aria-label={`מועדפים: ${favoriteCount}`}>
              <span aria-hidden="true" className="text-xl">{favoriteCount > 0 ? "♥" : "♡"}</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#70233f] px-1 text-xs font-bold text-white" aria-live="polite">{favoriteCount}</span>
            </button>
            <button type="button" className="flex h-10 items-center gap-2 rounded-full bg-[#70233f] px-4 text-white shadow-sm transition hover:bg-[#4e1528]" aria-label={`מוצרים בסל: ${cartCount}`}>
              <span aria-hidden="true">סל</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs font-bold text-[#70233f]">{cartCount}</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}