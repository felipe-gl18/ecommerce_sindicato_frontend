import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { useEffect } from "react";
import { useProducts } from "../../../../contexts/ProductsContext";
import DeleteProductWrapper from "./delete-product/DeleteProductWrapper";
import UpdateProductWrapper from "./update-product/UpdateProductWrapper";

export default function ProductDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { isLoading, selectedProduct, refreshProduct } = useProducts();

  useEffect(() => {
    refreshProduct(id!);
  }, [refreshProduct, id]);

  if (isLoading) return <div>Loading...</div>;
  if (!selectedProduct) return <div>Product not found</div>;

  return (
    <div className="w-full h-full justify-center items-center p-6 space-y-6">
      <div className="w-full flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="flex gap-2">
          <div className="w-fit">
            <UpdateProductWrapper
              productId={id!}
              defaultValues={selectedProduct}
              options={{ onSuccess: () => refreshProduct(id!) }}
            />
          </div>

          <div className="w-fit">
            <DeleteProductWrapper productId={id!} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="w-full h-[320px] flex items-center justify-center bg-muted rounded-xl overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-4">
            <div>
              <h1 className="text-2xl font-semibold">{selectedProduct.name}</h1>
              <p className="text-muted-foreground mt-2">
                {selectedProduct.description}
              </p>
            </div>

            <div className="text-3xl font-bold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(selectedProduct.price)}
            </div>

            <div className="flex gap-2 flex-wrap">
              <Badge variant="secondary">Stock: {selectedProduct.stock}</Badge>
              <Badge variant="outline">Sold: {selectedProduct.soldCount}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Stock</p>
            <p className="text-xl font-semibold">{selectedProduct.stock}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Sold</p>
            <p className="text-xl font-semibold">{selectedProduct.soldCount}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Revenue</p>
            <p className="text-xl font-semibold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(selectedProduct.price * selectedProduct.soldCount)}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
