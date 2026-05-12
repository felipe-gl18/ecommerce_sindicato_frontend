import { Outlet } from "react-router-dom";
import {
  SidebarProvider,
  SidebarTrigger,
} from "../../../components/ui/sidebar";
import HomeSidebar from "../components/HomeSidebar";

export default function HomeLayout() {
  return (
    <SidebarProvider>
      <HomeSidebar />
      <main className="flex w-full">
        <SidebarTrigger />
        <div className="w-full h-full flex justify-center items-center">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  );
}
