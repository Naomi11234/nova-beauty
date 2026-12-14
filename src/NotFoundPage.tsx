import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

type NotFoundPageProps = {
  returnPath?: string;
  returnLabel?: string;
};

export default function NotFoundPage({
  returnPath,
  returnLabel = "חזרה לעמוד הבית",
}: NotFoundPageProps) {
  return (
    <main className="mx-auto grid w-full max-w-3xl flex-1 place-items-center px-5 py-14 sm:px-8">
      <section className="w-full rounded-[2rem] border border-[#eddee1] bg-white px-6 py-12 text-center shadow-sm sm:py-16">
        <h1 className="text-3xl font-black text-[#35151f] sm:text-4xl">
          {returnPath ? "המוצר לא נמצא" : "העמוד לא נמצא"}
        </h1>
        <p className="mt-4 text-slate-600">
          {returnPath ? "המוצר אינו זמין בקטלוג." : "כתובת העמוד אינה קיימת באתר."}
        </p>
        <Link
          to={returnPath ?? "/"}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#70233f] px-6 py-3 font-bold text-white transition hover:bg-[#4e1528]"
        >
          <ArrowRight className="size-4" aria-hidden="true" />
          {returnLabel}
        </Link>
      </section>
    </main>
  );
}
