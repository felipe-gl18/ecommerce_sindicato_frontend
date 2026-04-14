import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../components/ui/tabs";

export default function AuthLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentTab = location.pathname.includes("login") ? "login" : "register";

  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      <Tabs
        value={currentTab}
        onValueChange={(value) => navigate(`/auth/${value}`)}
        className="w-full sm:max-w-md"
      >
        <TabsList>
          <TabsTrigger value="login">Sign in</TabsTrigger>
          <TabsTrigger value="register">Create account</TabsTrigger>
        </TabsList>

        <TabsContent value="login">
          <Outlet />
        </TabsContent>

        <TabsContent value="register">
          <Outlet />
        </TabsContent>
      </Tabs>
    </div>
  );
}
