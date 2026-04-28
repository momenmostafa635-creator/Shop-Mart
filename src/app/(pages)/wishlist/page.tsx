"use client";
import { getLoggedUserWishlist } from "@/app/_actions/wishlist.action";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import WishlistItem from "@/components/wishlist/wishlist-item";
import { ProductI } from "@/interface/product";
import { WishlistI } from "@/interface/wishlist";
import { ShoppingCartIcon } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function WishlistPage() {
  const [isLoading, setIsLoading] = useState(true);

  const [products, setProducts] = useState<ProductI[] | []>([]);
  async function getUserWishlist() {
    try {
      const data: WishlistI = await getLoggedUserWishlist();
      console.log(data);
      console.log("moamen");
      
      setProducts(data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    getUserWishlist();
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
          Wishlist is Empty,{" "}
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
        <h1 className="text-2xl font-semibold">Shopping Wishlist</h1>
        <p className="text-sm text-muted-foreground mb-6">
          numOfWishlistItems items in your Wishlist
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Wishlist Items */}
          <div className="lg:col-span-2 space-y-4">
            {products.map((prod) => (
              <React.Fragment key={prod._id}>
                <WishlistItem setProducts={setProducts} product={prod} />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
