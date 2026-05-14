import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Boxes, ShoppingCart, Weight, Minus, Plus } from "lucide-react";
import { useStore } from "../../../contexts/StoreContext";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Spinner } from "../../../components/ui/spinner";

export default function StoreProductDetail() {
  const { storeSlug, id } = useParams();

  const { refreshProduct, selectedProduct, addProductToCart } = useStore();

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    refreshProduct(storeSlug!, id!);
  }, [refreshProduct, id, storeSlug]);

  if (!selectedProduct)
    return (
      <div className="w-full flex items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );

  const increaseQuantity = () => {
    if (quantity < selectedProduct.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-white px-12 py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2">
        {/* PRODUCT IMAGE */}
        <Card className="overflow-hidden border-none shadow-none">
          <CardContent className="flex h-[650px] items-center justify-center rounded-3xl bg-[#F5F5F5] p-10">
            <img
              src={selectedProduct.image}
              alt="Product"
              className="
                h-full
                object-contain
                drop-shadow-2xl
                select-none
              "
              draggable={false}
            />
          </CardContent>
        </Card>

        {/* PRODUCT INFO */}
        <div className="flex flex-col justify-center">
          {/* CATEGORY */}
          <span className="mb-3 text-sm font-medium uppercase tracking-widest text-gray-400">
            Electronics
          </span>

          {/* TITLE */}
          <h1 className="text-5xl font-bold tracking-tight text-black">
            {selectedProduct.name}
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-600">
            {selectedProduct.description}
          </p>

          {/* PRICE */}
          <div className="mt-8 flex items-center gap-4">
            <span className="text-4xl font-bold text-black">
              R$ {selectedProduct.price.toFixed(2)}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                selectedProduct.stock > 0
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {selectedProduct.stock > 0 ? "In stock" : "Sold out"}
            </span>
          </div>

          {/* ACTIONS */}
          <div className="mt-10 flex items-center gap-4">
            {/* QUANTITY SELECTOR */}
            <div className="flex items-center rounded-xl border">
              <button
                className="flex h-12 w-12 items-center justify-center"
                onClick={decreaseQuantity}
              >
                <Minus className="h-4 w-4" />
              </button>

              <span className="w-12 text-center font-semibold">{quantity}</span>

              <button
                className="flex h-12 w-12 items-center justify-center"
                onClick={increaseQuantity}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              className="h-12 px-8 rounded-xl text-sm font-semibold"
              onClick={() =>
                addProductToCart({
                  name: selectedProduct.name,
                  description: selectedProduct.description,
                  productId: selectedProduct.id,
                  image: selectedProduct.image,
                  price: selectedProduct.price,
                  quantity,
                })
              }
              disabled={selectedProduct.stock <= 0}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
          </div>

          <div className="mt-12 border-t pt-8">
            <div className="flex items-center gap-10">
              {/* WEIGHT */}
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100">
                  <Weight className="h-5 w-5 text-gray-600" />
                </div>

                <div className="flex flex-col">
                  <p className="text-sm font-semibold text-black">
                    Product weight
                  </p>

                  <span className="text-sm text-gray-500">
                    {selectedProduct.weight}kg
                  </span>
                </div>
              </div>

              {/* STOCK */}
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100">
                  <Boxes className="h-5 w-5 text-gray-600" />
                </div>

                <div className="flex flex-col">
                  <p className="text-sm font-semibold text-black">Stock</p>

                  <span className="text-sm text-gray-500">
                    {selectedProduct.stock}x
                  </span>
                </div>
              </div>

              {/* SOLD */}
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100">
                  <ShoppingCart className="h-5 w-5 text-gray-600" />
                </div>

                <div className="flex flex-col">
                  <p className="text-sm font-semibold text-black">Sold</p>

                  <span className="text-sm text-gray-500">
                    {selectedProduct.soldCount}x
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
