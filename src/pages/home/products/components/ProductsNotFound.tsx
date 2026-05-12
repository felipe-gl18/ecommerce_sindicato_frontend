import AddProductButton from "./add-product/AddProductWrapper";

export default function ProductsNotFound() {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center space-y-4">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-gray-400">
          No products found
        </h2>
        <p className="text-gray-500 text-sm">
          Please, register new products to your store!
        </p>
      </div>
      <AddProductButton size="lg" />
    </div>
  );
}
