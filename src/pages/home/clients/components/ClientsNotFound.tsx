import { Users2Icon } from "lucide-react";

export default function ClientsNotFound() {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center space-y-4">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-gray-400">
          No clients found
        </h2>
        <p className="text-gray-500 text-sm">
          No clients have been added yet. Please, check back later!
        </p>
      </div>
      <Users2Icon size={32} className="opacity-40" />
    </div>
  );
}
