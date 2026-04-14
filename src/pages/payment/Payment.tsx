import { useEffect } from "react";
import { Spinner } from "../../components/ui/spinner";
import { usePaymentProvider } from "../../contexts/PaymentProviderContext";
import { useNavigate } from "react-router-dom";

export default function Payment() {
  const navigate = useNavigate();
  const { active, handleActive } = usePaymentProvider();

  useEffect(() => {
    if (active) navigate("/home");
  }, [active, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      await handleActive();
    };

    const interval = setInterval(fetchData, 250);

    return () => clearInterval(interval);
  }, [handleActive]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white border border-gray-200 shadow-lg p-8 text-center space-y-6">
        {!active && (
          <div className="flex justify-center">
            <Spinner />
          </div>
        )}

        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-gray-400">
            Payment Required
          </h1>
          <p className="text-gray-500 text-sm">
            To continue using our services, please complete your payment.
          </p>
        </div>

        <div className="w-full h-px bg-gray-200" />

        <p className="text-xs text-gray-400">
          Waiting for payment confirmation...
        </p>
      </div>
    </div>
  );
}
