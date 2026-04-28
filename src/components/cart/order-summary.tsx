import { clearUserCart } from "@/app/_actions/cart.action";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CartProductI } from "@/interface/cart";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";

export default function OrderSummary({setProducts}:{setProducts: (products: CartProductI[]) => void;}) {
  const [isLoading, setIsLoading] = useState(false);

  async function clearCart() {
    try {
      setIsLoading(true);
      const response = await clearUserCart();
      console.log(response);
      if (response.message == "success") {
        toast.success("Cart Cleared Successfully");
      }
      setProducts([]);
    } catch (error) {
      console.log(error);
      toast.error("Error Occurred");
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <Card className="p-6 h-fit">
      <h2 className="font-semibold mb-4">Order Summary</h2>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Subtotal :10 items</span>
          <span className="font-medium">totalCartPrice EGP</span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="text-green-600 font-medium">Free</span>
        </div>
      </div>

      <div className="border-t my-4" />

      <div className="flex justify-between font-semibold mb-4">
        <span>Total</span>
        <span>20000 EGP</span>
      </div>

      <Button className="w-full ">Proceed to Checkout</Button>

      <Button variant="secondary" className="w-full">
        Continue Shopping
      </Button>

      <Button
        onClick={clearCart}
        variant="ghost"
        className="text-destructive  flex gap-2 cursor-pointer"
      >
        {isLoading ? (
          <Spinner />
        ) : (
          <>
            <Trash2 className="h-4 w-4" /> Clear Cart
          </>
        )}
      </Button>
    </Card>
  );
}
