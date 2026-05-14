import { useEffect } from "react";
import { useStore } from "../../../contexts/StoreContext";
import { Spinner } from "../../../components/ui/spinner";
import { Package, Clock3, CheckCircle2, Store, Weight } from "lucide-react";

export default function ClientOrders() {
  const { orders, refreshOrders, isLoading, store } = useStore();

  useEffect(() => {
    refreshOrders();
  }, [refreshOrders]);

  if (isLoading && !orders)
    return (
      <div className="w-full h-full flex justify-center items-center">
        <Spinner className="size-8" />
      </div>
    );

  if (!orders || orders.length === 0)
    return (
      <div className="w-full h-full flex flex-col justify-center items-center py-20">
        <Package className="size-14 text-gray-400" />
        <h2 className="text-xl font-semibold mt-4">No orders found</h2>
        <p className="text-gray-500 text-sm">Your orders will appear here.</p>
      </div>
    );

  function getStatusStyles(status: string) {
    switch (status) {
      case "PAID":
        return {
          icon: <CheckCircle2 className="size-4" />,
          className: "bg-green-100 text-green-700 border border-green-200",
          label: "Paid",
        };

      case "PENDING":
        return {
          icon: <Clock3 className="size-4" />,
          className: "bg-yellow-100 text-yellow-700 border border-yellow-200",
          label: "Pending",
        };

      default:
        return {
          icon: <Clock3 className="size-4" />,
          className: "bg-gray-100 text-gray-700 border border-gray-200",
          label: status,
        };
    }
  }

  return (
    <div className="px-4 md:px-12 py-8">
      <div className="flex flex-col gap-6">
        {orders.map((order) => {
          const status = getStatusStyles(order.status);

          return (
            <div
              key={order.id}
              className="border rounded-2xl p-6 bg-white shadow-sm"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b pb-5">
                <div>
                  <h2 className="font-semibold text-lg">
                    Order #{order.id.slice(0, 8)}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(order.createdAt).toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <div
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium w-fit ${status.className}`}
                >
                  {status.icon}
                  {status.label}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="border rounded-xl p-4">
                  <div className="flex items-center gap-2 text-gray-500 mb-2">
                    <Store className="size-4" />
                    <span className="text-sm">Seller</span>
                  </div>

                  <h3 className="font-medium">
                    {store?.storeName || store?.username}
                  </h3>
                </div>

                <div className="border rounded-xl p-4">
                  <div className="flex items-center gap-2 text-gray-500 mb-2">
                    <Package className="size-4" />
                    <span className="text-sm">Items</span>
                  </div>

                  <h3 className="font-medium">
                    {order.items.length} item
                    {order.items.length !== 1 && "s"}
                  </h3>
                </div>

                <div className="border rounded-xl p-4">
                  <div className="flex items-center gap-2 text-gray-500 mb-2">
                    <Weight className="size-4" />
                    <span className="text-sm">Weight</span>
                  </div>

                  <h3 className="font-medium">{order.weight}kg</h3>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4">
                {order.items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center gap-4 border rounded-xl p-4"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="size-20 object-contain rounded-lg border bg-white p-2"
                    />

                    <div className="flex-1">
                      <h3 className="font-medium">{item.product.name}</h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold">
                        R$ {item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t mt-6 pt-5 flex justify-between items-center">
                <span className="text-gray-500">Total</span>

                <h2 className="text-2xl font-bold">
                  R$ {order.total.toFixed(2)}
                </h2>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
