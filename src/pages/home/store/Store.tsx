import { BoxesIcon, PackageIcon, UsersIcon } from "lucide-react";
import { useAuth } from "../../../contexts/AuthContext";
import AddProductWrapper from "../products/components/add-product/AddProductWrapper";
import UpdateStoreWrapper from "./update-store/UpdateStoreWrapper";
import { useNavigate } from "react-router-dom";
import Dashboard from "../dashboard/Dashboard";
import SectionSeparator from "../../../components/SectionSeparator";

export default function Store() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleRedirect = (to: string) => {
    navigate(to);
  };

  return (
    <div className="w-full flex flex-col justify-center items-center gap-8 px-2 py-8">
      <SectionSeparator label="Quick actions" />

      <div className="relative">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-900 text-white font-bold text-3xl">
          {user?.storeName?.charAt(0) ?? "S"}
        </div>
        <UpdateStoreWrapper />
      </div>

      <div className="flex flex-col">
        <span className="text-sm font-semibold">
          {user?.storeName ?? "My Store"}
        </span>
        <span className="text-xs text-gray-500">{user?.email}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-md">
        <div className="flex flex-col justify-evenly items-center">
          <div className="w-14">
            <AddProductWrapper
              size="sm"
              options={{
                onSuccess: (id?: string) => {
                  navigate(`/home/products/${id}`);
                },
              }}
            />
          </div>
          <span className="text-xs font-medium text-gray-600">Add product</span>
        </div>

        <button
          className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border bg-white hover:bg-gray-50 transition cursor-pointer"
          onClick={() => handleRedirect("/home/products")}
        >
          <PackageIcon size={18} />
          <span className="text-xs font-medium text-gray-600">Products</span>
        </button>

        <button
          className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border bg-white hover:bg-gray-50 transition cursor-pointer"
          onClick={() => handleRedirect("/home/clients")}
        >
          <UsersIcon size={18} />
          <span className="text-xs font-medium text-gray-600">Clients</span>
        </button>

        <button
          className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border bg-white hover:bg-gray-50 transition cursor-pointer"
          onClick={() => handleRedirect("/home/orders")}
        >
          <BoxesIcon size={18} />
          <span className="text-xs font-medium text-gray-600">Orders</span>
        </button>
      </div>

      <SectionSeparator label="Overview" />

      <div className="w-5/6">
        <Dashboard />
      </div>
    </div>
  );
}
