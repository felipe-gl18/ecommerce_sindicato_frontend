import { ShoppingCartIcon, UserIcon } from "lucide-react";
import { Button } from "../../../components/ui/button";
import Search from "./Search";
import NavItems from "./NavItems";
import { useStore } from "../../../contexts/StoreContext";

export default function Navbar() {
  const { store } = useStore();
  return (
    <div className="flex flex-col gap-4 border-b pb-4 px-12">
      <div className="grid grid-cols-3 items-center py-4">
        {/* LEFT */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-900 text-white font-bold">
            {store?.storeName?.charAt(0) ?? "S"}
          </div>

          <span className="text-lg font-bold">
            {(store?.storeName || "Store").toUpperCase()}
          </span>
        </div>

        {/* CENTER */}
        <div className="flex justify-center">
          <Search />
        </div>

        {/* RIGHT */}
        <div className="flex justify-end gap-2">
          <Button variant="ghost">
            <UserIcon />
            Account
          </Button>

          <Button variant="ghost">
            <ShoppingCartIcon />
            Cart
          </Button>
        </div>
      </div>
      <NavItems />
    </div>
  );
}
