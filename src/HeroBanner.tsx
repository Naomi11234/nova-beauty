import { Button } from "@/components/ui/button";

export default function HeroBanner() {
  return (
    <section className="relative isolate grid min-h-[420px] items-center overflow-hidden rounded-[2rem] border border-[#eedee1] bg-[linear-gradient(135deg,#fffaf7_0%,#f8eee9_52%,#f3dfe3_100%)] px-6 py-10 shadow-[0_20px_60px_rgba(112,35,63,0.08)] sm:px-10 md:grid-cols-[1.05fr_.95fr]">
      <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#f1ccd3]/35 blur-3xl" />
      <div className="absolute bottom-0 right-1/3 h-40 w-40 rounded-full bg-[#fff7ec]/80 blur-2xl" />
      <div className="relative z-10 max-w-xl space-y-5">
        <span className="inline-flex rounded-full border border-[#dfd2d5] bg-white/80 px-4 py-2 text-sm font-bold text-[#70233f] shadow-sm">
          הקולקציה החדשה כבר כאן
        </span>
        <h1 className="text-5xl font-black leading-[1.05] text-[#35151f] sm:text-6xl">
          הגוון שלך.
          <br />
          <span className="text-[#70233f]">הסגנון שלך.</span>
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-slate-700">
          מוצרי איפור נבחרים למראה טבעי, נוצץ ומדויק—מתאימים לכל יום ומיוחדים בכל אירוע.
        </p>
        <Button
          type="button"
          className="h-12 rounded-full bg-[#70233f] px-7 text-base font-bold text-white shadow-lg shadow-[#35151f]/15 hover:bg-[#4e1528]"
          onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
        >
          לגלות את המוצרים
        </Button>
      </div>

      <div className="relative z-10 mx-auto mt-4 grid h-72 w-full max-w-md place-items-center px-8 sm:h-80 md:mt-0">
        <img
          src={`${import.meta.env.BASE_URL}33000183-001-3.webp`}
          alt="שפתון ורוד מקולקציית האיפור"
          className="relative h-[22rem] w-full origin-center -rotate-6 object-contain drop-shadow-[0_22px_16px_rgba(112,35,63,0.18)] transition-transform duration-500 hover:-rotate-3 hover:scale-105"
        />
      </div>
    </section>
  );
}