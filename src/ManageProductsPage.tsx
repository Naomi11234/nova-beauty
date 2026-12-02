import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockProducts } from "./mockProducts";
import type { ManagementProduct } from "./types/ManagementProduct";
import ManagementProductsTable from "./ManagementProductsTable";

export default function ManageProductsPage() {
  const [products, setProducts] =
    useState<ManagementProduct[]>(mockProducts);

  function handleDelete(id: number) {
    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  }

  return (
    <main
      dir="rtl"
      className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-5">

        <div>
          <p className="mb-2 text-sm font-bold text-[#70233f]">
            NOVA Beauty
          </p>

          <h1 className="text-3xl font-black text-[#35151f] sm:text-4xl">
            ניהול מוצרים
          </h1>

          <p className="mt-3 text-sm text-slate-600">
            מספר מוצרים: {products.length}
          </p>
        </div>

        <Button
          type="button"
          className="h-12 gap-2 rounded-full bg-[#70233f] px-6 font-bold text-white hover:bg-[#4e1528]"
        >
          <Plus className="h-5 w-5" />
          מוצר חדש
        </Button>

      </div>

      <ManagementProductsTable
        products={products}
        onDelete={handleDelete}
      />

    </main>
  );
}