import SectionSeparator from "../../../components/SectionSeparator";
import DeleteAccount from "./components/DeleteAccount";
import PaymentProviderWrapper from "./components/PaymentProviderWrapper";
import RequestPasswordChange from "./components/RequestPasswordChange";

export default function Settings() {
  return (
    <div className="w-full h-full text-start py-12 space-y-8">
      <div>
        <SectionSeparator
          label="Account"
          description="Here you can manage your account. Change password, or event delete your account if you no longer needs our services."
        />
        <div className="flex  w-fit gap-2">
          <RequestPasswordChange />
          <DeleteAccount />
        </div>
      </div>
      <div>
        <SectionSeparator
          label="Payment Provider"
          description="Manage your account payment provider. Change your provider or change your provider API KEY."
        />
        <div className="flex  w-fit gap-2">
          <PaymentProviderWrapper />
        </div>
      </div>
    </div>
  );
}
