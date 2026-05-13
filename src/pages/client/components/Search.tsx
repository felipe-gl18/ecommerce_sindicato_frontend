import { SearchIcon } from "lucide-react";
import { Input } from "../../../components/ui/input";

export default function Search() {
  return (
    <div className="relative flex items-center w-6/6 bg-gray-100 rounded-md">
      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
      <Input placeholder="Search for products..." className="pl-10" />
    </div>
  );
}
