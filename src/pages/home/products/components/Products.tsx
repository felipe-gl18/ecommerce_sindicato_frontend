import { useEffect } from "react";
import { useProducts } from "../../../../contexts/ProductsContext";
import { useAuth } from "../../../../contexts/AuthContext";
import ProductsNotFound from "./ProductsNotFound";
import { DataTable } from "../../../../components/DataTable";
import { productsColumns } from "../columns";
import { Spinner } from "../../../../components/ui/spinner";

export default function Products() {
  const { user } = useAuth();
  const { products, refreshProducts, isLoading } = useProducts();

  useEffect(() => {
    if (!user?.storeSlug) return;

    refreshProducts();
  }, [user?.storeSlug, refreshProducts]);

  if (isLoading)
    return (
      <div className="w-full flex items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );

  if (products && products.length === 0) {
    return <ProductsNotFound />;
  }

  return (
    <div className="w-full h-full flex justify-center container py-10 px-6">
      <DataTable columns={productsColumns} data={products ?? []} />
    </div>
  );
}
