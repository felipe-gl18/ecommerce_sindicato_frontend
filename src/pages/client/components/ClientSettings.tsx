import SectionSeparator from "../../../components/SectionSeparator";
import { useAuth } from "../../../contexts/AuthContext";
import DeleteAccount from "../../home/settings/components/DeleteAccount";
import RequestPasswordChange from "../../home/settings/components/RequestPasswordChange";
import UpdateProfileWrapper from "./update-profile/UpdateProfileWrapper";

export default function ClientSettings() {
  const { user } = useAuth();
  return (
    <div className="w-full flex flex-col justify-center items-center gap-8 px-12 py-8">
      <SectionSeparator label="Profile" />
      <div className="relative">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-900 text-white font-bold text-3xl">
          {user?.username?.charAt(0) ?? "U"}
        </div>
        <UpdateProfileWrapper />
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-semibold">
          {user?.username ?? "User"}
        </span>
        <span className="text-xs text-gray-500">{user?.email}</span>
      </div>
      <div className="w-full">
        <SectionSeparator
          label="Account management "
          description="Here you can manage your account. Change password, or event delete your account if you no longer needs our services."
        />
        <div className="flex  w-fit gap-2">
          <RequestPasswordChange />
          <DeleteAccount />
        </div>
      </div>
    </div>
  );
}
