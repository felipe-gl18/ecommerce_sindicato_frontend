import { ShoppingCartIcon, UserIcon } from "lucide-react";
import { Button } from "../../../components/ui/button";
import Search from "./Search";
import NavItems from "./NavItems";
import { useStore } from "../../../contexts/StoreContext";
import { Link, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import LogoutButton from "../../home/components/LogoutButton";

export default function Navbar() {
  const navigate = useNavigate();
  const { store, cart } = useStore();

  const cartItemsCount =
    cart?.reduce((total, item) => total + item.quantity, 0) || 0;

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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost">
                <UserIcon />
                Account
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem>
                  <Link to="settings">Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link to="orders">Orders</Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <LogoutButton />
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            className="relative"
            onClick={() => navigate("cart")}
          >
            <ShoppingCartIcon />
            Cart
            {cartItemsCount > 0 && (
              <span
                className="
                  absolute
                  -top-1
                  -right-1
                  flex
                  h-5
                  min-w-5
                  items-center
                  justify-center
                  rounded-full
                  bg-red-500
                  px-1
                  text-[10px]
                  font-bold
                  text-white
                "
              >
                {cartItemsCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      <NavItems />
    </div>
  );
}
