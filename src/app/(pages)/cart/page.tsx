"use client";
import { getLoggedUserCart } from "@/app/_actions/cart.action";
import CartItem from "@/components/cart/cart-item";
import OrderSummary from "@/components/cart/order-summary";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { CartI, CartProductI } from "@/interface/cart";
import { ShoppingCartIcon } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function CartPage() {
  const [isLoading, setIsLoading] = useState(true);

  const [products, setProducts] = useState<CartProductI[] | []>([]);
  async function getUserCart() {
    try {
      const data: CartI = await getLoggedUserCart();
      console.log(data);
      setProducts(data.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    getUserCart();
  }, []);
  if (isLoading) {
    return (
      <>
        <div className="h-screen flex justify-center items-center">
          <Spinner /> Loading....
        </div>
      </>
    );
  }
  if (products.length == 0) {
    return (
      <>
        <div className="h-screen flex flex-col justify-center items-center text-5xl font-bold">
          Cart is Empty,{" "}
          <Link href="/products">
            <Button className=" cursor-pointer text-xl p-6 mt-5">
              {" "}
              Go Shop Now!
              <ShoppingCartIcon className=" size-6" />
            </Button>
          </Link>
        </div>
      </>
    );
  }
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-semibold">Shopping Cart</h1>
        <p className="text-sm text-muted-foreground mb-6">
          numOfCartItems items in your cart
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {products.map((prod) => (
              <React.Fragment key={prod.product._id}>
                <CartItem setProducts={setProducts} product={prod} />
              </React.Fragment>
            ))}
          </div>

          {/* Order Summary */}
          <OrderSummary setProducts={setProducts} />
        </div>
      </div>
    </>
  );
}
