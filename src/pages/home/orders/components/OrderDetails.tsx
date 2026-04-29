import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useOrders } from "../../../../contexts/OrdersContext";
import { Card, CardContent } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import {
  ArrowLeft,
  BadgeCheck,
  BoxesIcon,
  CalendarIcon,
  DollarSignIcon,
  MailIcon,
  PackageIcon,
} from "lucide-react";
import { Button } from "../../../../components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../../components/ui/carousel";

export default function OrderDetails() {
  const navigate = useNavigate();

  const { id } = useParams();
  const { isLoading, selectedOrder, refreshOrder } = useOrders();

  useEffect(() => {
    refreshOrder(id!);
  }, [refreshOrder, id]);

  if (isLoading) return <div>Loading...</div>;
  if (!selectedOrder) return <div>Order not found</div>;

  return (
    <div className="w-full h-full justify-center items-center p-6 space-y-6">
      <div className="w-full flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6 space-y-4">
            <div>
              <h1 className="flex justify-center items-center gap-4 text-2xl font-semibold">
                <PackageIcon size={46} />
                Order #{selectedOrder.id.slice(0, 6)}
              </h1>

              <p className="flex justify-center items-center gap-2 text-muted-foreground mt-2">
                <CalendarIcon />
                Created at{" "}
                {new Date(selectedOrder.createdAt).toLocaleString("pt-BR")}
              </p>
            </div>

            <div className="flex gap-2">
              <BadgeCheck />
              <Badge variant="secondary">{selectedOrder.status}</Badge>
            </div>

            <div className="text-3xl font-bold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(selectedOrder.total)}
            </div>
          </CardContent>
        </Card>
        {/* BUYER INFO */}
        <Card className="flex justify-center">
          <CardContent className="flex flex-col  items-center gap-3 px-2 py-2">
            <div className="flex h-18 w-18 items-center justify-center rounded-xl bg-gray-900 text-white font-bold text-2xl">
              {selectedOrder.buyer.username.charAt(0) ?? "C"}
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold">
                {selectedOrder.buyer.username}
              </span>
              <span className="flex justify-center items-center gap-2 text-md text-gray-500">
                <MailIcon size={18} />
                {selectedOrder.buyer.email}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="grid grid-cols-1 grid-rows-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="flex justify-center items-center gap-2 text-sm text-muted-foreground">
                <BoxesIcon />
                Items
              </p>
              <p className="text-xl font-semibold">
                {selectedOrder.items.length}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <p className="flex justify-center items-center gap-2 text-sm text-muted-foreground">
                <BoxesIcon />
                Total Quantity
              </p>
              <p className="text-xl font-semibold">
                {selectedOrder.items.reduce(
                  (acc, item) => acc + item.quantity,
                  0,
                )}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <p className="flex justify-center items-center gap-2 text-sm text-muted-foreground">
                <DollarSignIcon /> Total Revenue
              </p>
              <p className="text-xl font-semibold">
                {new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(selectedOrder.total)}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-center items-center">
          <Carousel>
            <CarouselContent className="-ml-2">
              {selectedOrder.items.map((item) => (
                <CarouselItem key={item.id} className="w-[168px] pl-2">
                  <div className="h-full rounded-xl border bg-background p-4 flex flex-col justify-between">
                    <div className="p-4">
                      <div className="w-full h-[140px] flex items-center justify-center bg-muted rounded-xl overflow-hidden">
                        <img
                          src={item.product.image}
                          alt={selectedOrder.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-sm">
                        Product #{item.productId.slice(0, 6)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">Unit</p>
                        <p className="font-semibold">
                          {new Intl.NumberFormat("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                          }).format(item.price)}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Total</p>
                        <p className="font-bold text-base">
                          {new Intl.NumberFormat("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                          }).format(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </div>
  );
}
