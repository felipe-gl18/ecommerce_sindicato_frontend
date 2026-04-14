import { useEffect } from "react";
import { useProducts } from "../../../../contexts/ProductsContext";
import NoProductsFound from "./NoProductsFound";
import { DataTable } from "../../../../components/DataTable";
import { productsColumns } from "../columns";

export default function Products() {
  const { products, refreshProducts, isLoading } = useProducts();

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  if (isLoading) return <div>Loading...</div>;
  if (products.length == 0) return <NoProductsFound />;

  return (
    <div className="w-full flex justify-center  container py-10 px-6">
      <DataTable columns={productsColumns} data={products} />
    </div>
  );
}
