import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { useContext, useState } from "react";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import { deleteWishlistProduct } from "@/app/_actions/wishlist.action";
import { ProductI } from "@/interface/product";
import AddCartButton from "../products/addToCartBtn";

export default function WishlistItem({
  product,
  setProducts,
}: {
  product: ProductI;
  setProducts: (products: ProductI[]) => void;
}) {
  const [isLoading, setIsLoading] = useState(false);

  async function deleteProduct(id: string) {
    try {
      setIsLoading(true);
      const data = await deleteWishlistProduct(id);
      console.log(data);
      if (data.status == "success") {
        toast.success("Product Removed Successfully");
      }
      setProducts(data.data);
    } catch (error) {
      console.log(error);
      toast.error("Error Occurred");
    } finally {
      setIsLoading(true);
    }
  }

  return (
    <Card>
      <div className=" flex gap-6 items-center justify-center  ">
        {/* Image */}
        <div className="w-36 h-36 relative">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            className="rounded-lg object-contain"
          />
        </div>

        {/* Info */}
        <div className="flex-1">
          <div>
            <h3 className="text-sm font-semibold">{product.title}</h3>
            <p className="text-xs text-muted-foreground">
              {product.brand.name}
              {product.category.name}
            </p>
          </div>
        </div>

        {/* Price */}
        <div className=" flex flex-col  items-center text-right m-10">
          <Button
            onClick={() => {
              deleteProduct(product._id);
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
