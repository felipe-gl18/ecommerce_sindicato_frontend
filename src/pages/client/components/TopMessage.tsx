import { TruckIcon } from "lucide-react";

export default function TopMessage() {
  return (
    <div className="w-full h-12 text-center bg-gray-100 text-gray-700 flex items-center justify-center gap-2">
      <TruckIcon />
      <span className="text-sm">Free shipping on orders over R$200</span>
    </div>
  );
}
