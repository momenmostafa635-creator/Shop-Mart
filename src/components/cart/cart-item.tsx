import {
  deleteCartProduct,
  updateCartProductCount,
} from "@/app/_actions/cart.action";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CartProductI } from "@/interface/cart";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useContext, useState } from "react";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import { cartContext } from "@/providers/cart-provider";

export default function CartItem({
  product,
  setProducts,
}: {
  product: CartProductI;
  setProducts: (products: CartProductI[]) => void;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const { handleCart } = useContext(cartContext);

  async function deleteProduct(id: string) {
    try {
      setIsLoading(true);
      const data = await deleteCartProduct(id);
      console.log(data);
      if (data.status == "success") {
        toast.success("Product Removed Successfully");
      }
      setProducts(data.data.products);
    } catch (error) {
      console.log(error);
      toast.error("Error Occurred");
    } finally {
      setIsLoading(true);
    }
  }
  async function updateProductCount(id: string, newCount: number) {
    try {
      setIsLoading(true);
      const response = await updateCartProductCount(id, newCount);
      console.log(response);
      toast.success("Product Quantity Updated Successfully");
      setProducts(response.data.products);
      handleCart()
    } catch (error) {
      console.log(error);
      toast.error("Error Occurred");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <div className=" flex gap-6 items-center justify-center  ">
        {/* Image */}
        <div className="w-36 h-36 relative">
          <Image
            src={product.product.imageCover}
            alt={product.product.title}
            fill
            className="rounded-lg object-contain"
          />
        </div>

        {/* Info */}
        <div className="flex-1">
          <div>
            <h3 className="text-sm font-semibold">{product.product.title}</h3>
            <p className="text-xs text-muted-foreground">
              {product.product.brand.name}
              {product.product.category.name}
            </p>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-2 mt-3">
            <Button
              onClick={() => {
                updateProductCount(product.product._id, product.count - 1);
              }}
              size="icon"
              variant="outline"
              disabled={isLoading}
              className="  cursor-pointer disabled:bg-slate-500 disabled:cursor-not-allowed"
            >
              <Minus />
            </Button>
            <span>{isLoading ? <Spinner /> : product.count}</span>
            <Button
              onClick={() => {
                updateProductCount(product.product._id, product.count + 1);
              }}
              size="icon"
              variant="outline"
              disabled={isLoading}
              className=" cursor-pointer disabled:bg-slate-500 disabled:cursor-not-allowed"
            >
              <Plus />
            </Button>
          </div>
        </div>

        {/* Price */}
        <div className=" flex flex-col  items-center text-right m-10">
          <p className="font-semibold">
            <span className="text-gray-400 block text-xs">{product.count} X {product.price} EGP</span>
            {product.price * product.count} EGP</p>
          <Button
            onClick={() => {
              deleteProduct(product.product._id);
            }}
            variant="link"
            className="text-destructive p-0 mt-6 h-auto cursor-pointer"
          >
            {isLoading ? <Spinner /> : "Remove"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
