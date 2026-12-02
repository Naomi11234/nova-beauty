import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

import type { ManagementProduct } from "./types/ManagementProduct";

type Props = {
  products: ManagementProduct[];
  onDelete: (id: number) => void;
};

export default function ManagementProductsTable({
  products,
  onDelete,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#eddee1] bg-white shadow-sm">
      <Table className="min-w-[650px]">
        <TableHeader className="bg-[#f7edf0]">
          <TableRow>
            <TableHead>מזהה</TableHead>
            <TableHead>שם המוצר</TableHead>
            <TableHead>מותג</TableHead>
            <TableHead>קטגוריה</TableHead>
            <TableHead>מחיר</TableHead>
            <TableHead>פעולות</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {products.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="py-12 text-center text-slate-500"
              >
                אין מוצרים להצגה
              </TableCell>
            </TableRow>
          ) : (
            products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>{product.id}</TableCell>

                <TableCell className="font-bold">
                  {product.title}
                </TableCell>

                <TableCell>{product.brand}</TableCell>

                <TableCell>{product.category}</TableCell>

                <TableCell>{product.price} ₪</TableCell>

                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    className="text-red-600 hover:bg-red-50"
                    onClick={() => onDelete(product.id)}
                    aria-label={`מחיקת ${product.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}