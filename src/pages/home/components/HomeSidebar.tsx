import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../../components/ui/sidebar";
import {
  Package,
  ShoppingCart,
  LayoutDashboard,
  Users,
  Settings,
  Store,
  User2Icon,
} from "lucide-react";
import { useAuth } from "../../../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import AddProductWrapper from "../products/components/add-product/AddProductWrapper";
import LogoutButton from "./LogoutButton";

export default function HomeSidebar() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <Sidebar>
      {/* HEADER */}
      <SidebarHeader>
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 text-white font-bold">
            {user?.storeName?.charAt(0) ?? "S"}
          </div>

          <div className="flex flex-col">
            <span className="text-sm font-semibold">
              {user?.storeName ?? "My Store"}
            </span>
            <span className="text-xs text-gray-500">Dashboard</span>
          </div>
        </div>
      </SidebarHeader>

      {/* CONTENT */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link className="flex items-center gap-2" to="/home">
                    <LayoutDashboard />
                    Dashboard
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <div className="flex justify-between items-center w-full">
                    <Link className="flex items-center gap-2" to="products">
                      <Package />
                      Products
                    </Link>
                    <AddProductWrapper
                      size="icon-xs"
                      options={{
                        onSuccess: (id?: string) => {
                          navigate(`/home/products/${id}`);
                        },
                      }}
                    />
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton>
                  <div className="flex justify-between items-center w-full">
                    <Link className="flex items-center gap-2" to="orders">
                      <ShoppingCart />
                      Orders
                    </Link>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton>
                  <div className="flex justify-between items-center w-full">
                    <Link className="flex items-center gap-2" to="clients">
                      <Users />
                      Clients
                    </Link>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Store</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <div className="flex justify-between items-center w-full">
                    <Link className="flex items-center gap-2" to="my-store">
                      <Store />
                      My Store
                    </Link>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton>
                  <div className="flex justify-between items-center w-full">
                    <Link className="flex items-center gap-2" to="settings">
                      <Settings />
                      Settings
                    </Link>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* FOOTER */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="flex justify-between" asChild>
              <div>
                <div className="flex justify-center items-center gap-2">
                  <User2Icon />
                  {user?.username ?? "User"}
                </div>
                <LogoutButton />
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
