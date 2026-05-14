import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { useStore, type BillingType } from "../../../contexts/StoreContext";
import { Spinner } from "../../../components/ui/spinner";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { useState } from "react";

export default function Cart() {
  const {
    cart,
    removeProductFromCart,
    decreaseProductQuantity,
    increaseProductQuantity,
    createOrder,
    isLoading,
  } = useStore();

  const [billingType, setBillingType] = useState<BillingType>("PIX");

  const totalPrice =
    cart?.reduce((total, item) => total + item.price * item.quantity, 0) || 0;

  const totalItems =
    cart?.reduce((total, item) => total + item.quantity, 0) || 0;

  if (!cart || cart.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100">
          <ShoppingCart className="h-10 w-10 text-zinc-500" />
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold">Your cart is empty</h2>

          <p className="mt-2 text-sm text-zinc-500">
            Add some products to continue shopping.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-12 py-10 lg:grid-cols-3">
      {/* CART ITEMS */}
      <div className="lg:col-span-2">
        <h1 className="mb-6 text-4xl font-bold tracking-tight">
          Shopping Cart
        </h1>

        <div className="flex flex-col gap-4">
          {cart.map((item) => (
            <Card
              key={item.productId}
              className="overflow-hidden rounded-2xl border"
            >
              <CardContent className="flex items-center gap-6 p-5">
                {/* IMAGE */}
                <div className="flex h-28 w-28 items-center justify-center rounded-xl bg-zinc-100 p-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full object-contain"
                  />
                </div>

                {/* INFO */}
                <div className="flex flex-1 flex-col">
                  <h2 className="text-lg font-semibold">{item.name}</h2>

                  <p className="mt-1 text-sm text-zinc-500 line-clamp-2">
                    {item.description}
                  </p>

                  <span className="mt-3 text-xl font-bold">
                    R$ {item.price.toFixed(2)}
                  </span>
                </div>

                {/* ACTIONS */}
                <div className="flex flex-col items-end gap-4">
                  <button
                    onClick={() => removeProductFromCart(item.productId)}
                    className="text-zinc-400 transition hover:text-red-500"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>

                  <div className="flex items-center rounded-xl border">
                    <button
                      className="flex h-10 w-10 items-center justify-center"
                      onClick={() => decreaseProductQuantity(item.productId)}
                    >
                      <Minus className="h-4 w-4" />
                    </button>

                    <span className="w-10 text-center font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      className="flex h-10 w-10 items-center justify-center"
                      onClick={() => increaseProductQuantity(item.productId)}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <span className="text-sm font-medium text-zinc-500">
                    Total: R$ {(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* SUMMARY */}
      <div>
        <Card className="sticky top-6 rounded-2xl border">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold">Order Summary</h2>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-500">Items ({totalItems})</span>

                <span className="font-medium">R$ {totalPrice.toFixed(2)}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-500">Shipping</span>

                <span className="font-medium">Calculated at checkout</span>
              </div>

              <div className="text-start flex flex-col gap-2">
                <span className="font-medium">Payment method</span>
                <Select
                  value={billingType}
                  onValueChange={(value: "PIX" | "CREDIT_CARD") =>
                    setBillingType(value)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="PIX">PIX</SelectItem>
                      <SelectItem value="CREDIT_CARD">Credit card</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">Total</span>

                  <span className="text-2xl font-bold">
                    R$ {totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <Button
              className="mt-6 h-12 w-full rounded-xl text-sm font-semibold"
              onClick={() => createOrder(billingType)}
              disabled={isLoading}
            >
              {isLoading ? <Spinner /> : "Proceed to Checkout"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
