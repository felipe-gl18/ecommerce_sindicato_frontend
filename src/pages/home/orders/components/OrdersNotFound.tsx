import { BoxesIcon } from "lucide-react";

export default function OrdersNotFound() {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center space-y-4">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-gray-400">
          No orders found
        </h2>
        <p className="text-gray-500 text-sm">
          No orders have been placed yet. Please, check back later!
        </p>
      </div>
      <BoxesIcon size={32} className="opacity-40" />
    </div>
  );
}
