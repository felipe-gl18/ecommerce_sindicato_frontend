import { Button } from "../../../components/ui/button";
import bannerProducts from "../../../assets/banner-products.png";

export default function Banner() {
  return (
    <div className="px-12 py-6">
      <div className="py-8 px-18 bg-zinc-100 flex  justify-center items-center gap-4 rounded-md">
        <div className="flex flex-col justify-center items-start gap-4">
          <p className="text-3xl font-bold w-64 text-start">
            Quality products, made for you
          </p>
          <span className="w-64 text-sm font-medium text-gray-600 text-start">
            Discover the best items selected for your everyday needs.
          </span>
          <Button className="py-5 px-4">Shop now</Button>
        </div>
        <div className="flex justify-end flex-1 overflow-hidden">
          <img
            src={bannerProducts}
            alt="banner products"
            className="
                w-[700px]
                h-[246px]
                object-cover
                scale-90
                -translate-x-10
                select-none
      
            "
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
