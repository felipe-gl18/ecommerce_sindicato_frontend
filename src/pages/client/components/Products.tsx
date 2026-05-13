import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { ShoppingCart } from "lucide-react";
import { useStore } from "../../../contexts/StoreContext";
import { Button } from "../../../components/ui/button";
import { Link } from "react-router-dom";

export function Products() {
  const { products } = useStore();

  return (
    <div className="grid grid-cols-4 gap-4 px-12 py-6">
      {products?.map((product) => (
        <Link to={`products/${product.id}`}>
          <Card
            className="relative mx-auto w-full max-w-sm pt-0"
            key={product.id}
          >
            <div className="w-full h-[320px] flex items-center justify-center bg-[#F5F5F5] rounded-t-xl overflow-hidden group">
              <img
                src={product.image}
                alt={product.name}
                className="
                h-[85%]
                w-auto
                object-contain
                transition-transform duration-300 ease-out
                group-hover:scale-105
                select-none
                drop-shadow-xl
              "
                draggable={false}
              />
            </div>
            <CardHeader>
              <CardTitle className="text-start">{product.name}</CardTitle>
              <CardDescription className="text-start">
                {product.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className=" flex items-center justify-between mt-2">
                <span className="text-lg font-bold text-black">
                  R$ {product.price.toFixed(2)}
                </span>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation(); // This prevents the click from bubbling up
                    // You can handle adding the product to the cart here
                  }}
                >
                  <ShoppingCart className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
